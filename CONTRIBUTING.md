# Add a word

1. Check that the word isn't already in the [`words`](words) folder.
2. Make a new file there, named after the Japanese word, like `勉強.json`.
3. Copy this in and change it:

```json
{
  "word": "勉強",
  "reading": "べんきょう",
  "japan": { "en": "to study", "zh": "讀書、學習" },
  "chinese": { "word": "勉強", "pinyin": "miǎnqiǎng", "en": "reluctant; to force someone", "zh": "不情願、逼別人做" },
  "kind": "different"
}
```

4. Open a pull request. A check runs by itself and tells you in plain words if something is off.

Keep the Chinese text in the word file in Traditional characters. When a Chinese spelling or meaning also needs a Simplified form, add the exact phrase to [site/simplified.json](site/simplified.json), for example `"讀書、學習": "读书、学习"`. Include the quiz trap if it differs too. The page uses the original phrase when there is no entry. Leave Japanese words and readings alone.

Not on GitHub much? Open an issue with the word and we'll add it.

## Rules for a good word

- Someone who reads Chinese would guess the Japanese meaning wrong.
- Use the everyday meaning on both sides, in your own words. Please don't paste from a dictionary.
- Look the word up in one Japanese and one Chinese dictionary first, and say which ones in the pull request.
- `kind` is `different` or `partial` (the meanings overlap).
- `trap` is only needed when one Chinese meaning is also right in Japanese. Put just the Chinese-only meaning there, like `"trap": { "en": "to type in", "zh": "打字進去" }` for 輸入. The quiz uses it as the wrong answer.
- `note` is optional. Use it when Taiwan and mainland China use the word differently.

## Check it on your computer

With [Node.js](https://nodejs.org) 20 or newer, run `npm test`. There is nothing to install.
