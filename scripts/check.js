import { load } from "./words.js";

const { words, errors } = load();
if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} thing(s) to fix.`);
  process.exit(1);
}
console.log(`${words.length} words, all good.`);
