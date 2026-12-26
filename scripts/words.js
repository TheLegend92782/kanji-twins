import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const HAN = /\p{Script=Han}/u;
const KANA = /^[ぁ-んァ-ヶー]+$/;
const PINYIN = /^[a-zü āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+$/;
const FIELDS = ["word", "reading", "japan", "chinese", "kind", "note"];

// Returns a list of plain-English problems. An empty list means the file is good.
export function problems(file, w) {
  const out = [];
  const text = (v, name) => {
    if (typeof v !== "string" || !v.trim()) out.push(`"${name}" is missing or empty`);
    else if (v !== v.trim()) out.push(`"${name}" has extra spaces at the start or end`);
  };
  text(w.word, "word");
  text(w.reading, "reading");
  text(w.japan?.en, "japan.en");
  text(w.japan?.zh, "japan.zh");
  text(w.chinese?.word, "chinese.word");
  text(w.chinese?.pinyin, "chinese.pinyin");
  text(w.chinese?.en, "chinese.en");
  text(w.chinese?.zh, "chinese.zh");
  if (out.length) return out;

  if (file.normalize("NFC") !== `${w.word}.json`) out.push(`the file should be named ${w.word}.json`);
  if (!HAN.test(w.word)) out.push(`"word" needs at least one kanji`);
  if (!KANA.test(w.reading)) out.push(`"reading" should be kana only, like べんきょう`);
  if (!HAN.test(w.chinese.word)) out.push(`"chinese.word" needs at least one character`);
  if (!PINYIN.test(w.chinese.pinyin.normalize("NFC"))) out.push(`"chinese.pinyin" should use tone marks, like miǎnqiǎng, not numbers`);
  if (!["different", "partial"].includes(w.kind)) out.push(`"kind" should be "different" or "partial"`);
  if (w.japan.en === w.chinese.en) out.push(`both sides mean the same thing, so it isn't a twin`);
  if ("note" in w) text(w.note, "note");
  for (const k of Object.keys(w)) if (!FIELDS.includes(k)) out.push(`"${k}" isn't a field we use`);
  return out;
}

export function load(dir = path.join(ROOT, "words")) {
  const words = [], errors = [];
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    try {
      const w = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
      const bad = problems(file, w);
      if (bad.length) errors.push(...bad.map((b) => `${file}: ${b}`));
      else words.push(w);
    } catch (e) {
      errors.push(`${file}: not valid JSON (${e.message})`);
    }
  }
  return { words, errors };
}
