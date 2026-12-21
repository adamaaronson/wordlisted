import searchTypes from '../js/searchtypes';

export default function getResults(wordlist, searchMode, functionInputs) {
  switch (searchMode.type) {
    case searchTypes.SINGLE:
      return wordlist
        .getWords(searchMode.func(...functionInputs))
        .map((x) => [x]);
    case searchTypes.PAIRS:
      return wordlist
        .getPairs(searchMode.func(...functionInputs))
        .map((pair) => [pair.word1, pair.word2]);
    case searchTypes.MULTIPAIRS:
      return wordlist
        .getMultipairs(searchMode.func(...functionInputs))
        .map((pair) => [pair.word1, pair.word2]);
    case searchTypes.MAPPAIRS:
      return wordlist
        .getMappairs(searchMode.func(...functionInputs), searchMode.mapFunc)
        .map((pair) => [pair.word1, pair.word2]);
    case searchTypes.WITHSET:
      return wordlist
        .getWordsWithSet(searchMode.func(...functionInputs, wordlist.set))
        .map((x) => [x]);
    case searchTypes.SETS:
      const results = wordlist.getSets(searchMode.func(...functionInputs));
      return results;
    case searchTypes.STATS:
      return wordlist.list.map((word) => [
        word,
        searchMode.func(...functionInputs)(word),
      ]);
    default:
      return [];
  }
}
