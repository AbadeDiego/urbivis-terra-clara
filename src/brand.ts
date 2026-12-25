import { readFileSync } from "node:fs";

// The wordmark is outlined, so the same artwork works offline and at small sizes.
export const logo = readFileSync("public/urbivis-logo.svg", "utf8");
export const reverseLogo = logo
  .replace("#093F35", "#91F4E6")
  .replace("#00A58F", "#20C8AF")
  .replace("#F6A400", "#FFB633")
  .replace("#062F27", "#FFFFFF");
const symbol = reverseLogo.match(/<g id="lotes">[\s\S]+?<\/g>/)?.[0];
if (!symbol) throw Error("Símbolo Urbivis ausente");
export const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-66 -67 648 648" width="648" height="648">
<rect x="-66" y="-67" width="648" height="648" rx="134" fill="#0B302A"/>
${symbol}
</svg>`;
