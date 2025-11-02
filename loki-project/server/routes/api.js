const express = require('express');
const axios = require('axios');
const Search = require('../models/Search');
const { ensureAuthenticated } = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/top-searches
// @desc    Get top 5 most frequent search terms across all users
router.get('/top-searches', ensureAuthenticated, async (req, res) => {
  try {
    const topSearches = await Search.aggregate([
      {
        $group: {
          _id: '$term',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $limit: 5,
      },
      {
        $project: {
          term: '$_id',
          count: 1,
          _id: 0,
        },
      },
    ]);

    res.json(topSearches);
  } catch (error) {
    console.error('Error fetching top searches:', error);
    res.status(500).json({ error: 'Failed to fetch top searches' });
  }
});

// @route   POST /api/search
// @desc    Search images from Unsplash and store search history
router.post('/search', ensureAuthenticated, async (req, res) => {
  try {
    const { term } = req.body;

    if (!term || term.trim() === '') {
      return res.status(400).json({ error: 'Search term is required' });
    }

    const normalizedTerm = term.trim().toLowerCase();

    // Store search in database
    await Search.create({
      userId: req.user._id,
      term: normalizedTerm,
      timestamp: new Date(),
    });

    // Fetch images from Unsplash
    const unsplashResponse = await axios.get('https://api.unsplash.com/search/photos', {
      params: {
        query: normalizedTerm,
        per_page: 30,
        orientation: 'landscape',
      },
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
      },
    });

    const images = unsplashResponse.data.results.map((img) => ({
      id: img.id,
      url: img.urls.regular,
      thumb: img.urls.thumb,
      description: img.description || img.alt_description,
      author: img.user.name,
      authorLink: img.user.links.html,
    }));

    res.json({
      term: normalizedTerm,
      count: images.length,
      images,
    });
  } catch (error) {
    console.error('Error during search:', error);
    if (error.response) {
      res.status(error.response.status).json({ 
        error: 'Failed to fetch images from Unsplash',
        details: error.response.data 
      });
    } else {
      res.status(500).json({ error: 'Failed to perform search' });
    }
  }
});

// @route   GET /api/history
// @desc    Get current user's search history
router.get('/history', ensureAuthenticated, async (req, res) => {
  try {
    const searches = await Search.find({ userId: req.user._id })
      .sort({ timestamp: -1 })
      .limit(50)
      .select('term timestamp -_id');

    res.json(searches);
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Failed to fetch search history' });
  }
});

module.exports = router;
