export default class Wordplay {
  // returns only the letters in the word
  static cleanWord(word) {
    return word.toUpperCase().replaceAll(/[^\p{L}]/gu, '');
  }

  // returns reverse word
  static reverse(word) {
    return word.split('').reverse().join('');
  }

  // return sorted word
  static sort(word) {
    return word.split('').sort().join('');
  }

  // returns letter bank
  static getLetterBank(word) {
    return [...new Set(word)].sort().join('');
  }

  // returns word with diacritics removed
  static removeDiacritics(word) {
    return word.normalize('NFD').replace(/\p{Diacritic}/gu, '');
  }

  // returns word with only alphabetic characters
  static toAlphabetLetters(word) {
    return [...this.removeDiacritics(word)]
      .filter((letter) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.includes(letter))
      .join('');
  }

  // returns word's letter counts
  static getLetterCounts(word) {
    const letterCounts = new Map();
    for (const letter of word) {
      letterCounts.set(letter, (letterCounts.get(letter) ?? 0) + 1);
    }
    return letterCounts;
  }

  // returns whether word1 and word2 are anagrams
  static areAnagrams(word1, word2) {
    var sortedWord1 = this.sort(word1);
    var sortedWord2 = this.sort(word2);
    return sortedWord1 === sortedWord2;
  }

  // returns whether word1 contains an anagram of word2
  static containsAnagram(word1, word2) {
    if (word1.includes(word2)) {
      return false;
    }
    var sortedWord2 = this.sort(word2);
    for (var i = 0; i < word1.length - word2.length + 1; i++) {
      var word1Substring = word1.substring(i, i + word2.length);
      if (word1Substring === word2) {
        continue;
      }
      var sortedWord1Substring = this.sort(word1Substring);
      if (sortedWord1Substring === sortedWord2) {
        return true;
      }
    }
    return false;
  }

  // returns whether the word matches the regex, case insensitively
  static matchesRegex(word, regex) {
    var caseInsensitiveRegex;
    caseInsensitiveRegex = new RegExp(regex, 'i');
    return caseInsensitiveRegex.test(word);
  }

  // returns number of regex matches in word
  static getRegexCount(word, regex) {
    const re = new RegExp(`(?=${regex})`, 'gi');
    return (word.match(re) || []).length;
  }

  // returns whether the input is a valid simple pattern
  static isValidPattern(pattern) {
    return pattern.split('').every((letter) => /[\w?*]/.test(letter));
  }

  // returns regex equivalent to given simple pattern
  static patternToRegex(pattern) {
    return '^' + pattern.replaceAll('?', '.').replaceAll('*', '.*') + '$';
  }

  // returns whether the word matchers the given simple pattern, case insensitively
  static matchesPattern(word, pattern) {
    return this.matchesRegex(word, this.patternToRegex(pattern));
  }

  // returns whether word2 contains only and all the letters in word1
  static isLetterBank(word1, word2) {
    return (
      word1 !== word2 && this.getLetterBank(word1) === this.getLetterBank(word2)
    );
  }

  // returns whether word can be made using only the letters in tiles
  static isScrabbleWord(word, tiles) {
    // sort letters of tiles and word
    tiles = this.sort(tiles);
    word = this.sort(word);

    var tile_counter = 0;
    var word_counter = 0;
    var fail = false;

    while (word_counter < word.length && tile_counter < tiles.length) {
      var tile_current = tiles[tile_counter];
      var word_current = word[word_counter];

      if (tile_current > word_current) {
        fail = true;
        break;
      } else if (tile_current === word_current) {
        tile_counter++;
        word_counter++;
      } else {
        tile_counter++;
      }
    }

    return word_counter === word.length && !fail;
  }

  // returns whether word is supervocalic
  static isSupervocalic(word) {
    const letterCounts = this.getLetterCounts(word);
    return [...'AEIOU'].every((letter) => letterCounts.get(letter) === 1);
  }

