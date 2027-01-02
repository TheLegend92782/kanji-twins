import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const japanese = { lang: "ja-JP" };

// Run the built quiz with just the DOM methods it uses and a controllable voice list.
function quiz(voices) {
  const element = () => ({
    value: "", setAttribute() {}, focus() {}, scrollIntoView() {},
    replaceChildren(...children) { this.children = children; },
  });
  const ui = Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map((m) => [m[1], element()]));
  ui.lang.selectedOptions = [{ lang: "en" }];
  const queue = [];
  const speech = voices && Object.assign(new EventTarget(), {
    getVoices: () => voices,
    speak: (utterance) => queue.push(utterance),
    cancel: () => { queue.length = 0; },
  });
  vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], {
    document: { getElementById: (id) => ui[id], createElement: element, documentElement: {} },
    navigator: { language: "en" },
    speechSynthesis: speech,
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
  });
  assert.ok(ui.listen, "the quiz includes a pronunciation button");
  return { ui, speech, queue };
}

test("the quiz works without speech support or a Japanese voice", () => {
  for (const voices of [undefined, [], [{ lang: "en-US" }]]) {
    const { ui } = quiz(voices);
    ui.picks.children[0].onclick();
    assert.equal(ui.tell.hidden, false);
    assert.equal(ui.listen.hidden, true);
  }
});

test("the button follows voice changes even after answering", () => {
  const voices = [];
  const { ui, speech } = quiz(voices);
  ui.picks.children[0].onclick();
  assert.equal(ui.listen.hidden, true);
  voices.push(japanese);
  speech.dispatchEvent(new Event("voiceschanged"));
  assert.equal(ui.listen.hidden, false);
  voices.pop();
  speech.dispatchEvent(new Event("voiceschanged"));
  assert.equal(ui.listen.hidden, true);
});

test("the button disappears when voice detection is unavailable", () => {
  const { ui, speech } = quiz([japanese]);
  ui.picks.children[0].onclick();
  assert.equal(ui.listen.hidden, false);
  speech.getVoices = () => { throw new Error("Speech synthesis unavailable"); };
  speech.dispatchEvent(new Event("voiceschanged"));
  assert.equal(ui.listen.hidden, true);
});

test("listen uses the card's reading, with no queue across replays or cards", () => {
  const { ui, queue } = quiz([{ lang: "en-US" }, japanese]);
  ui.book.children.find((b) => b.textContent === "小人").onclick();
  assert.equal(ui.listen.hidden, true);
  ui.picks.children[0].onclick();
  assert.equal(ui.listen.hidden, false);
  for (const [language, label] of [["en", "Listen"], ["zh", "聽發音"], ["hans", "听发音"]]) {
    ui.lang.value = language;
    ui.lang.onchange();
    assert.equal(ui.listenText.textContent, label);
  }
  assert.equal(queue.length, 0);
  ui.listen.onclick();
  ui.listen.onclick();
  assert.equal(queue.length, 1);
  assert.equal(queue[0].text, "しょうにん");
  assert.equal(queue[0].lang, "ja-JP");
  assert.equal(queue[0].voice, japanese);
  ui.next.onclick();
  assert.equal(queue.length, 0);
  assert.equal(ui.listen.hidden, true);
});
