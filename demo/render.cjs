const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { once } = require('node:events');

const preview = process.env.DEMO_PROOFS;
const movie = path.join(__dirname, 'cat-cursor.mp4');
app.disableHardwareAcceleration();
app.whenReady().then(async () => {
  const studio = new BrowserWindow({show: false, webPreferences: {backgroundThrottling: false}});
  const page = studio.webContents;
  page.on('console-message', e => console.log(e.message.slice(0, 250)));
  await page.loadFile(path.join(__dirname, 'index.html'));
  const {frames, fps, shots} = await page.executeJavaScript('timeline');
  if (preview) {
    fs.mkdirSync(preview, {recursive: true});
    for (const [name, frame] of Object.entries(shots)) {
      const png = await page.executeJavaScript('paint(' + frame + ', true)');
      fs.writeFileSync(path.join(preview, name + '.png'), Buffer.from(png,'base64'));
    }
  } else {
    const ff = spawn('ffmpeg', ['-loglevel','error','-y','-f','image2pipe','-framerate', String(fps),
      '-vcodec','mjpeg','-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','16',
      '-pix_fmt','yuv420p','-movflags','+faststart','-metadata','title=黑猫追光 | Cat Cursor Windows 鼠标皮肤',movie],
      {windowsHide:true, stdio:['pipe','ignore','inherit']});
    const done = once(ff,'close');
    for (let i=0;i<frames;i++) {
      const jpg = await page.executeJavaScript('paint(' + i + ')');
      if (!ff.stdin.write(Buffer.from(jpg,'base64'))) await once(ff.stdin,'drain');
      if (i % (fps * 5) === 0) console.log(i + ' / ' + frames);
    }
    ff.stdin.end();
    if ((await done)[0]) throw Error('FFmpeg failed');
    console.log('Rendered ' + frames + ' frames');
  }
  app.quit();
}).catch(error => {console.error(error); app.exit(1)});
