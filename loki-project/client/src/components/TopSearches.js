import React from 'react';

const TopSearches = ({ searches }) => {
  if (!searches || searches.length === 0) {
    return null;
  }

  return (
    <div className="top-searches-banner">
      <h2>🔥 Top Searches</h2>
      <div className="top-searches-list">
        {searches.map((search, index) => (
          <div key={index} className="top-search-item">
            <span>{search.term}</span>
            <span className="search-count">{search.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopSearches;
