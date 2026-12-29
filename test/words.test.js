import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ROOT, load, problems } from "../scripts/words.js";

const good = () => ({
  word: "勉強", reading: "べんきょう",
  japan: { en: "to study", zh: "讀書" },
  chinese: { word: "勉強", pinyin: "miǎnqiǎng", en: "reluctant", zh: "不情願" },
  kind: "different",
});

test("a good word has no problems", () => assert.deepEqual(problems("勉強.json", good()), []));

for (const [name, change, message] of [
  ["romaji reading", (w) => { w.reading = "benkyou"; }, /kana only/],
  ["pinyin with numbers", (w) => { w.chinese.pinyin = "mian3qiang3"; }, /tone marks/],
  ["unknown kind", (w) => { w.kind = "same"; }, /"kind"/],
  ["missing meaning", (w) => { delete w.japan.zh; }, /japan.zh/],
  ["same meaning twice", (w) => { w.chinese.en = w.japan.en; }, /isn't a twin/],
  ["trap that is right too", (w) => { w.chinese.en = "to force someone; to study"; }, /right in Japanese too/],
  ["half a trap", (w) => { w.trap = { en: "to force someone" }; }, /trap.zh/],
  ["made-up field", (w) => { w.extra = 1; }, /isn't a field/],
]) test(`catches: ${name}`, () => { const w = good(); change(w); assert.match(problems("勉強.json", w).join(), message); });

test("catches a wrong file name", () => assert.match(problems("study.json", good()).join(), /should be named/));

test("the built files hold every word", async () => {
  const { words } = load();
  const dist = path.join(ROOT, "dist");
  assert.deepEqual((await import("../dist/index.js")).words, words);
  const rows = fs.readFileSync(path.join(dist, "kanji-twins-anki.txt"), "utf8").trim().split("\n").filter((l) => !l.startsWith("#"));
  assert.equal(rows.length, words.length);
  assert.ok(rows.every((r) => r.split("\t").length === 3));
  assert.ok(!fs.readFileSync(path.join(dist, "index.html"), "utf8").includes("/*WORDS*/"));
});
