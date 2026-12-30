// Build with stock Node. The two pages must also work from a file:// URL.
const fs = require("node:fs");
const path = require("node:path");
const read = file => fs.readFileSync(path.join(__dirname, "src", file), "utf8").trim();
const write = (file, content) => fs.writeFileSync(path.join(__dirname, file), content + "\n");
const ref = file => read("reference/" + file);
const base64 = file => fs.readFileSync(path.join(__dirname, "src/assets", file)).toString("base64");
const note = "Local adaptation of Cat cursor by @bitan_builds. https://www.catcursor.space/ · https://cat-cursor-xi.vercel.app/ — see NOTICE.md";

function engine(names) {
  const source = names.map(name => ref(name + ".js")).join("\n");
  return `function makeEngine(module, require) {
    const engine = Object.create(null);
    ${source}
    return engine;
  }`;
}
const rig = ["pose", "rig", "clips"];
const playEngine = engine([...rig, "thumbnails", "controller"]);
const homeEngine = engine(["home-engine"]);
const coreEngine = engine([...rig, "controller"]);
const sounds = read("assets/cat-sfx.json");
const fonts = [["Figtree", "figtree", 500], ["Figtree", "figtree", 700],
               ["Mac Inter", "inter", 400], ["Mac Inter", "inter", 600]]
  .map(([family, file, weight]) => `@font-face {
  font-family: "${family}"; font-weight: ${weight}; font-display: swap;
  src: url(data:font/woff2;base64,${base64(file + "-" + weight + ".woff2")}) format("woff2");
}`).join("\n");
const app = `
(() => {
"use strict";
const home = location.hash === "#home";
document.title = home ? "Cat cursor · Home" : "Cat cursor · Playground";
const page = home ? "home" : "play";
document.getElementById(page + "-css").media = "all";
document.getElementById("app").replaceWith(document.getElementById(page + "-page").content.cloneNode(true));
// A document reset when crossing the two independent scenes releases old
// pointer listeners, timers, canvas buffers and the Web Audio graph.
addEventListener("hashchange", () => {
  if ((location.hash === "#home") !== home) location.reload();
});
if (home) {
  ${homeEngine}
  const {CatClips, CatRig, CatPose, CatController} = makeEngine();
  ${ref("home-scene.js")}
} else {
  ${playEngine}
  const {CatClips, CatRig, CatPose, CatController} = makeEngine();
  const catSounds = ${sounds};
  ${ref("voices.js")}
  ${ref("playground.js")}
}
})();`;
new Function(app); // syntax validation only
const html = `<!doctype html>
<!-- ${note} -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#eaeaea">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data:; media-src data: blob:; base-uri 'none'; form-action 'none'">
<title>Cat cursor · Playground</title>
<link rel="icon" href="data:image/svg+xml;base64,${base64("favicon.svg")}">
<style>html{background:#eaeaea}\n${fonts}</style>
<style id="play-css" media="not all">${ref("play.css")}\n${read("play.css")}</style>
<style id="home-css" media="not all">${ref("home.css")}\n${read("home.css")}</style>
</head>
<body>
<template id="play-page">${read("play.html")}</template>
<template id="home-page">${read("home.html")}</template>
<noscript>请启用 JavaScript 来体验猫咪指针。</noscript>
<div id="app"></div>
<script>${app.replace(/<\/script/gi,"<\\/script")}</script>
<!-- ${read("assets/OFL-Figtree.txt").replace(/--/g,"—")} -->
<!-- ${read("assets/OFL-Inter.txt").replace(/--/g,"—")} -->
</body>
</html>`;
write("index.html", html);

const library = `/*! ${note} */
(() => {
  "use strict";
  ${coreEngine}
  const catSounds = ${sounds};
  ${read("embed.js")}
})();`;
new Function(library);
write("cat-cursor.js", library);
console.log("Built index.html and cat-cursor.js");
