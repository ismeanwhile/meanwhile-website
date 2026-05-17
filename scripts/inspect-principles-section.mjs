import fs from "node:fs";
const f =
  "public/mirror-assets/framerusercontent.com/sites/4Txmcbcepuaft1baxWUW9z/ZqtpUdXKRDarodGS_2_CwdIKjYuHZFVbrE8bE3QXnSM.8Wy41PpV.mjs";
const t = fs.readFileSync(f, "utf8");
const marker = "uwbvo2wQ5:`Strategy-led Design`";
const idx = t.indexOf(marker);
console.log(t.slice(Math.max(0, idx - 900), idx + 500));