  // returns whether word is euryvocalic
  static isEuryvocalic(word) {
    const letterCounts = this.getLetterCounts(word);
    return [...'AEIOUY'].every((letter) => letterCounts.get(letter) === 1);
  }

  // returns whether word is monovoc
  static isMonovoc(word) {
    return [...'AEIOUY'].filter((vowel) => word.includes(vowel)).length === 1;
  }

  // returns whether word is monovoc
  static isMonoconsonantal(word) {
    return (
      [...'BCDFGHJKLMNPQRSTVWXZ'].filter((vowel) => word.includes(vowel))
        .length === 1
    );
  }

  // strips word of its vowels
  static removeVowels(word) {
    return word.replaceAll(/[AEIOUY]/gi, '');
  }

  // strips word of its consonants
  static removeConsonants(word) {
    return word.replaceAll(/[BCDFGHJKLMNPQRSTVWXZ]/gi, '');
  }

  // returns whether word1 and word2 are a consonantcy
  static isConsonantcy(word1, word2) {
    return (
      word1 !== word2 && this.removeVowels(word1) === this.removeVowels(word2)
    );
  }

  // returns whether word1 and word2 are a vowelcy
  static isVowelcy(word1, word2) {
    return (
      word1 !== word2 &&
      this.removeConsonants(word1) === this.removeConsonants(word2)
    );
  }

  // returns whether word is flanked by the bread word
  static isSandwichWord(word, bread) {
    if (word.length <= bread.length) {
      return false;
    }

    for (var i = 1; i < bread.length; i++) {
      if (
        word.startsWith(bread.substring(0, i)) &&
        word.endsWith(bread.substring(i, bread.length))
      ) {
        return true;
      }
    }
    return false;
  }

  // returns whether word1 is spread inside word2
  static isSpread(word1, word2) {
    if (word1 === word2) {
      return false;
    }

    let i1 = 0;
    let i2 = 0;
    while (i1 < word1.length && i2 < word2.length) {
      if (word1[i1] === word2[i2]) {
        i1++;
        i2++;
      } else {
        i2++;
      }
    }
    return i1 === word1.length;
  }

  // returns whether word can be made using only the limited alphabet
  static usesLettersFrom(word, alphabet) {
    alphabet = this.cleanWord(alphabet); // remove non-alpha characters
    var regex = '^[' + alphabet + ']*$';
    return new RegExp(regex).test(word);
  }

  // returns whether word can be made using none of the given letters
  static usesNoLettersFrom(word, letters) {
    return letters.split('').every((letter) => !word.includes(letter));
  }

  // returns whether word can be spelled with given spelling bee puzzle
  static spellingBee(word, centerLetter, outerLetters) {
    var allLetters = centerLetter + outerLetters;
    var wordLetters = word.split('');
    return (
      word.includes(centerLetter) &&
      wordLetters.every((letter) => allLetters.includes(letter)) &&
      word.length >= 4
    );
  }

  // returns whether word is a palindrome
  static isPalindrome(word) {
    return word === this.reverse(word);
  }

  // returns whether word is almost a palindrome
  static isAlmostPalindrome(word) {
    return (
      this.getDistance(word, this.reverse(word)) <= 2 &&
      !this.isPalindrome(word)
    );
  }

  // returns whether word is an interrupted palindrome
  static isInterruptedPalindrome(word) {
    if (this.isPalindrome(word)) {
      return false;
    }
    for (let i = 1; i < word.length - 1; i++) {
      if (this.isPalindrome(word.slice(0, i) + word.slice(i + 1))) {
        return true;
      }
    }
    return false;
  }

  // returns reversed word if alphabetically greater, or nothing otherwise
  static getSemordnilap(word) {
    var reversed = this.reverse(word);
    if (reversed > word) {
      return reversed;
    } else {
      // return something that definitely won't be in the wordlist
      return '';
    }
  }

