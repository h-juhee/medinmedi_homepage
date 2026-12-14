import { mkdirSync, copyFileSync, writeFileSync, readdirSync } from "node:fs";
for (const dir of ["assets", "js/vendor", "css/vendor"])
  mkdirSync("dist/" + dir, { recursive: true });
copyFileSync("index.html", "dist/index.html");
for (const dir of ["js", "css"])
  for (const file of readdirSync(dir)) {
    if (file.endsWith("." + dir))
      copyFileSync(dir + "/" + file, "dist/" + dir + "/" + file);
  }
for (const path of [
  "gsap/dist/gsap.min.js",
  "gsap/dist/ScrollTrigger.min.js",
  "swiper/swiper-bundle.min.js",
  "swiper/swiper-bundle.min.css",
  "three/build/three.module.min.js",
  "three/build/three.core.min.js",
]) {
  copyFileSync(
    "node_modules/" + path,
    "dist/" + path.split(".").pop() + "/vendor/" + path.split("/").pop(),
  );
}
function art(n) {
  if (n === 1)
    return [
      400,
      60,
      '<text y="48" font-family="Arial" font-weight="900" font-size="51">ORBIT STUDIO</text>',
    ];
  if (n === 11)
    return [
      270,
      76,
      '<ellipse cx="135" cy="38" rx="131" ry="36" stroke="#586cff" stroke-width="3" fill="none"/>',
    ];
  if (n === 12 || n === 13)
    return [
      64,
      64,
      '<path d="M12 32H52M33 12L53 32L33 52" fill="none" stroke="white" stroke-width="3" transform="rotate(' +
        (n === 12 ? 0 : 180) +
        ' 32 32)"/>',
    ];
  if (n <= 10)
    return [
      720,
      900,
      '<rect width="100%" height="100%" fill="#f4f6ff"/><g font-family="sans-serif" fill="#202747" font-size="27"><text x="52" y="90" fill="#3558fa">ORBIT　 /　 Q ' +
        (n - 1) +
        '</text><text x="52" y="230" font-weight="bold">처음 방문하기 전에 무엇을 확인할까요?</text><text x="52" y="340">예약 시간과 위치를 확인해 주세요.</text><text x="52" y="405">주차 안내는 오시는 길에서 볼 수 있습니다.</text><text x="52" y="740" fill="#566091">가상 답변 예시 · DEMO</text></g>',
    ];
  const hue = (n * 47) % 360;
  const h = n >= 28 && n <= 41 ? 620 : 1240;
  const title = ["Balance", "Clarity", "Light", "Form", "Focus", "Wave"][n % 6];
  return [
    1000,
    h,
    `<defs><radialGradient id="a" cx="28%" cy="22%" r="84%"><stop stop-color="white"/><stop offset=".46" stop-color="hsl(${hue},80%,75%)"/><stop offset="1" stop-color="hsl(${hue},65%,26%)"/></radialGradient></defs>
${n >= 31 && n <= 33 ? "" : '<rect width="100%" height="100%" fill="hsl(' + hue + ',45%,17%)"/>'}
<g transform="translate(620 ${h * 0.56}) rotate(${n * 19})"><ellipse rx="365" ry="258" fill="url(#a)"/><ellipse rx="490" ry="132" stroke="white" fill="none" stroke-width="3"/></g>
<g fill="white" font-family="Arial"><text x="52" y="77" font-size="24" letter-spacing="6">ORBIT　 /　 SERIES ${n}</text><text x="45" y="${h - 65}" font-size="154" letter-spacing="-8">${title}.</text></g>`,
  ];
}
for (let n = 1; n <= 48; n++) {
  const [w, h, body] = art(n);
  writeFileSync(
    "dist/assets/art-" + n + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`,
  );
}
