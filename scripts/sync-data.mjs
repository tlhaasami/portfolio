// src/data/portfolioData.json is the only copy to edit. This keeps the public copies identical.
import { copyFileSync } from "node:fs";

const source = new URL("../src/data/portfolioData.json", import.meta.url);
for (const copy of ["../public/data/portfolioData.json", "../public/data/profileData/portfolio-defaults.json"]) {
  copyFileSync(source, new URL(copy, import.meta.url));
}
