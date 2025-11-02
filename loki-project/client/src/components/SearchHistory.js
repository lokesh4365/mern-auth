import React from 'react';

const SearchHistory = ({ history }) => {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  return (
    <div className="history-sidebar">
      <h2>📝 Your Search History</h2>
      {history && history.length > 0 ? (
        <ul className="history-list">
          {history.map((item, index) => (
            <li key={index} className="history-item">
              <div className="history-term">{item.term}</div>
              <div className="history-time">{formatDate(item.timestamp)}</div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-results">No search history yet</p>
      )}
    </div>
  );
};

export default SearchHistory;
