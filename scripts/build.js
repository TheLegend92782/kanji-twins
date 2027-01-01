// Turns the word files into everything people use: a JSON file, an npm module, an Anki import and the web page.
import fs from "node:fs";
import path from "node:path";
import { ROOT, load } from "./words.js";
import { forPage } from "./simplified.js";

export function ankiText(words) {
  const clean = (s) => s.replace(/[\t\n]/g, " ");
  const rows = words.map((w) => [
    w.word,
    `${w.reading} · in Japanese: ${w.japan.en} (${w.japan.zh}) · in Chinese: ${w.chinese.word} ${w.chinese.pinyin}, ${w.chinese.en}${w.note ? ` · ${w.note}` : ""}`,
    `kanji-twins ${w.kind}`,
  ].map(clean).join("\t"));
  return ["#separator:tab", "#html:false", "#notetype:Basic", "#deck:Kanji Twins", "#tags column:3", ...rows].join("\n") + "\n";
}

const { words, errors } = load();
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
const dist = path.join(ROOT, "dist");
fs.mkdirSync(dist, { recursive: true });
const write = (name, text) => fs.writeFileSync(path.join(dist, name), text);
const json = JSON.stringify(words, null, 1);
write("words.json", json + "\n");
write("index.js", `export const words = ${json};\nexport default words;\n`);
write("kanji-twins-anki.txt", ankiText(words));
const page = fs.readFileSync(path.join(ROOT, "site", "index.html"), "utf8");
write("index.html", page.replace("/*WORDS*/[]", () => JSON.stringify(words.map(forPage)).replace(/</g, "\\u003c")));
console.log(`Built ${words.length} words into dist/`);
