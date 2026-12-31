import fs from "node:fs";

// Match whole phrases. Some characters change form depending on context,
// and the Japanese spelling on the front of the card must never change.
const forms = JSON.parse(fs.readFileSync(new URL("../site/simplified.json", import.meta.url), "utf8"));
const hans = (text) => Object.hasOwn(forms, text) ? forms[text] : text;

export function forPage(w) {
  const page = {
    ...w,
    japan: { ...w.japan, hans: hans(w.japan.zh) },
    chinese: { ...w.chinese, hans: hans(w.chinese.zh), hansWord: hans(w.chinese.word) },
  };
  if (w.trap) page.trap = { ...w.trap, hans: hans(w.trap.zh) };
  if (w.note) page.hansNote = hans(w.note);
  return page;
}