  // returns whether word is an isogram
  static isIsogram(word) {
    return this.getLetterBank(word).length === word.length;
  }

  // returns Hamming distance between two words
  static getDistance(word1, word2) {
    if (word1.length !== word2.length) {
      return -1;
    }

    let distance = 0;
    for (let i = 0; i < word1.length; i++) {
      if (word1[i] !== word2[i]) {
        distance++;
      }
    }
    return distance;
  }

  // returns whether word1 and word2 are some Hamming distance away
  static isDistance(word1, word2, distance) {
    if (isNaN(distance)) {
      throw new Error();
    }
    return this.getDistance(word1, word2) === distance;
  }

  // returns whether word1 and word2 are n distance away from being anagrams
  static areAlmostAnagrams(word1, word2, n) {
    if (word1 === word2) {
      return false;
    }
    if (word1.length !== word2.length) {
      return false;
    }
    if (isNaN(n)) {
      throw new Error();
    }

    let letters = {};

    for (const letter of word1) {
      if (letters[letter] === undefined) {
        letters[letter] = 1;
      } else {
        letters[letter]++;
      }
    }

    for (const letter of word2) {
      if (letters[letter] === undefined) {
        letters[letter] = -1;
      } else {
        letters[letter]--;
      }
    }

    let distance = 0;

    for (const letter in letters) {
      distance += Math.abs(letters[letter]);
    }

    return distance / 2 === n;
  }

  // returns array of all possible words formed by replacing one instance of a string with another
  static replaceOne(word, from, to) {
    from = this.cleanWord(from); // remove non-alpha characters
    if (!from) {
      return [];
    }

    let regex = new RegExp(from, 'gi'),
      result,
      indices = [];
    while ((result = regex.exec(word))) {
      indices.push(result.index);
    }

    let results = indices.map(
      (i) => word.slice(0, i) + to + word.slice(i + from.length),
    );
    results = [...new Set(results)]; // remove duplicates
    return results;
  }

  static replacePrefix(word, from, to) {
    from = this.cleanWord(from); // remove non-alpha characters
    if (!from) {
      return [];
    }

    return word.replace(new RegExp(`^${from}`, 'gi'), to);
  }

  static replaceSuffix(word, from, to) {
    from = this.cleanWord(from); // remove non-alpha characters
    if (!from) {
      return [];
    }

    return word.replace(new RegExp(`${from}$`, 'gi'), to);
  }

  // returns array of all possible words formed by replacing any letters in string with another
  static replaceAny(word, letters) {
    if (letters.length >= word.length) {
      return [];
    }

    let results = [];

    for (let i = 0; i < word.length - letters.length + 1; i++) {
      results.push(word.slice(0, i) + letters + word.slice(i + letters.length));
    }

    return results;
  }

  // returns whether word contains center in the dead center
  static isDeadCenter(word, center) {
    return (
      word.length > center.length &&
      word.includes(word) &&
      word.length % 2 === center.length % 2 &&
      word.slice((word.length - center.length) / 2).slice(0, center.length) ===
        center
    );
  }

  static isInterruptingLetter(word, contains) {
    contains = this.cleanWord(contains);
    for (let i = 1; i < contains.length; i++) {
      if (
        this.matchesRegex(word, `${contains.slice(0, i)}.${contains.slice(i)}`)
      ) {
        return true;
      }
    }
    return false;
  }

  static isHiddenLetterChanges(word, contains, num) {
    num = parseInt(num);
    for (let i = 0; i <= word.length - contains.length; i++) {
      if (this.isDistance(word.slice(i, i + contains.length), contains, num)) {
        return true;
      }
    }
    return false;
  }

  // returns word when swap1 and swap2 are swapped
  static letterSwap(word, swap1, swap2) {
    if (!word.includes(swap1) || !word.includes(swap2)) {
      return '';
    }

    let temp = '$';
    let result = word
      .replaceAll(swap1, temp)
      .replaceAll(swap2, swap1)
      .replaceAll(temp, swap2);

    return result > word ? result : '';
  }

