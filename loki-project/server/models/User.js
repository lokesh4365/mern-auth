const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    oauthId: {
      type: String,
      required: true,
    },
    provider: {
      type: String,
      required: true,
      enum: ['google', 'facebook', 'github'],
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    avatar: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Create compound index for oauthId and provider
userSchema.index({ oauthId: 1, provider: 1 }, { unique: true });

module.exports = mongoose.model('User', userSchema);
