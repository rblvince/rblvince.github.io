// Warm site variant of the rblvince brand kit (vetrina/brand keeps the cobalt original): the clapperboard mark and one film-strip banner per showcased project.
include("font5x7.px.js")

pal({
  k: "#1f1814", // ink: outline, banner ground
  n: "#2e241e", // slate
  m: "#54433a", // slate light, film perforations
  b: "#f07c32", // ember
  B: "#ffb27a", // ember light
  w: "#fbf3ea", // paper
  r: "#e2585e", // rec light
})

// The mark: a clapperboard with a V on the slate and a rec light.
const LOGO = `
  kkkkkkkkkkkkkkkk
  kwwbbwwbbwwbbwwk
  kwbbwwbbwwbbwwbk
  kkkkkkkkkkkkkkkk
  kbwwbbwwbbwwbbwk
  kkkkkkkkkkkkkkkk
  knnnnnnnnnnnnnnk
  knnBnnnnnnnnBnrk
  knnBBnnnnnnBBnnk
  knnnBBnnnnBBnnnk
  knnnnBBnnBBnnnnk
  knnnnnBBBBnnnnnk
  knnnnnnBBnnnnnnk
  knnnnnnnnnnnnnnk
  knnnnnnnnnnnnnnk
  kkkkkkkkkkkkkkkk`
sprite("logo", { w: 16, h: 16 }, LOGO)

// The mark at 2x for banners: each pixel of the grid drawn as a 2x2 block.
function bigLogo(c, x0, y0) {
  LOGO.trim().split("\n").map((row) => row.trim()).forEach((row, y) =>
    [...row].forEach((ch, x) => c.rect(x0 + x * 2, y0 + y * 2, 2, 2, ch)))
}

const W = 320, H = 64

function filmStrip(c) {
  for (let x = 4; x < W; x += 10) {
    c.rect(x, 3, 5, 4, "m")
    c.rect(x, H - 7, 5, 4, "m")
  }
}

const PROJECTS = [
  ["picco", "PICCO", "When the chat explodes, cut the clip."],
  ["la-redazione", "LA REDAZIONE", "Propose, debate, verify, publish."],
  ["cineteca", "CINETECA", "Film scenes an AI director can search."],
  ["baracca-ultron", "LA BARACCA DI ULTRON", "Watch an AI agent work, in pixels."],
  ["shot-atlas", "SHOT ATLAS", "Every camera shot, and the feeling it tells."],
  ["lendloop", "LENDLOOP", "Share tools. The server keeps the rules."],
  ["martini-shot", "MARTINI SHOT", "From screenplay to stripboard to call sheet."],
  ["moviola", "MOVIOLA", "Ask the film archive. Get cited answers."],
  ["rblvince", "VINCENT", "Full-stack web developer. Director at heart."],
]

for (const [slug, title, line] of PROJECTS) {
  scene(`banner_${slug}`, { w: W, h: H, bg: "k" },
    (c) => filmStrip(c),
    (c) => bigLogo(c, 14, 16),
    text(58, 17, title, "w", { font: "5x7", scale: 2 }),
    text(58, 38, line, "B", { font: "5x7" }),
    text(W - 12, 48, "RBLVINCE", "m", { align: "r" }))
}