  // returns whether word is repeater
  static isRepeater(word) {
    return (
      word.length % 2 === 0 &&
      word.slice(0, word.length / 2) === word.slice(word.length / 2)
    );
  }

  // returns whether word is neckout
  static isNeckout(word) {
    return (
      !this.isRepeater(word) &&
      word.length % 2 === 0 &&
      this.areAnagrams(
        word.slice(0, word.length / 2),
        word.slice(word.length / 2),
      )
    );
  }

  // returns cryptogram representation of word
  static getCryptogramForm(word) {
    let cryptogramForm = [];
    let letters = new Map();

    for (let i = 0; i < word.length; i++) {
      const letter = word.charAt(i);
      if (letters.has(letter)) {
        cryptogramForm.push(letters.get(letter));
      } else {
        letters.set(letter, i);
        cryptogramForm.push(i);
      }
    }

    return cryptogramForm;
  }

  // returns whether words have same cryptogram pattern
  static areCryptograms(word1, word2) {
    if (word1.length !== word2.length) {
      return false;
    }

    if (word1 === word2) {
      return false;
    }

    const cryptogram1 = this.getCryptogramForm(word1);
    const cryptogram2 = this.getCryptogramForm(word2);

    for (let i = 0; i < cryptogram1.length; i++) {
      if (cryptogram1[i] !== cryptogram2[i]) {
        return false;
      }
    }

    return true;
  }

  // returns whether word's letters are in alphabetical order
  static isAlphabetical(word) {
    return word === this.sort(word);
  }

  // returns whether word can be split into two parts where
  // both parts are valid words and
  // part1 can precede/follow word1 to form a valid word and
  // part2 can precede/follow word2 to form a valid word
  static precedeOrFollow(word, word1, isPrecede1, word2, isPrecede2, wordset) {
    for (let i = 1; i < word.length; i++) {
      const part1 = word.slice(0, i);
      const part2 = word.slice(i);
      if (
        wordset.has(part1) &&
        wordset.has(part2) &&
        wordset.has(isPrecede1 ? part1 + word1 : word1 + part1) &&
        wordset.has(isPrecede2 ? part2 + word2 : word2 + part2)
      ) {
        return [part1, part2];
      }
    }
    return false;
  }

  static addInside(outerWord, innerWord) {
    const possibilities = [];
    for (let i = 1; i < outerWord.length; i++) {
      possibilities.push(
        outerWord.slice(0, i) + innerWord + outerWord.slice(i),
      );
    }
    return possibilities;
  }

  static isRectangular(word) {
    const counts = new Set(this.getLetterCounts(word).values());
    return counts.size === 1 && !counts.has(1);
  }

  static isPairedLetters(word) {
    return this.getLetterCounts(word)
      .values()
      .every((count) => count % 2 === 0);
  }

  static isLeftovers(word) {
    const counts = [...this.getLetterCounts(word).values()];
    return (
      new Set(counts).size === 2 &&
      counts.filter((x) => x === 1).length === 1 &&
      Math.max(...counts) === 2
    );
  }

  static isAnagrammedPalindrome(word) {
    if (this.isPalindrome(word)) {
      return false;
    }
    return (
      this.getLetterCounts(word)
        .values()
        .filter((x) => x % 2 === 1).length <= 1
    );
  }

  static isTriangular(word) {
    const counts = [...this.getLetterCounts(word).values()].toSorted(
      (a, b) => a - b,
    );
    return counts.every((val, index) => val === index + 1);
  }

  static isFibonacci(word) {
    const counts = [...this.getLetterCounts(word).values()].toSorted(
      (a, b) => a - b,
    );

    return (
      counts.length >= 2 &&
      counts[0] === 1 &&
      counts[1] === 1 &&
      counts.every(
        (val, index) =>
          index === 0 ||
          index === 1 ||
          val === counts[index - 1] + counts[index - 2],
      )
    );
  }

