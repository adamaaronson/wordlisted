import { useState } from 'react';
import searchTypes from '../js/searchtypes';

export function filterResults(results, filters, wordlist, searchMode) {
  if (searchMode.type === searchTypes.SETS) {
    return results
      .map((result) =>
        filters.minLength === null
          ? result
          : result.filter((x) => x.length >= filters.minLength),
      )
      .map((result) =>
        filters.maxLength === null
          ? result
          : result.filter((x) => x.length <= filters.maxLength),
      )
      .map((result) =>
        filters.minScore === null
          ? result
          : result.filter((x) => wordlist.scores[x] >= filters.minScore),
      )
      .map((result) =>
        filters.maxScore === null
          ? result
          : result.filter((x) => wordlist.scores[x] <= filters.maxScore),
      )
      .filter(
        (result) =>
          filters.minSetCount === null || result.length >= filters.minSetCount,
      )
      .filter(
        (result) =>
          filters.maxSetCount === null || result.length <= filters.maxSetCount,
      )
      .filter((result) => result.length > 1);
  }

  if (searchMode.type === searchTypes.STATS) {
    return results
      .filter(
        (result) =>
          filters.minLength === null || result[0].length >= filters.minLength,
      )
      .filter(
        (result) =>
          filters.maxLength === null || result[0].length <= filters.maxLength,
      )
      .filter(
        (result) =>
          filters.minScore === null ||
          wordlist.scores[result[0]] >= filters.minScore,
      )
      .filter(
        (result) =>
          filters.maxScore === null ||
          wordlist.scores[result[0]] <= filters.maxScore,
      )
      .filter(
        (result) => filters.minValue === null || result[1] >= filters.minValue,
      )
      .filter(
        (result) => filters.maxValue === null || result[1] <= filters.maxValue,
      );
  }

  return results
    .filter(
      (result) =>
        filters.minLength === null ||
        result.every((x) => x.length >= filters.minLength),
    )
    .filter(
      (result) =>
        filters.maxLength === null ||
        result.every((x) => x.length <= filters.maxLength),
    )
    .filter(
      (result) =>
        filters.minScore === null ||
        result.every((x) => wordlist.scores[x] >= filters.minScore),
    )
    .filter(
      (result) =>
        filters.maxScore === null ||
        result.every((x) => wordlist.scores[x] <= filters.maxScore),
    );
}

export function SearchFilters({
  minKey,
  maxKey,
  filters,
  setFilters,
  className,
}) {
  const [draft, setDraft] = useState({
    min: filters[minKey] ?? '',
    max: filters[maxKey] ?? '',
  });

  const toNum = (s) => (s === '' ? null : Number(s));
  const min = toNum(draft.min);
  const max = toNum(draft.max);
  const inverted = min !== null && max !== null && min > max;

  function update(which, text) {
    const next = { ...draft, [which]: text };
    setDraft(next);

    const nMin = toNum(next.min);
    const nMax = toNum(next.max);

    // Mid-typing states like min=3, max=1 are not applied yet.
    if (nMin !== null && nMax !== null && nMin > nMax) return;

    setFilters((f) => ({ ...f, [minKey]: nMin, [maxKey]: nMax }));
  }

  return (
    <div className={`results-filters ${className ?? ''}`}>
      <input
        className={`results-filter ${inverted ? 'invalid' : ''}`}
        type="number"
        placeholder="min"
        value={draft.min}
        onChange={(e) => update('min', e.target.value)}
      />
      <input
        className={`results-filter ${inverted ? 'invalid' : ''}`}
        type="number"
        placeholder="max"
        value={draft.max}
        onChange={(e) => update('max', e.target.value)}
      />
    </div>
  );
}
