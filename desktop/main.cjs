const { app, BrowserWindow, Menu, Tray, screen, globalShortcut, nativeImage, ipcMain } = require('electron');
const { spawn } = require('node:child_process');
const { createInterface } = require('node:readline');
const path = require('node:path');
const fs = require('node:fs');

const pets = {
  black:     { name: '黑猫', special: '呼噜转圈', call: '喵喵叫' },
  orange:    { name: '橘猫', special: '呼噜转圈', call: '喵喵叫' },
  dog:       { name: '棕狗', special: '摇尾转圈', call: '汪汪叫' },
  pug:       { name: '巴哥犬', special: '摇尾转圈', call: '汪汪叫' },
  dachshund: { name: '腊肠犬', special: '摇尾转圈', call: '汪汪叫' },
  hamster:   { name: '金仓鼠', special: '洗脸', call: '吱吱叫' },
  rabbit:    { name: '灰兔', special: '开心跳跃', call: '跺脚' }
};
const selection = path.join(app.getPath('userData'), 'desktop-pet.txt');
const modeFile = path.join(app.getPath('userData'), 'desktop-pointer-mode.txt');

let overlay, tray, timer, display, lastPoint, cursor;
const shortcut = 'Control+Alt+Shift+C';
let coat = 'black', scale = 1, paused = true;
let held, dragging = false;
let remote = fs.existsSync(modeFile) && fs.readFileSync(modeFile, 'utf8').trim() === 'overlay';
let surface = 'clear', inFrame = true, nativePet = false;
let pointerZoom = 1;

function follow(action, wheel = 0) {
  const point = screen.getCursorScreenPoint();
  if (!action && point.x === lastPoint?.x && point.y === lastPoint.y) return;
  if (action === 'left') held = point;
  if (action === 'release') {
    held = null;
    dragging = false;
  }
  if (held && Math.hypot(point.x - held.x, point.y - held.y) > 4) dragging = true;
  lastPoint = point;
  const current = screen.getDisplayNearestPoint(point);
  const reset = current.id !== display?.id;
  if (reset) {
    display = current;
    overlay.setBounds(current.bounds);
  }
  const { x, y, width, height } = display.bounds;
  overlay.webContents.send('cat', {
    x: point.x - x, y: point.y - y, width, height, scale, coat, reset,
    action, wheel, dragging, inFrame, nativePet, pointerZoom
  });
}

function refresh() {
  lastPoint = null;
  if (!paused) follow();
}

function syncPointer() {
  if (paused) return;
  inFrame = remote || surface === 'clear';
  nativePet = !remote && surface === 'shell';
  // Keep a visible system laser until the desktop has drawn its first frame.
  cursor.stdin.write(nativePet ? 'shell\n' : 'on\n');
  overlay.webContents.setBackgroundThrottling(false);
  refresh();
}

function toggle() {
  paused = !paused;
  if (paused) {
    cursor.stdin.write('off\n');
    overlay.webContents.setBackgroundThrottling(true);
    held = null;
    dragging = false;
    clearInterval(timer);
    overlay.hide();
  } else {
    display = null;
    overlay.showInactive();
    syncPointer();
    timer = setInterval(follow, 16);
  }
  updateTray();
}