  static subtract(word1, word2) {
    const letterCounts = this.getLetterCounts(word1);
    for (const letter of word2) {
      const count = letterCounts.get(letter) ?? 0;
      if (count === 0) {
        return '';
      }
      letterCounts.set(letter, count - 1);
    }

    let str = '';
    for (const [letter, count] of letterCounts.entries()) {
      str += letter.repeat(count);
    }
    return str;
  }

  static removeJoey(word, joey) {
    const possibilities = new Set();

    const removeFrom = (wordIndex, joeyIndex, keptSoFar) => {
      if (joeyIndex === joey.length) {
        possibilities.add(keptSoFar + word.slice(wordIndex));
        return;
      }

      const lettersLeftInWord = word.length - wordIndex;
      const lettersLeftToRemove = joey.length - joeyIndex;
      if (lettersLeftInWord < lettersLeftToRemove) return;

      const currentLetter = word[wordIndex];
      const nextLetterToRemove = joey[joeyIndex];

      if (currentLetter === nextLetterToRemove) {
        removeFrom(wordIndex + 1, joeyIndex + 1, keptSoFar);
      }
      removeFrom(wordIndex + 1, joeyIndex, keptSoFar + currentLetter);
    };

    removeFrom(0, 0, '');
    return [...possibilities];
  }

  static doAlphabetCircleChordsIntersect(chord1, chord2) {
    const offset = chord1[0];
    chord1 = [(chord1[0] - offset + 26) % 26, (chord1[1] - offset + 26) % 26];
    chord2 = [(chord2[0] - offset + 26) % 26, (chord2[1] - offset + 26) % 26];

    const [, b] = chord1;
    const [c, d] = chord2;

    return (c > b && d < b) || (c < b && d > b);
  }

  static canBeWrittenOnAlphabetCircle(word) {
    if (!this.isIsogram(word)) return false;

    const chords = [];
    const a = 'a'.charCodeAt(0);

    for (let i = 0; i < word.length - 1; i++) {
      chords.push([word.charCodeAt(i) - a, word.charCodeAt(i + 1) - a]);
    }

    for (const chord1 of chords) {
      for (const chord2 of chords) {
        if (
          chord1 === chord2 ||
          chord1[0] === chord2[1] ||
          chord1[1] === chord2[0]
        ) {
          continue;
        }

        if (this.doAlphabetCircleChordsIntersect(chord1, chord2)) {
          return false;
        }
      }
    }

    return true;
  }

  static isAlphabetZigZag(word) {
    if (word.length < 3) {
      return false;
    }
    for (let i = 0; i < word.length - 2; i++) {
      const a = word.charCodeAt(i);
      const b = word.charCodeAt(i + 1);
      const c = word.charCodeAt(i + 2);

      if (a === b || b === c) {
        return false;
      }
      if ((a < b && b < c) || (a > b && b > c)) {
        return false;
      }
    }

    return true;
  }

  static isAlphabeticallyOutward(word) {
    if (!this.isIsogram(word)) {
      return false;
    }

    let min = undefined;
    let max = undefined;
    for (let i = 0; i < word.length; i++) {
      const c = word.charCodeAt(i);
      if (!min || c < min) {
        min = c;
      }
      if (!max || c > max) {
        max = c;
      }
      if (max !== c && min !== c) {
        return false;
      }
    }
    return true;
  }

  static isAlphabetHill(word, valley = false) {
    let started = false;
    let turned = false;
    for (let i = 1; i < word.length; i++) {
      const rises = word[i] > word[i - 1];
      const falls = word[i] < word[i - 1];
      const firstLeg = valley ? falls : rises;
      const secondLeg = valley ? rises : falls;

      if (firstLeg) {
        if (turned) return false;
        started = true;
      }
      if (secondLeg) {
        if (!started) return false;
        turned = true;
      }
    }
    return turned;
  }

