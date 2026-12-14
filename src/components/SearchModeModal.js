import React, { useState } from 'react';

import searchModes from '../js/searchmodes.js';

import '../css/SearchModeModal.scss';
import '../css/InfoModal.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import Wordplay from '../js/wordplay.js';

export default function SearchModeModal(props) {
  const { onSearchModeChange, setShowingModal } = props;
  const [searchModeFilter, setSearchModeFilter] = useState('');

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
      <div className="search-mode-search-bar">
        <FontAwesomeIcon icon={faSearch} />
        <input
          autoFocus={isDesktop}
          onKeyDown={handleKeyDown}
          onChange={(e) => setSearchModeFilter(e.target.value)}
        />
      </div>
      {visibleSearchModes.map((searchModeCategory) => (
        <div key={searchModeCategory.label} className="search-mode-category">
          <div className="search-mode-category-label">
            {searchModeCategory.label}
          </div>
          {searchModeCategory.options.map((option) => (
            <button
              key={option.value}
              className="search-mode"
              onClick={() => {
                selectSearchMode(option);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
