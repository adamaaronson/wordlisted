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
        .getWords(searchMode.func(...functionInputs, wordlist.set))
        .map((x) => [x]);
    case searchTypes.PAIRSWITHSET:
      return wordlist.list
        .map((word) => searchMode.func(...functionInputs, wordlist.set)(word))
        .filter((result) => result.length > 0);
    case searchTypes.SETS:
      return wordlist.getSets(searchMode.func(...functionInputs));
    case searchTypes.STATS:
      return wordlist.list.map((word) => [
        word,
        searchMode.func(...functionInputs)(word),
      ]);
    default:
      return [];
  }
}