  static caesarNormalize(word) {
    const offset = word.charCodeAt(0);
    const nums = [];

    for (let i = 0; i < word.length; i++) {
      nums.push((word.charCodeAt(i) - offset + 26) % 26);
    }

    return nums.map((num) => String.fromCharCode(num)).join('');
  }

  static qwertyShiftNormalize(word) {
    word = this.toAlphabetLetters(word);
    const qwerty = {
      A: [1, 0],
      B: [2, 4],
      C: [2, 2],
      D: [1, 2],
      E: [0, 2],
      F: [1, 3],
      G: [1, 4],
      H: [1, 5],
      I: [0, 7],
      J: [1, 6],
      K: [1, 7],
      L: [1, 8],
      M: [2, 6],
      N: [2, 5],
      O: [0, 8],
      P: [0, 9],
      Q: [0, 0],
      R: [0, 3],
      S: [1, 1],
      T: [0, 4],
      U: [0, 6],
      V: [2, 3],
      W: [0, 1],
      X: [2, 1],
      Y: [0, 5],
      Z: [2, 0],
    };
    const coords = [...word].map((letter) => qwerty[letter]);
    const diffs = [];
    for (let i = 1; i < coords.length; i++) {
      diffs.push([
        coords[i][0] - coords[i - 1][0],
        coords[i][1] - coords[i - 1][1],
      ]);
    }
    return JSON.stringify(diffs);
  }

  static caesarShift(word, shift) {
    const nums = [];
    const A = 65;

    for (let i = 0; i < word.length; i++) {
      nums.push(((word.charCodeAt(i) + shift - A + 26) % 26) + A);
    }

    return nums.map((num) => String.fromCharCode(num)).join('');
  }

  static atbashCipher(word) {
    const atbash = [...this.removeDiacritics(word)]
      .map((char) => String.fromCharCode(155 - char.charCodeAt(0)))
      .join('');
    return atbash < word ? '' : atbash;
  }

  static isAlphabetChunk(word) {
    const charCodes = [
      ...new Set(Array.from(word, (char) => char.charCodeAt(0))),
    ].sort();
    for (let i = 0; i < charCodes.length - 1; i++) {
      if (charCodes[i + 1] !== charCodes[i] + 1) {
        return false;
      }
    }
    return true;
  }

  static isAlphabeticallyNonadjacent(word) {
    if (!this.isIsogram(word)) {
      return false;
    }

    const charCodes = [
      ...new Set(Array.from(word, (char) => char.charCodeAt(0))),
    ].sort();
    for (let i = 0; i < charCodes.length - 1; i++) {
      if (charCodes[i + 1] - charCodes[i] === 1) {
        return false;
      }
    }
    return true;
  }

  static isAlphabetLine(word) {
    const charCodes = Array.from(word, (char) => char.charCodeAt(0));
    if (charCodes.length < 3) {
      return true;
    }
    const diff = charCodes[1] - charCodes[0];
    return charCodes.every((n, i) => i === 0 || n - charCodes[i - 1] === diff);
  }

  static isAlphabetQuadratic(word) {
    if (this.isAlphabetLine(word)) {
      return false;
    }
    const charCodes = Array.from(word, (char) => char.charCodeAt(0));
    if (charCodes.length < 4) {
      return true;
    }
    const secondDiff = charCodes[2] - 2 * charCodes[1] + charCodes[0];
    return charCodes.every(
      (n, i) =>
        i < 2 || n - 2 * charCodes[i - 1] + charCodes[i - 2] === secondDiff,
    );
  }

  static isAlphabetCubic(word) {
    if (this.isAlphabetLine(word) || this.isAlphabetQuadratic(word)) {
      return false;
    }
    const charCodes = Array.from(word, (char) => char.charCodeAt(0));
    if (charCodes.length < 5) {
      return true;
    }
    const thirdDiff =
      charCodes[3] - 3 * charCodes[2] + 3 * charCodes[1] - charCodes[0];
    return charCodes.every(
      (n, i) =>
        i < 3 ||
        n - 3 * charCodes[i - 1] + 3 * charCodes[i - 2] - charCodes[i - 3] ===
          thirdDiff,
    );
  }

