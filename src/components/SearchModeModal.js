import React, { useEffect, useRef, useState } from 'react';

import searchModes from '../js/searchmodes.js';

import '../css/SearchModeModal.scss';
import '../css/InfoModal.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import Wordplay from '../js/wordplay.js';
import getResults from './getResults.js';
import searchTypes from '../js/searchtypes.js';

export default function SearchModeModal(props) {
  const { wordlist, onSearchModeChange, searchMode, setShowingModal } = props;
  const [searchModeFilter, setSearchModeFilter] = useState('');
  const selectedSearchModeRef = useRef(null);

  const isDesktop =
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  const visibleSearchModes = searchModes
    .map((searchModeCategory) => ({
      ...searchModeCategory,
      options: searchModeCategory.options.filter((option) =>
        Wordplay.cleanWord(option.label).includes(
          Wordplay.cleanWord(searchModeFilter),
        ),
      ),
    }))
    .filter((searchModeCategory) => searchModeCategory.options.length > 0);

  const selectSearchMode = (mode) => {
    onSearchModeChange(mode);
    setShowingModal(false);
  };

  useEffect(() => {
    selectedSearchModeRef.current?.scrollIntoView({
      behavior: 'instant',
      block: 'center',
    });
  }, [searchMode]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (
        visibleSearchModes.length > 0 &&
        visibleSearchModes[0].options.length > 0
      ) {
        selectSearchMode(visibleSearchModes[0].options[0]);
      }
    }
  };

  return (
    <div className="search-mode-modal" onClick={(e) => e.stopPropagation()}>
      <div className="search-mode-search-bar-background">
        <div className="search-mode-search-bar">
          <FontAwesomeIcon icon={faSearch} />
          <input
            autoFocus={isDesktop}
            onKeyDown={handleKeyDown}
            onChange={(e) => setSearchModeFilter(e.target.value)}
          />
        </div>
      </div>
      <div className="search-mode-categories">
        {visibleSearchModes.map((searchModeCategory) => (
          <div key={searchModeCategory.label} className="search-mode-category">
            <div className="search-mode-category-label">
              {searchModeCategory.label}
            </div>
            {searchModeCategory.options.map((option) => (
              <button
                key={option.value}
                ref={
                  option.value === searchMode.value
                    ? selectedSearchModeRef
                    : null
                }
                className={`search-mode ${option.value === searchMode.value ? 'selected' : ''}`}
                onClick={() => {
                  selectSearchMode(option);
                }}
              >
                {option.label}
                {option.fields.length === 0 &&
                  wordlist.list.length < 10000 &&
                  option.type !== searchTypes.METRIC &&
                  option.type !== searchTypes.MULTIPAIRS && (
                    <span className="search-mode-results-count">
                      {getResults(wordlist, option, []).length}
                    </span>
                  )}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
