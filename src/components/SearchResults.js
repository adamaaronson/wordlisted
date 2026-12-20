import React, { useState } from 'react';
import '../css/SearchResults.scss';
import SearchResultsList from './SearchResultsList';
import SearchResultsNavigator from './SearchResultsNavigator';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClose } from '@fortawesome/free-solid-svg-icons';
import { filterResults } from './SearchFilters';
import sorts from '../js/resultsorts';
import searchTypes from '../js/searchtypes';

const EMPTY_FILTERS = {
  minLength: null,
  maxLength: null,
  minScore: null,
  maxScore: null,
  minValue: null,
  maxValue: null,
  minSetCount: null,
  maxSetCount: null,
};

function SearchResults(props) {
  const {
    results,
    wordlist,
    sortOrder,
    sortReverse,
    setSortOrder,
    searchMode,
    maxResults,
  } = props;

  const [firstIndex, setFirstIndex] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const [prev, setPrev] = useState({
    results,
    sortOrder,
    sortReverse,
    filters,
  });
  if (
    prev.results !== results ||
    prev.sortOrder !== sortOrder ||
    prev.sortReverse !== sortReverse ||
    prev.filters.minLength !== filters.minLength ||
    prev.filters.maxLength !== filters.maxLength ||
    prev.filters.minScore !== filters.minScore ||
    prev.filters.maxScore !== filters.maxScore ||
    prev.filters.minValue !== filters.minValue ||
    prev.filters.maxValue !== filters.maxValue ||
    prev.filters.minSetCount !== filters.minSetCount ||
    prev.filters.maxSetCount !== filters.maxSetCount
  ) {
    setPrev({ results, sortOrder, sortReverse, filters });
    setFirstIndex(0);
  }

  const showScores = !results.every((result) =>
    result.every((word) => wordlist.scores[word] === undefined),
  );
  let isSets = searchMode.type === searchTypes.SETS;
  let isValue = searchMode.type === searchTypes.VALUE;

  if (!showScores && (filters.minScore !== null || filters.maxScore !== null)) {
    setFilters((filters) => ({ ...filters, minScore: null, maxScore: null }));
  }
  if (
    !isSets &&
    (filters.minSetCount !== null || filters.maxSetCount !== null)
  ) {
    setFilters((filters) => ({
      ...filters,
      minSetCount: null,
      maxSetCount: null,
    }));
  }
  if (!isValue && (filters.minValue !== null || filters.maxValue !== null)) {
    setFilters((filters) => ({ ...filters, minValue: null, maxValue: null }));
  }

  function jumpToTop() {
    document.getElementById('search-results-box').scrollIntoView();
  }

  function showPrevResults(shouldJump) {
    setFirstIndex((firstIndex) => firstIndex - maxResults);

    if (shouldJump) {
      jumpToTop();
    }
  }

  function showNextResults(shouldJump) {
    setFirstIndex((firstIndex) => firstIndex + maxResults);

    if (shouldJump) {
      jumpToTop();
    }
  }

  const filteredResults = filterResults(results, filters, wordlist, searchMode);

  // filters can mess up the sorting order when sorting by set count
  if (
    sortOrder === sorts.COUNT &&
    !Object.values(filters).every((value) => value === null)
  ) {
    filteredResults.sort((a, b) => b.length - a.length);

    if (sortReverse) {
      filteredResults.reverse();
    }
  }

  // derived from https://stackoverflow.com/questions/44656610/download-a-string-as-txt-file-in-react/44661948
  function downloadAsTxt() {
    const element = document.createElement('a');
    const file = new Blob(
      [
        filteredResults
          .map((result) =>
            result
              .map(
                (word) =>
                  // word optionally followed by semicolon and score
                  word +
                  (wordlist.scores[word] !== undefined
                    ? ';' + wordlist.scores[word]
                    : ''),
              )
              .join(', '),
          )
          .join('\n'),
      ],
      { type: 'text/plain' },
    );

    element.href = URL.createObjectURL(file);
    element.download = `${searchMode.value}-results.txt`;
    document.body.appendChild(element);
    element.click();
  }

  return (
    <div className="search-results">
      <div className="results-counter">
        <div className="results-count-label">Results</div>
        {results.length > 0 && (
          <div className="results-count">
            <div className="results-count-number">{filteredResults.length}</div>
            {filteredResults.length > maxResults && (
              <SearchResultsNavigator
                numResults={filteredResults.length}
                maxResults={maxResults}
                firstIndex={firstIndex}
                showPrevResults={showPrevResults}
                showNextResults={showNextResults}
                jumpToTop={false}
              />
            )}
            <div className="download-results-button-wrapper">
              <button
                className="nice-button small-button download-results-button"
                onClick={() => {
                  if (showFilters) {
                    setFilters(EMPTY_FILTERS);
                  }
                  setShowFilters((showFilters) => !showFilters);
                }}
              >
                {showFilters ? (
                  <span>
                    Filter{' '}
                    <FontAwesomeIcon
                      icon={faClose}
                      style={{ marginLeft: '0.25em' }}
                    />
                  </span>
                ) : (
                  'Filter'
                )}
              </button>
              <button
                className="nice-button small-button blue-button download-results-button"
                onClick={downloadAsTxt}
              >
                Download
              </button>
            </div>
          </div>
        )}
      </div>

      {results.length > 0 && (
        <>
          <SearchResultsList
            sortOrder={sortOrder}
            sortReverse={sortReverse}
            setSortOrder={setSortOrder}
            results={filteredResults}
            firstIndex={firstIndex}
            maxResults={maxResults}
            wordlist={wordlist}
            searchMode={searchMode}
            showFilters={showFilters}
            filters={filters}
            setFilters={setFilters}
            showScores={showScores}
          />

          <div className="below-results">
            {filteredResults.length > maxResults && (
              <SearchResultsNavigator
                numResults={filteredResults.length}
                maxResults={maxResults}
                firstIndex={firstIndex}
                showPrevResults={showPrevResults}
                showNextResults={showNextResults}
                jumpToTop={true}
              />
            )}
          </div>
        </>
      )}
      <div className="results-counter">
        {filteredResults.length === 0 && (
          <div className="results-count no-results">
            <div className="no-results-message">I have no words...</div>
            <div className="no-results-icon">😭</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default React.memo(SearchResults, (prevProps, nextProps) => {
  return (
    prevProps.results === nextProps.results &&
    prevProps.sortOrder === nextProps.sortOrder &&
    prevProps.sortReverse === nextProps.sortReverse
  );
});
