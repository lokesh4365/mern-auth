import React, { useState, useEffect } from 'react';
import { authAPI, searchAPI } from '../services/api';
import TopSearches from './TopSearches';
import SearchBar from './SearchBar';
import ImageGrid from './ImageGrid';
import SearchHistory from './SearchHistory';

const Dashboard = ({ onLogout }) => {
  const [user, setUser] = useState(null);
  const [topSearches, setTopSearches] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserData();
    fetchTopSearches();
    fetchSearchHistory();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await authAPI.getCurrentUser();
      setUser(response.data.user);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const fetchTopSearches = async () => {
    try {
      const response = await searchAPI.getTopSearches();
      setTopSearches(response.data);
    } catch (error) {
      console.error('Error fetching top searches:', error);
    }
  };

  const fetchSearchHistory = async () => {
    try {
      const response = await searchAPI.getHistory();
      setSearchHistory(response.data);
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  const handleSearch = async (term) => {
    if (!term.trim()) {
      setError('Please enter a search term');
      return;
    }

    setLoading(true);
    setError('');
    setSelectedImages([]);

    try {
      const response = await searchAPI.search(term);
      setSearchResults(response.data);
      fetchTopSearches(); // Refresh top searches
      fetchSearchHistory(); // Refresh history
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to search images');
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      onLogout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const toggleImageSelection = (imageId) => {
    setSelectedImages((prev) =>
      prev.includes(imageId)
        ? prev.filter((id) => id !== imageId)
        : [...prev, imageId]
    );
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-brand">🔍 Image Search</div>
        {user && (
          <div className="navbar-user">
            <div className="user-info">
              {user.avatar && (
                <img src={user.avatar} alt={user.name} className="user-avatar" />
              )}
              <span className="user-name">{user.name}</span>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}
      </nav>

      <TopSearches searches={topSearches} />

      <div className="main-content">
        <div className="search-section">
          <SearchBar onSearch={handleSearch} loading={loading} />

          {error && <div className="error">{error}</div>}

          {searchResults && (
            <>
              <div className="search-results-header">
                <div className="results-info">
                  You searched for <strong>"{searchResults.term}"</strong> --{' '}
                  {searchResults.count} results
                </div>
                {searchResults.count > 0 && (
                  <div className="selected-counter">
                    Selected: {selectedImages.length} images
                  </div>
                )}
              </div>

              <ImageGrid
                images={searchResults.images}
                selectedImages={selectedImages}
                onToggleSelection={toggleImageSelection}
              />
            </>
          )}

          {loading && <div className="loading">Searching...</div>}
        </div>

        <SearchHistory history={searchHistory} />
      </div>
    </div>
  );
};

export default Dashboard;