  static getScrabbleScore(word) {
    const SCRABBLE_VALUES = {
      A: 1,
      B: 3,
      C: 3,
      D: 2,
      E: 1,
      F: 4,
      G: 2,
      H: 4,
      I: 1,
      J: 8,
      K: 5,
      L: 1,
      M: 3,
      N: 1,
      O: 1,
      P: 3,
      Q: 10,
      R: 1,
      S: 1,
      T: 1,
      U: 1,
      V: 4,
      W: 4,
      X: 8,
      Y: 4,
      Z: 10,
    };

    return [...this.toAlphabetLetters(word)].reduce((score, char) => {
      return score + SCRABBLE_VALUES[char];
    }, 0);
  }

  static getWordScore(word) {
    return [...this.toAlphabetLetters(word)].reduce((score, char) => {
      return score + (char.charCodeAt(0) - 64);
    }, 0);
  }

  static populationStandardDeviation(arr) {
    const n = arr.length;
    const mean = arr.reduce((sum, val) => sum + val, 0) / n;
    const sumOfSquaredDiffs = arr.reduce(
      (sum, val) => sum + (val - mean) ** 2,
      0,
    );

    return Math.sqrt(sumOfSquaredDiffs / n);
  }

  static getAlphabetStandardDeviation(word) {
    return this.populationStandardDeviation(
      Array.from(this.toAlphabetLetters(word), (char) => char.charCodeAt(0)),
      true,
    );
  }

  static getAlphabetRange(word) {
    const codes = Array.from(this.toAlphabetLetters(word), (char) =>
      char.charCodeAt(0),
    );
    return Math.max(...codes) - Math.min(...codes) + 1;
  }

  static getSubstrings(word) {
    const substrings = new Set();
    for (let i = 0; i < word.length; i++) {
      for (let j = i + 1; j < word.length + 1; j++) {
        substrings.add(word.slice(i, j));
      }
    }
    return [...substrings];
  }

  static getProperSubstrings(word) {
    const substrings = new Set();
    for (let i = 1; i < word.length; i++) {
      for (let j = i + 1; j < word.length; j++) {
        substrings.add(word.slice(i, j));
      }
    }
    return [...substrings];
  }

  static getPrefixes(word) {
    const substrings = new Set();
    for (let i = 1; i <= word.length; i++) {
      substrings.add(word.slice(0, i));
    }
    return [...substrings];
  }

  static getSuffixes(word) {
    const substrings = new Set();
    for (let i = 0; i < word.length; i++) {
      substrings.add(word.slice(i));
    }
    return [...substrings];
  }

  static getLongestPalindromicSubsequence(word) {
    const row = new Array(word.length).fill(0);

    for (let i = word.length - 1; i >= 0; i--) {
      let diagonal = 0;
      row[i] = 1;
      for (let j = i + 1; j < word.length; j++) {
        const below = row[j];
        row[j] =
          word[i] === word[j] ? diagonal + 2 : Math.max(below, row[j - 1]);
        diagonal = below;
      }
    }

    return word.length ? row[word.length - 1] : 0;
  }

  static getLongestPalindromicSubstring(word) {
    let longest = 0;

    for (let center = 0; center < 2 * word.length - 1; center++) {
      let left = Math.floor(center / 2);
      let right = Math.ceil(center / 2);

      while (left >= 0 && right < word.length && word[left] === word[right]) {
        left--;
        right++;
      }

      longest = Math.max(longest, right - left - 1);
    }

    return longest;
  }

