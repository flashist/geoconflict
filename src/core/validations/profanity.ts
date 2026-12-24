// The match's rude-name matcher, with no client and no game-state imports.
//
// Why this file exists (task 0322): the profile server must tell the moderator
// whether the match's rude-name filter would hide a requested name, and it must
// ask EXACTLY the matcher the match uses — not a copy that could drift. It cannot
// import `./username` for it: that module pulls in `translateText` from
// src/client/Utils (Lit components, dies under plain Node) and `simpleHash` from
// src/core/Util (the game-state graph) — the same problem ./usernameRules solved
// for the length and character rules (task 0067).
//
// So the matcher lives here, dependency-free apart from `obscenity`, and
// `./username` re-exports `isProfaneUsername` and keeps `fixProfaneUsername`
// (which needs `simpleHash`). Both callers share ONE matcher.
//

import {
  RegExpMatcher,
  collapseDuplicatesTransformer,
  englishDataset,
  englishRecommendedTransformers,
  resolveConfusablesTransformer,
  resolveLeetSpeakTransformer,
  skipNonAlphabeticTransformer,
} from "obscenity";

const matcher = new RegExpMatcher({
  ...englishDataset.build(),
  ...englishRecommendedTransformers,
  ...resolveConfusablesTransformer(),
  ...skipNonAlphabeticTransformer(),
  ...collapseDuplicatesTransformer(),
  ...resolveLeetSpeakTransformer(),
});

// Match complete letter runs so that, for example, «страхуй» passes.
// Keep common inflections explicit, especially for the short stem «еб».
const russianStopWords = [
  // The owner added «украина» and «ukraine» as whole words only (0531).
  /^украина$/,
  /^ху(?:й|я|ю|ем|е|и|ев|ями|йло|ила|ище)$/,
  /^ху(?:й?н(?:я|и|ю|ей|е)|евый|евая|ево|евые|евший)$/,
  /^(?:на|по|ни|до|за|о)ху(?:й|я|еть|ел|ела|ело|ели|евший|ен(?:о|ый|ая|ое|ые))$/,
  /^хуесос(?:а|у|ы|ов|ом|ам|ами)?$/,
  /^(?:хуйпизда|пиздахуй)$/,
  /^пизд(?:а|ы|у|е|ой|ец|ецу|ецом|еца|еж|ить|ит|ил|ила|или|юк|юки|абол|обол|атый|атая|атое|атые|ато)$/,
  /^распиздяй(?:ка|ки|ство)?$/,
  /^(?:за|от|на|вы|про)пизд(?:ить|ил|ила|или|ит|ел|ела|ели)$/,
  /^бля(?:дь|ть|ди|дью|дей|дина|ины|ин|ство|дский|дская|дское|дские)?$/,
  /^(?:за|вы|на|от|по|про|разъ|съ|у|до|пере|подъ|въ)?еб(?:ать|ал|ала|ало|али|ет|ешь|ут|ем|и|ись|аться|ался|алась|ались|ется|утся|нул|нула|нули|нуть|нулся|нулась|нулись)?$/,
  /^(?:за|вы|на|от|по|про|разъ|съ|у|до)?ебан(?:ый|ая|ые|ое|утый|утая|утые|ат)?$/,
  /^еб(?:ло|лище|лан|ланы|ланка|учий|учая|учее|учие|ля|ник|ок|ки|ка)$/,
  /^(?:у|вы|на|за|про|разъ|съ)еб(?:ок|ки|ка|у|ись|ался|алась|ались)$/,
  /^(?:долбо|мозго|ху)еб(?:ы|а|ом)?$/,
  /^сук(?:а|и|у|ой|ам|ами|ах|ин|ина|ино|иного)$/,
  /^суч(?:ка|ки|ку|кой|ек|ара|ары|онок)$/,
  /^пид(?:ор|ар|ер|орас|арас|ераст|орок|орюга|рила|рило)(?:а|у|ы|ов|ом|ам|ами)?$/,
  /^мудак(?:а|у|и|ов|ом|ам|ами)?$/,
  /^мудил(?:а|ы|у|ой|е)$/,
  /^гандон(?:а|у|ы|ов|ом|ам|ами)?$/,
  /^ублюд(?:ок|ка|ку|ком|ки|ков|кам|ками)$/,
  /^шлюх(?:а|и|у|ой|ам|ами|ах)$/,
];

const lookalikes: Record<string, string> = {
  a: "а",
  c: "с",
  e: "е",
  k: "к",
  o: "о",
  p: "р",
  x: "х",
  y: "у",
};

function matchesRussianWord(word: string): boolean {
  if (!/[а-яё]/.test(word)) return false;
  const normalized = word
    .replace(/[acekopxy]/g, (letter) => lookalikes[letter])
    .replace(/ё/g, "е")
    .replace(/(.)\1+/gu, "$1");
  return russianStopWords.some((pattern) => pattern.test(normalized));
}

/** Whether the match's rude-name filter would replace this name for other players. */
export function isProfaneUsername(username: string): boolean {
  return (
    matcher.hasMatch(username) ||
    username
      .toLowerCase()
      .split(/[^\p{L}\p{M}]+/u)
      .some((word) => word === "ukraine" || matchesRussianWord(word))
  );
}