function updateTray() {
  const pet = pets[coat];
  tray.setImage(pet.icon);
  tray.setToolTip(pet.name + (paused ? ' · 已暂停，单击继续' : ' · 单击暂停，右键切换角色'));
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: paused ? '继续跟随' : '暂停并恢复原指针', click: toggle,
      accelerator: globalShortcut.isRegistered(shortcut) ? shortcut : undefined, registerAccelerator: false },
    { type: 'separator' },
    ...Object.entries(pets).map(([id, animal]) => ({
      label: animal.name, type: 'radio', checked: coat === id, icon: animal.menuIcon,
      click() {
        if (coat === id) return;
        coat = id;
        refresh();
        updateTray();
        fs.writeFileSync(selection, id);
      }
    })),
    { type: 'separator' },
    { label: '特色动作 · ' + pet.special, enabled: !paused, click: () => follow('purr360') },
    { label: '远程模式（始终在画面内显示光斑）', type: 'checkbox', checked: remote, click(item) {
      remote = item.checked;
      if (surface !== 'clear') syncPointer();
      fs.writeFileSync(modeFile, remote ? 'overlay' : 'native');
    } },
    { label: '演示动作', enabled: !paused, submenu: [
      ['走路', 'walk'], ['跑步', 'run'], ['左爪', 'pawLeft'], ['右爪', 'pawRight'],
      ['双爪', 'pawBoth'], ['伸爪抓取', 'stretch'], ['翻滚', 'roll'], [pet.special, 'purr360'],
      ['转晕摔倒', 'spinFall'], [pet.call + '（静音）', 'meow'], ['加载', 'loading'],
      ['坐下', 'sit'], ['趴下', 'lieDown'], ['睡觉', 'sleep'], ['醒来', 'wake']
    ].map(([label, clip]) => ({ label, click: () => follow(clip) })) },
    { type: 'separator' },
    ...[['小', 0.72], ['中', 1], ['大', 1.4]].map(([label, size]) => ({
      label, type: 'radio', checked: scale === size, click() {
        scale = size;
        refresh();
      }
    })),
    { type: 'separator' },
    { label: '退出桌面猫咪', click: () => app.quit() }
  ]));
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => { if (tray && paused) toggle(); });
  app.on('before-quit', () => {
    paused = true;
    clearInterval(timer);
    globalShortcut.unregisterAll();
    cursor?.stdin.end('off\n');
  });
  app.whenReady().then(async () => {
    if (fs.existsSync(selection)) {
      const saved = fs.readFileSync(selection, 'utf8').trim();
      if (Object.hasOwn(pets, saved)) coat = saved;
    }
    for (const [id, pet] of Object.entries(pets)) {
      pet.icon = nativeImage.createFromPath(path.join(__dirname, 'pets', id + '.png'));
      pet.menuIcon = pet.icon.resize({ width: 16, height: 16 });
    }
    overlay = new BrowserWindow({
      ...screen.getDisplayNearestPoint(screen.getCursorScreenPoint()).bounds,
      title: '桌面猫咪', show: false, frame: false, transparent: true,
      backgroundColor: '#00000000', hasShadow: false, focusable: false,
      skipTaskbar: true, resizable: false, movable: false, fullscreenable: false,
      webPreferences: { preload: path.join(__dirname, 'preload.cjs'), sandbox: true }
    });
    overlay.setIgnoreMouseEvents(true);
    overlay.setAlwaysOnTop(true, 'screen-saver');
    overlay.setMenu(null);
    await overlay.loadFile(path.join(__dirname, 'index.html'));
    tray = new Tray(pets[coat].icon);
    tray.on('click', toggle);
    const hwnd = overlay.getNativeWindowHandle().readBigUInt64LE().toString();
    cursor = spawn(path.join(__dirname, 'RedPoint.exe'), [hwnd], {
      windowsHide: true, stdio: ['pipe', 'pipe', 'inherit']
    });
    ipcMain.on('laser-ready', event => {
      if (!paused && inFrame && event.sender === overlay.webContents) cursor.stdin.write('overlay\n');
    });
    ipcMain.on('pet-frame', (event, x, y, png) => {
      if (event.sender !== overlay.webContents || paused || !nativePet || cursor.stdin.writableNeedDrain) return;
      // Single-image Windows CUR, with the PNG at offset 22.
      const bitmap = Buffer.from(png, 'base64');
      const header = Buffer.alloc(22);
      header[2] = 2;
      header[4] = 1;
      header[6] = bitmap.readUInt32BE(16);
      header[7] = bitmap.readUInt32BE(20);
      header.writeUInt16LE(x, 10);
      header.writeUInt16LE(y, 12);
      header.writeUInt32LE(bitmap.length, 14);
      header.writeUInt32LE(header.length, 18);
      const image = Buffer.concat([header, bitmap]);
      cursor.stdin.write('frame ' + image.toString('base64') + '\n');
    });
    createInterface({ input: cursor.stdout }).on('line', line => {
      if (line.startsWith('base ')) {
        pointerZoom = Number(line.slice(5)) / 32;
        return;
      }
      if (line === 'covered' || line === 'clear' || line === 'shell') {
        surface = line;
        if (!remote) syncPointer();
        return;
      }
      if (paused) return;
      if (['left', 'right', 'both', 'release'].includes(line)) follow(line);
      else if (/^wheel -?\d+$/.test(line)) follow('wheel', Number(line.slice(6)));
    });
    globalShortcut.register(shortcut, toggle);
    toggle();
    for (const name of ['display-added', 'display-removed', 'display-metrics-changed']) {
      screen.on(name, () => { display = null; refresh(); });
    }
  });
}
