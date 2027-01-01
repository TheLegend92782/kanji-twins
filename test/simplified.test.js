import test from "node:test";
import assert from "node:assert/strict";
import { load, problems } from "../scripts/words.js";
import { forPage } from "../scripts/simplified.js";

const { words } = load();
const find = (word) => forPage(words.find((w) => w.word === word));

test("the page adds Chinese forms without changing Japanese or the export data", () => {
  const before = structuredClone(words);
  const w = find("勉強");
  assert.equal(w.word, "勉強");
  assert.equal(w.reading, "べんきょう");
  assert.equal(w.chinese.word, "勉強");
  assert.equal(w.chinese.hansWord, "勉强");
  assert.equal(w.japan.hans, "读书、学习");
  assert.equal(w.chinese.hans, "不情愿、逼别人做");
  assert.match(find("中古").hansNote, /中古车/);
  assert.match(find("得意").hansNote, /得意顔/);
  assert.deepEqual(words, before);
});

test("Simplified choices still exclude meanings that are correct in Japanese", () => {
  assert.equal(find("輸入").trap.hans, "打字进去");
  assert.equal(find("輸入").chinese.hans, "打字进去；进口");
  for (const word of words) {
    const w = forPage(word);
    const check = {
      ...word, japan: { ...word.japan, zh: w.japan.hans },
      chinese: { ...word.chinese, word: w.chinese.hansWord, zh: w.chinese.hans },
    };
    if (word.trap) check.trap = { ...word.trap, zh: w.trap.hans };
    assert.deepEqual(problems(word.word + ".json", check), [], word.word);
  }
});
