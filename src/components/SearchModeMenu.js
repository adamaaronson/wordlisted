import React, { useMemo, useState } from 'react';
import '../css/SearchModeMenu.scss';
import SearchModeModal from './SearchModeModal.js';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import searchModes from '../js/searchmodes.js';
import searchTypes from '../js/searchtypes.js';
import getResults from './getResults.js';

export default function SearchModeMenu(props) {
  const { wordlist, onSearchModeChange, searchMode } = props;
  const [showingModal, setShowingModal] = useState(false);

  const searchModeCounts = useMemo(() => {
    const counts = {};

    if (wordlist.list.length >= 10000) return counts;

    searchModes.forEach((searchModeCategory) => {
      searchModeCategory.options.forEach((option) => {
        if (
          option.fields.length === 0 &&
          option.type !== searchTypes.VALUE &&
          option.type !== searchTypes.MULTIPAIRS
        ) {
          counts[option.value] = getResults(wordlist, option, []).length;
        }
      });
    });

    return counts;
  }, [wordlist]);

  return (
    <div className="search-mode-wrapper">
      <button
        className="search-mode-button"
        onClick={() => {
          setShowingModal(true);
        }}
      >
        <div className="search-mode-header">
          <div className="search-mode-name">{searchMode.label}</div>
          <div className="search-mode-list-icon">
            <FontAwesomeIcon icon={faBars}></FontAwesomeIcon>
          </div>
        </div>

        <div
          className="search-mode-description"
          dangerouslySetInnerHTML={{ __html: searchMode.desc }}
        ></div>
      </button>

      <div
        className={`modal-wrapper test-wrapper modal-closer ${
          showingModal ? '' : ' hidden'
        }`}
        onClick={() => setShowingModal(false)}
      >
        {showingModal && (
          <SearchModeModal
            searchModeCounts={searchModeCounts}
            onSearchModeChange={onSearchModeChange}
            searchMode={searchMode}
            setShowingModal={setShowingModal}
          />
        )}
      </div>
    </div>
  );
}
