import React from 'react';
import '../css/SearchResultsList.scss';
import sorts from '../js/resultsorts.js';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import searchTypes from '../js/searchtypes.js';
import { getScoreBackground } from '../js/colors.js';
import { SearchFilters } from './SearchFilters.js';

export default function SearchResultsList(props) {
  const {
    sortOrder,
    sortReverse,
    setSortOrder,
    results,
    firstIndex,
    maxResults,
    wordlist,
    searchMode,
    showFilters,
    filters,
    setFilters,
    showScores,
  } = props;

  function getSortArrowClasses(newSortOrder) {
    let classes = '';

    if (newSortOrder === sortOrder) {
      classes += 'active-sort';

      if (sortReverse) {
        classes += ' reverse-sort';
      }
    } else {
      classes += 'inactive-sort';
    }

    return classes;
  }

  function updateSort(newSortOrder) {
    setSortOrder(sortOrder === newSortOrder ? sorts.REVERSE : newSortOrder);
  }

  let isSets = searchMode.type === searchTypes.SETS;
  let isStats = searchMode.type === searchTypes.STATS;

  let resultsStyle = {
    gridTemplateColumns: `auto 1fr auto${isSets || isStats ? ' auto' : ''}${showScores ? ' auto' : ''}`,
  };

  return (
    <div className="results-list" style={resultsStyle}>
      <div className="results-list-header results-number-header results-number">
        {/* nothing */}
      </div>

      <div className="results-list-header results-word-header">
        <button
          className="sort-results-button sort-by-word linky-button"
          onClick={() => updateSort(sorts.ABC)}
        >
          <span className="sort-results-text">Word</span>
          <FontAwesomeIcon
            icon={faCaretDown}
            className={'sort-results-arrow ' + getSortArrowClasses(sorts.ABC)}
          />
        </button>
      </div>

      {isSets && (
        <div className={'results-list-header results-set-count-header'}>
          <button
            className="sort-results-button sort-by-length linky-button"
            onClick={() => updateSort(sorts.COUNT)}
          >
            <FontAwesomeIcon
              icon={faCaretDown}
              className={
                'sort-results-arrow left-arrow ' +
                getSortArrowClasses(sorts.COUNT)
              }
            />
            <span className="sort-results-text">Count</span>
          </button>
        </div>
      )}

      {isStats && (
        <div className={'results-list-header results-set-count-header'}>
          <button
            className="sort-results-button sort-by-length linky-button"
            onClick={() => updateSort(sorts.STATS)}
          >
            <FontAwesomeIcon
              icon={faCaretDown}
              className={
                'sort-results-arrow left-arrow ' +
                getSortArrowClasses(sorts.STATS)
              }
            />
            <span className="sort-results-text">Stat</span>
          </button>
        </div>
      )}

      <div
        className={
          'results-list-header results-length-header' +
          (!showScores ? ' last-results-column' : '')
        }
      >
        <button
          className="sort-results-button sort-by-length linky-button"
          onClick={() => updateSort(sorts.LENGTH)}
        >
          <FontAwesomeIcon
            icon={faCaretDown}
            className={
              'sort-results-arrow left-arrow ' +
              getSortArrowClasses(sorts.LENGTH)
            }
          />
          <span className="sort-results-text">Length</span>
        </button>
      </div>

      {showScores && (
        <div
          className={
            'results-list-header results-score-header' +
            (showScores ? ' last-results-column' : '')
          }
        >
          <button
            className="sort-results-button sort-by-score linky-button"
            onClick={() => updateSort(sorts.SCORE)}
          >
            <FontAwesomeIcon
              icon={faCaretDown}
              className={
                'sort-results-arrow left-arrow ' +
                getSortArrowClasses(sorts.SCORE)
              }
            />
            <span className="sort-results-text">Score</span>
          </button>
        </div>
      )}

      {showFilters && (
        <>
          <div>{/* no number filter */}</div>
          <div>{/* no word filter */}</div>
          {isSets && (
            <SearchFilters
              minKey="minSetCount"
              maxKey="maxSetCount"
              filters={filters}
              setFilters={setFilters}
              className="set-count-filters"
            />
          )}
          {isStats && (
            <SearchFilters
              minKey="minValue"
              maxKey="maxValue"
              filters={filters}
              setFilters={setFilters}
              className="value-filters"
            />
          )}
          <SearchFilters
            minKey="minLength"
            maxKey="maxLength"
            filters={filters}
            setFilters={setFilters}
            className={`length-filters ${showScores ? '' : 'last-results-column'}`}
          />
          {showScores && (
            <SearchFilters
              minKey="minScore"
              maxKey="maxScore"
              filters={filters}
              setFilters={setFilters}
              className="score-filters last-results-column"
            />
          )}
        </>
      )}

      {results.slice(firstIndex, firstIndex + maxResults).map((x, index) => (
        <React.Fragment key={index}>
          <div
            className={'results-number' + (index % 2 ? ' even-result' : '')}
            key={index + 'num'}
          >
            {index + firstIndex + 1}
          </div>

          <div
            className={'results-word' + (index % 2 ? ' even-result' : '')}
            key={index}
          >
            {isSets ? (
              <div className="results-set">
                {x.map((value) => (
                  <div className="results-set-result" key={value}>
                    {value}
                  </div>
                ))}
              </div>
            ) : x.length === 1 || isStats ? (
              <span>{x[0]}</span>
            ) : (
              <span>
                {x.map((value, index) => (
                  <span key={`${value}${index}`}>
                    {index > 0 && (
                      <>
                        <span className="pair-divider">{'\u2192'}</span>{' '}
                      </>
                    )}
                    {value}{' '}
                  </span>
                ))}
              </span>
            )}
          </div>

          {isSets && (
            <div
              className={
                'results-set-count' + (index % 2 ? ' even-result' : '')
              }
              key={index + 'count'}
            >
              {x.length}
            </div>
          )}
          {isStats && (
            <div
              className={
                'results-set-count' + (index % 2 ? ' even-result' : '')
              }
              key={index + 'stats'}
            >
              {x[1].toFixed(
                searchMode.value.includes('average') ||
                  searchMode.value.includes('standard-deviation')
                  ? 3
                  : 0,
              )}
            </div>
          )}

          <div
            className={
              'results-length' +
              (index % 2 ? ' even-result' : '') +
              (!showScores ? ' last-results-column' : '')
            }
            key={index + 'len'}
          >
            <span className="results-length-text">
              {isSets ? (
                <div className="results-set">
                  {x.map((value) => (
                    <div className="results-set-result" key={value}>
                      {value.length}
                    </div>
                  ))}
                </div>
              ) : x.length === 1 || isStats ? (
                <span>{x[0].length}</span>
              ) : (
                <span>
                  {x.map((value, index) => (
                    <span key={`${value}${index}`}>
                      {index > 0 && (
                        <>
                          <span className="pair-divider">{'\u2192'}</span>{' '}
                        </>
                      )}
                      {value.length}{' '}
                    </span>
                  ))}
                </span>
              )}
            </span>
          </div>

          {showScores && (
            <div
              className={
                'results-score' +
                (index % 2 ? ' even-result' : '') +
                (showScores ? ' last-results-column' : '')
              }
              key={index + 'score'}
            >
              {isSets ? (
                <div className="results-set results-set-score">
                  {x.map((value) => (
                    <div
                      className="results-score-bubble"
                      key={value}
                      style={getScoreBackground([value], wordlist)}
                    >
                      <span className="results-score-text">
                        {wordlist.scores[value] === undefined
                          ? '—'
                          : wordlist.scores[value]}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className="results-score-bubble"
                  style={getScoreBackground(x, wordlist)}
                >
                  <span className="results-score-text">
                    {(isStats ? x.slice(0, 1) : x)
                      .map((word) =>
                        wordlist.scores[word] === undefined
                          ? '—'
                          : wordlist.scores[word],
                      )
                      .join(' / ')}
                  </span>
                </div>
              )}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