  static getLongestAlphabetRun(word) {
    let longest = 0;
    let run = 0;
    for (let i = 0; i < word.length; i++) {
      run = word.charCodeAt(i) === word.charCodeAt(i - 1) + 1 ? run + 1 : 1;
      longest = Math.max(longest, run);
    }
    return longest;
  }

  static getLongestAlphabetJoey(word) {
    const runs = new Map();
    for (let i = 0; i < word.length; i++) {
      const c = word.charCodeAt(i);
      runs.set(c, (runs.get(c - 1) ?? 0) + 1);
    }
    return Math.max(0, ...runs.values());
  }

  static getLongestAlphabetAnagram(word) {
    let longest = 0;
    for (let i = 0; i < word.length; i++) {
      const seen = new Set();
      let min = Infinity;
      let max = -Infinity;
      for (let j = i; j < word.length; j++) {
        const c = word.charCodeAt(j);
        if (seen.has(c)) break;
        seen.add(c);
        min = Math.min(min, c);
        max = Math.max(max, c);
        if (max - min === seen.size - 1) {
          longest = Math.max(longest, seen.size);
        }
      }
    }
    return longest;
  }

  static getLongestAlphabetRequiredLetters(word) {
    const codes = new Set(Array.from(word, (char) => char.charCodeAt(0)));
    let longest = 0;
    for (const c of codes) {
      let end = c;
      while (codes.has(end)) end++;
      longest = Math.max(longest, end - c);
    }
    return longest;
  }

  static getLongestAlphabeticalSubstring(word) {
    let longest = 0;
    let run = 0;
    for (let i = 0; i < word.length; i++) {
      run = word[i] > word[i - 1] ? run + 1 : 1;
      longest = Math.max(longest, run);
    }
    return longest;
  }

  static getLongestAlphabeticalSubsequence(word) {
    const lengths = [];
    for (let i = 0; i < word.length; i++) {
      lengths[i] = 1;
      for (let j = 0; j < i; j++) {
        if (word[j] < word[i]) {
          lengths[i] = Math.max(lengths[i], lengths[j] + 1);
        }
      }
    }
    return Math.max(0, ...lengths);
  }

  static getLongestAlphabetLetterBank(word) {
    let longest = 0;
    for (let i = 0; i < word.length; i++) {
      const seen = new Set();
      let min = Infinity;
      let max = -Infinity;
      for (let j = i; j < word.length; j++) {
        const c = word.charCodeAt(j);
        seen.add(c);
        min = Math.min(min, c);
        max = Math.max(max, c);
        if (max - min === seen.size - 1) {
          longest = Math.max(longest, j - i + 1);
        }
      }
    }
    return longest;
  }

  static moveLettersLater(word, letters) {
    if (!word.includes(letters)) {
      return [];
    }

    const possibilities = new Set();

    for (let i = 0; i <= word.length - letters.length; i++) {
      if (word.slice(i, i + letters.length) === letters) {
        const left = word.slice(0, i);
        const right = word.slice(i + letters.length);
        for (let j = 1; j <= word.length - i - letters.length; j++) {
          possibilities.add(
            left + right.slice(0, j) + letters + right.slice(j),
          );
        }
      }
    }

    return [...possibilities];
  }

  static getOddAlternatingLetters(word) {
    return [...word].filter((_, i) => i % 2 === 0).join('');
  }

  static getEvenAlternatingLetters(word) {
    return [...word].filter((_, i) => i % 2 === 1).join('');
  }

  static getBothAlternatingLetters(word, wordset) {
    const odds = this.getOddAlternatingLetters(word);
    const evens = this.getEvenAlternatingLetters(word);
    if (wordset.has(odds) && wordset.has(evens)) {
      return [word, odds, evens];
    }
    return [];
  }

  static getLetterChanges(word) {
    const letterChanges = [];
    for (let i = 0; i < word.length; i++) {
      letterChanges.push(word.slice(0, i) + '_' + word.slice(i + 1));
    }
    return letterChanges;
  }
}
