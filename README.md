# Kanji Twins

If you can read Chinese, you can already read a lot of Japanese. Then 勉強 shows up and it means "to study", 手紙 is a letter, and 大丈夫 is just "okay".

This is a free list of those words, for people who know Chinese and are learning Japanese.

**[Play the quiz](https://thelegend92782.github.io/kanji-twins/)** and see how many you catch.

| Word | In Japanese | In Chinese |
|---|---|---|
| 勉強 べんきょう | to study | to force someone |
| 手紙 てがみ | a letter you mail | toilet paper |
| 娘 むすめ | daughter | mother |
| 新聞 しんぶん | newspaper | the news |

會中文的人學日文，最容易被「長得一樣、意思不同」的漢字騙到。這裡把這些字整理起來，免費使用。

在页面右上角选「简体中文」或「繁體中文」。切换后会保留当前题目和学习进度，搜索可以用简体或繁体。

## Use it

- **Play:** [open the quiz](https://thelegend92782.github.io/kanji-twins/). Guess what a word means in Japanese, and every word you catch gets a red stamp.
- **Listen** after answering to hear the Japanese reading. The button appears when your browser has a Japanese voice.
- **Anki:** save [this file](https://thelegend92782.github.io/kanji-twins/kanji-twins-anki.txt) (right-click, Save link as). In Anki, go to File → Import and pick it. It makes a deck called Kanji Twins.
- **Code:** all the words are in [words.json](https://thelegend92782.github.io/kanji-twins/words.json).

To build it yourself, run `npm run build` with [Node.js](https://nodejs.org) 20 or newer. Nothing else to install, and everything lands in `dist/`.

## Add a word

Know one we missed? Each word is one small file, so you don't need to know how to code. See [CONTRIBUTING.md](CONTRIBUTING.md).

## What's in a word

```json
{
  "word": "勉強",
  "reading": "べんきょう",
  "japan": { "en": "to study", "zh": "讀書、學習" },
  "chinese": { "word": "勉強", "pinyin": "miǎnqiǎng", "en": "reluctant; to force someone", "zh": "不情願、逼別人做" },
  "kind": "different"
}
```

`kind` is `different` when the everyday meanings don't match, and `partial` when they overlap. The word files and exports use Traditional Chinese. In the quiz, choose English, 繁體中文 or 简体中文 at the top. The page remembers your choice and accepts both scripts in search. Japanese spellings stay the same.

## License

[MIT](LICENSE).

The meanings are written for this project, not copied from a dictionary. The first 59 words were checked against [JMdict](https://www.edrdg.org/jmdict/j_jmdict.html) (Electronic Dictionary Research and Development Group, CC BY-SA 4.0) and [CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) (CC BY-SA 4.0). Thanks to both.
