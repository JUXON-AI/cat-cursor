using System;
using System.IO;
using System.Runtime.InteropServices;
using System.Threading;
using System.Windows.Forms;

// A native pointer keeps the hotspot responsive even between animation frames.
static class RedPoint {
    [StructLayout(LayoutKind.Sequential)]
    struct IconInfo {
        public int icon, x, y;
        public IntPtr mask, color;
    }
    [DllImport("user32.dll")] static extern bool SetProcessDpiAwarenessContext(IntPtr context);
    [DllImport("user32.dll")] static extern int GetSystemMetrics(int index);
    [DllImport("gdi32.dll")] static extern IntPtr CreateBitmap(int w, int h, uint planes, uint bits, int[] pixels);
    [DllImport("user32.dll")] static extern IntPtr CreateIconIndirect(ref IconInfo info);
    [DllImport("user32.dll")] static extern IntPtr CreateCursor(IntPtr instance, int x, int y,
        int width, int height, byte[] andMask, byte[] xorMask);
    [DllImport("user32.dll")] static extern bool SetSystemCursor(IntPtr cursor, uint id);
    [StructLayout(LayoutKind.Sequential)]
    struct CursorInfo {
        public int size, flags;
        public IntPtr handle;
        public int x, y;
    }
    [DllImport("user32.dll")] static extern bool GetCursorInfo(ref CursorInfo info);
    [DllImport("user32.dll")] static extern IntPtr LoadCursorW(IntPtr module, IntPtr id);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr LoadImageW(IntPtr module, string file, uint type, int width, int height, uint flags);
    [DllImport("user32.dll")] static extern int GetWindowLongW(IntPtr window, int index);
    [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr window, IntPtr after, int x, int y, int w, int h, uint flags);
    [StructLayout(LayoutKind.Sequential)]
    struct Point { public int x, y; }
    [DllImport("user32.dll")] static extern bool GetCursorPos(out Point point);
    [DllImport("user32.dll")] static extern IntPtr WindowFromPoint(Point point);
    [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr window, uint flags);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassNameW(IntPtr window, System.Text.StringBuilder name, int length);
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr window, out int processId);
    [DllImport("gdi32.dll")] static extern bool DeleteObject(IntPtr handle);
    [DllImport("user32.dll")] static extern bool SystemParametersInfoW(uint action, uint param, IntPtr data, uint flags);
    delegate IntPtr MouseProc(int code, IntPtr message, IntPtr data);
    [DllImport("user32.dll", SetLastError = true)] static extern IntPtr SetWindowsHookExW(int kind, MouseProc proc, IntPtr module, uint thread);
    [DllImport("user32.dll")] static extern IntPtr CallNextHookEx(IntPtr hook, int code, IntPtr message, IntPtr data);
    [DllImport("kernel32.dll")] static extern IntPtr GetModuleHandleW(IntPtr name);
    [StructLayout(LayoutKind.Sequential)]
    struct Rect { public int left, top, right, bottom; }
    [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr window, uint command);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr window, out Rect bounds);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr window);
    [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr window, uint attribute, out int value, int size);
    static volatile bool active;
    static readonly MouseProc mouse = OnMouse;

    // Forward action names only. Windows still delivers the input to its original target.
    static IntPtr OnMouse(int code, IntPtr message, IntPtr data) {
        if (active && code >= 0) {
            switch (message.ToInt32()) {
                case 0x201: Console.WriteLine("left"); break;
                case 0x202: Console.WriteLine("release"); break;
                case 0x204: Console.WriteLine("right"); break;
                case 0x207: Console.WriteLine("both"); break;
                case 0x20A: case 0x20E:
                    // The high word of MSLLHOOKSTRUCT.mouseData is the signed wheel delta.
                    int delta = Marshal.ReadInt16(data, 10);
                    Console.WriteLine("wheel " + (message.ToInt32() == 0x20A ? -delta : delta));
                    break;
            }
        }
        return CallNextHookEx(IntPtr.Zero, code, message, data);
    }

    static readonly uint[] roles = {32512,32513,32514,32515,32516,32642,32643,32644,
                                    32645,32646,32648,32649,32650,32651,32671,32672};

    static void Apply(bool inFrame) {
        int size = GetSystemMetrics(13), center = size / 2;
        if (inFrame) {
            // Keep the destination unchanged: (pixel AND all ones) XOR zero.
            int bytes = ((size + 15) / 16) * 2 * size;
            byte[] keep = new byte[bytes], clear = new byte[bytes];
            for (int i = 0; i < bytes; i++) keep[i] = 255;
            foreach (uint role in roles) {
                var blank = CreateCursor(IntPtr.Zero, center, center, size, size, keep, clear);
                if (!SetSystemCursor(blank, role))
                    Console.Error.WriteLine("Cursor role unavailable: " + role);
            }
            return;
        }
        int[] pixels = new int[size * size];
        // Project the spot at an angle. The near side spreads a little further.
        double unit = size / 32.0;
        for (int y = 0; y < size; y++) {
            for (int x = 0; x < size; x++) {
                double dx = (x - center) / unit, dy = (y - center) / unit;
                double u = 0.956 * dx - 0.292 * dy;
                double v = 0.292 * dx + 0.956 * dy;
                double depth = 1 - 0.017 * u;
                double r = (u*u/18 + v*v/6.2) / (depth*depth);
                // The hot center, focused red spot and diffuse light fall off separately.
                double hot = Math.Exp(-4.8 * r);
                double spot = Math.Exp(-0.85 * r*r);
                double glow = 0.65 * Math.Exp(-0.42*r) + 0.3 * Math.Exp(-0.17*r - 0.009*(dx*dx + dy*dy));
                int alpha = (int)Math.Round(255 * (spot + (1-spot) * glow));
                // CreateIconIndirect applies alpha. Keep the red channel bright at the edge.
                int green = (int)Math.Round(5 + 231*hot);
                int blue = (int)Math.Round(15 + 200*hot);
                pixels[y * size + x] = alpha == 0 ? 0 : (alpha << 24) | (255 << 16) | (green << 8) | blue;
            }
        }
        var info = new IconInfo {
            x = center, y = center,
            mask = CreateBitmap(size, size, 1, 1, null),
            color = CreateBitmap(size, size, 1, 32, pixels)
        };
        // SetSystemCursor consumes the supplied handle. Each role needs its own copy.
        foreach (uint role in roles) {
            if (!SetSystemCursor(CreateIconIndirect(ref info), role))
                Console.Error.WriteLine("Cursor role unavailable: " + role);
        }
        DeleteObject(info.mask);
        DeleteObject(info.color);
    }

    static void Restore() {
        // SPI_SETCURSORS reloads the saved Windows scheme without changing it.
        if (!SystemParametersInfoW(0x0057, 0, IntPtr.Zero, 0))
            Console.Error.WriteLine("Could not reload cursor scheme");
    }

    static void Main(string[] args) {
        SetProcessDpiAwarenessContext(new IntPtr(-4)); // Per-monitor DPI, like the renderer.
        // Windows scales replacement cursors by the user's pointer size, in addition to DPI.
        object baseSize = Microsoft.Win32.Registry.GetValue(@"HKEY_CURRENT_USER\Control Panel\Cursors", "CursorBaseSize", 32);
        int cursorSize = baseSize is int ? (int)baseSize : 32;
        Console.WriteLine("base " + (cursorSize >= 32 && cursorSize <= 256 ? cursorSize : 32));
        var overlay = new IntPtr(long.Parse(args[0]));
        // The mouse callback needs a Windows message loop while stdin waits for tray commands.
        var input = new Thread(() => {
            if (SetWindowsHookExW(14, mouse, GetModuleHandleW(IntPtr.Zero), 0) == IntPtr.Zero)
                Console.Error.WriteLine("Mouse input unavailable: " + Marshal.GetLastWin32Error());
            // Check only window bounds above our overlay, never screen contents.
            var visibility = new System.Windows.Forms.Timer { Interval = 60 };
            string surface = "clear";
            int lastPid = 0;
            bool shellForeground = false;
            int taskbarGrace = 0;
            var windowClass = new System.Text.StringBuilder(256);
            visibility.Tick += (sender, e) => {
                Rect screen, rect;
                if (!active || !GetWindowRect(overlay, out screen)) return;
                // Start and Search can sit above topmost apps without appearing in GW_HWNDPREV.
                int pid;
                GetWindowThreadProcessId(GetForegroundWindow(), out pid);
                if (pid != 0 && pid != lastPid) {
                    try {
                        using (var process = System.Diagnostics.Process.GetProcessById(pid)) {
                            string name = process.ProcessName;
                            shellForeground = name == "StartMenuExperienceHost" || name == "SearchHost" || name == "SearchApp";
                        }
                    } catch (ArgumentException) {
                        return; // The foreground process exited during the switch.
                    }
                    lastPid = pid;
                }
                // Hovering a taskbar thumbnail leaves the previous app in the foreground.
                // Hit-test the pointer: the XAML host's bounds cover the whole monitor.
                Point pointer;
                if (!GetCursorPos(out pointer)) return;
                const uint Root = 2;
                var target = GetAncestor(WindowFromPoint(pointer), Root);
                string nameUnderPointer = GetClassNameW(target, windowClass, windowClass.Capacity) > 0
                    ? windowClass.ToString() : "";
                // The narrow gap between the button and its preview can hit the app behind.
                // Keep the same cursor for two more samples while crossing that gap.
                bool taskbar = nameUnderPointer == "Shell_TrayWnd" || nameUnderPointer == "Shell_SecondaryTrayWnd" ||
                    nameUnderPointer == "TaskListThumbnailWnd" || nameUnderPointer == "XamlExplorerHostIslandWindow";
                if (taskbar) taskbarGrace = 2;
                bool shell = shellForeground || taskbar || taskbarGrace > 0;
                if (!taskbar && taskbarGrace > 0) taskbarGrace--;
                // Start can leave a transparent pet window behind ordinary apps.
                const int ExStyle = -20, Topmost = 8;
                if (!shell && (surface == "shell" || (GetWindowLongW(overlay, ExStyle) & Topmost) == 0))
                    SetWindowPos(overlay, new IntPtr(-1), 0, 0, 0, 0, 0x13); // No move, resize or activation.
                bool blocked = !IsWindowVisible(overlay);
                const uint Previous = 3, Cloaked = 14;
                for (var w = GetWindow(overlay, Previous); w != IntPtr.Zero; w = GetWindow(w, Previous)) {
                    if (!IsWindowVisible(w) || !GetWindowRect(w, out rect)) continue;
                    bool coversPoint = pointer.x >= rect.left && pointer.x < rect.right &&
                                       pointer.y >= rect.top && pointer.y < rect.bottom;
                    bool fullscreen = rect.left <= screen.left + 2 && rect.top <= screen.top + 2 &&
                                      rect.right >= screen.right - 2 && rect.bottom >= screen.bottom - 2;
                    // The overlay can still have WS_EX_TOPMOST after Windows puts ordinary
                    // apps above it. Repair the actual order without taking focus.
                    bool misplaced = !shell && (GetWindowLongW(w, ExStyle) & Topmost) == 0 &&
                                     rect.right > screen.left && rect.left < screen.right &&
                                     rect.bottom > screen.top && rect.top < screen.bottom;
                    if (!misplaced && !coversPoint && !fullscreen) continue;
                    int hidden;
                    if (DwmGetWindowAttribute(w, Cloaked, out hidden, 4) == 0 && hidden != 0) continue;
                    if (misplaced && SetWindowPos(overlay, new IntPtr(-1), 0, 0, 0, 0, 0x13)) break;
                    blocked = true;
                    break;
                }
                string next = shell ? "shell" : blocked ? "covered" : "clear";
                if (next == surface) return;
                surface = next;
                Console.WriteLine(surface);
            };
            visibility.Start();
            Application.Run();
        });
        input.IsBackground = true;
        input.Start();
        int cursorInfoSize = Marshal.SizeOf(typeof(CursorInfo));
        bool firstFrame = false;
        var commands = new StreamReader(Console.OpenStandardInput(), System.Text.Encoding.ASCII, false, 65536);
        string framePath = Path.Combine(Path.GetTempPath(), "CatCursor-" + Path.GetRandomFileName() + ".cur");
        try {
            string line;
            while ((line = commands.ReadLine()) != null) {
                if (line == "on" || line == "overlay" || line == "shell") {
                    active = true;
                    firstFrame = line == "shell";
                    Apply(line == "overlay");
                } else if (line.StartsWith("frame ")) {
                    // The search box switches between arrow, text and link on hover.
                    // Feed all three the same live image and hotspot before that switch.
                    var current = new CursorInfo { size = cursorInfoSize };
                    GetCursorInfo(ref current);
                    byte[] frame = Convert.FromBase64String(line.Substring(6));
                    // LoadImage applies accessibility zoom before presenting the frame.
                    // CreateIconFromResourceEx showed both the original and zoomed versions.
                    File.WriteAllBytes(framePath, frame);
                    if (firstFrame) File.SetAttributes(framePath, FileAttributes.Temporary);
                    foreach (uint role in roles) {
                        if (!firstFrame && role != 32512 && role != 32513 && role != 32649 &&
                            current.handle != LoadCursorW(IntPtr.Zero, new IntPtr(role))) continue;
                        var pet = LoadImageW(IntPtr.Zero, framePath, 2, frame[6], frame[7], 0x10);
                        if (pet == IntPtr.Zero || !SetSystemCursor(pet, role)) {
                            Console.Error.WriteLine("Could not update pet animation, using laser");
                            Apply(false);
                            break;
                        }
                    }
                    firstFrame = false;
                } else if (line == "off" && active) {
                    Restore();
                    active = false;
                }
            }
        } finally {
            // The pipe also closes if the desktop app exits without sending "off".
            if (active) Restore();
            File.Delete(framePath);
        }
    }
}

