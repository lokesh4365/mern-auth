# Image Search App - MERN Stack with OAuth

A full-stack image search application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring OAuth authentication and Unsplash API integration.

## 🚀 Features

- **OAuth Authentication**: Login with Google, Facebook, or GitHub using Passport.js
- **Image Search**: Search images from Unsplash API
- **Multi-Select Grid**: Select multiple images with checkboxes in a 4-column responsive grid
- **Top Searches Banner**: View the top 5 most searched terms across all users
- **Search History**: Personal search history with timestamps for each user
- **Protected Routes**: Only authenticated users can access search functionality

## 📁 Project Structure

```
loki-project/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js           # OAuth login page
│   │   │   ├── Dashboard.js       # Main dashboard component
│   │   │   ├── TopSearches.js     # Top searches banner
│   │   │   ├── SearchBar.js       # Search input component
│   │   │   ├── ImageGrid.js       # 4-column image grid with multi-select
│   │   │   └── SearchHistory.js   # User's search history sidebar
│   │   ├── services/
│   │   │   └── api.js             # API service layer
│   │   ├── App.js                 # Main app with routing
│   │   ├── index.js               # React entry point
│   │   └── index.css              # Global styles
│   ├── package.json
│   └── .env.example
│
└── server/                 # Express backend
    ├── config/
    │   ├── database.js            # MongoDB connection
    │   └── passport.js            # Passport OAuth strategies
    ├── models/
    │   ├── User.js                # User schema
    │   └── Search.js              # Search history schema
    ├── routes/
    │   ├── auth.js                # OAuth routes
    │   └── api.js                 # API endpoints
    ├── middleware/
    │   └── auth.js                # Authentication middleware
    ├── server.js                  # Express server setup
    ├── package.json
    └── .env.example
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Unsplash API access key
- OAuth credentials for Google, Facebook, and GitHub

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd loki-project
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/image-search-app

# Server Configuration
PORT=5000
NODE_ENV=development
SESSION_SECRET=your-secret-key-here-change-this-in-production

# Frontend URL
CLIENT_URL=http://localhost:3000

# Unsplash API
UNSPLASH_ACCESS_KEY=your-unsplash-access-key

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/auth/google/callback

# Facebook OAuth
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret
FACEBOOK_CALLBACK_URL=http://localhost:5000/auth/facebook/callback

# GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GITHUB_CALLBACK_URL=http://localhost:5000/auth/github/callback
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

Create a `.env` file in the `client` directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

### 4. Obtain API Keys and OAuth Credentials

#### Unsplash API
1. Visit [https://unsplash.com/developers](https://unsplash.com/developers)
2. Create a new application
3. Copy your Access Key

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:5000/auth/google/callback`

#### Facebook OAuth
1. Visit [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login product
4. Add redirect URI: `http://localhost:5000/auth/facebook/callback`

#### GitHub OAuth
1. Go to [GitHub Settings > Developer settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:5000/auth/github/callback`

### 5. Start MongoDB

Make sure MongoDB is running locally:

```bash
# On Windows
net start MongoDB

# On macOS/Linux
sudo systemctl start mongod
```

Or use MongoDB Atlas (cloud) by updating `MONGODB_URI` in `.env`.

### 6. Run the Application

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

The application will open at `http://localhost:3000`

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/auth/google` | Initiate Google OAuth |
| GET | `/auth/google/callback` | Google OAuth callback |
| GET | `/auth/facebook` | Initiate Facebook OAuth |
| GET | `/auth/facebook/callback` | Facebook OAuth callback |
| GET | `/auth/github` | Initiate GitHub OAuth |
| GET | `/auth/github/callback` | GitHub OAuth callback |
| GET | `/auth/logout` | Logout current user |
| GET | `/auth/current` | Get current user info |

### API Routes (Protected)

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/api/top-searches` | Get top 5 searches | - | `[{ term, count }]` |
| POST | `/api/search` | Search images | `{ term }` | `{ term, count, images }` |
| GET | `/api/history` | Get user's search history | - | `[{ term, timestamp }]` |

### Example API Calls

#### Search for Images
```bash
curl -X POST http://localhost:5000/api/search \
  -H "Content-Type: application/json" \
  -d '{"term":"nature"}' \
  --cookie "connect.sid=your-session-cookie"
```

#### Get Top Searches
```bash
curl http://localhost:5000/api/top-searches \
  --cookie "connect.sid=your-session-cookie"
```

#### Get Search History
```bash
curl http://localhost:5000/api/history \
  --cookie "connect.sid=your-session-cookie"
```

## 🧪 Testing with Postman

Import these endpoints into Postman:

1. **Setup**: 
   - Create a new collection
   - Enable cookies in Postman settings

2. **Authentication**:
   - You cannot test OAuth directly in Postman
   - Login through the browser first
   - Copy the session cookie from browser dev tools
   - Add cookie to Postman requests

3. **Test Endpoints**:
   ```
   GET  http://localhost:5000/api/top-searches
   POST http://localhost:5000/api/search
        Body: { "term": "mountains" }
   GET  http://localhost:5000/api/history
   ```

## 📸 Screenshots

### 1. OAuth Login Page
- Displays three OAuth buttons (Google, Facebook, GitHub)
- Clean and modern UI with gradient background

### 2. Top Searches Banner
- Shows top 5 most searched terms across all users
- Displays search count for each term

### 3. Search Results with Multi-Select
- 4-column responsive grid layout
- Checkbox overlay on each image
- "Selected: X images" counter above the grid
- "You searched for X -- N results" message

### 4. Search History Sidebar
- Lists user's past searches
- Shows relative timestamps (e.g., "2 hours ago")
- Scrollable list

## 🔐 Security Notes

- All API routes are protected with authentication middleware
- Sessions are stored securely with httpOnly cookies
- OAuth credentials should never be committed to version control
- Use environment variables for all sensitive data
- In production, set `NODE_ENV=production` and use HTTPS

## 🚀 Deployment

### Backend (Heroku/Railway)
1. Set environment variables in hosting platform
2. Update `CLIENT_URL` to your frontend URL
3. Update OAuth callback URLs to production URLs
4. Set `NODE_ENV=production`

### Frontend (Vercel/Netlify)
1. Build the React app: `npm run build`
2. Deploy the `build` folder
3. Set `REACT_APP_API_URL` to your backend URL

### Database (MongoDB Atlas)
1. Create a free cluster on MongoDB Atlas
2. Whitelist your application's IP addresses
3. Update `MONGODB_URI` with Atlas connection string

## 🐛 Troubleshooting

**Issue**: OAuth redirect not working
- **Solution**: Ensure callback URLs match exactly in OAuth app settings and `.env` file

**Issue**: Images not loading
- **Solution**: Check Unsplash API key and rate limits (50 requests/hour for free tier)

**Issue**: Session not persisting
- **Solution**: Ensure cookies are enabled and `withCredentials: true` is set in Axios

**Issue**: MongoDB connection error
- **Solution**: Verify MongoDB is running and connection string is correct

## 📝 Additional Notes

- The app uses Unsplash API which has rate limits (50 requests/hour for free tier)
- Search terms are stored in lowercase for consistency
- Image grid is responsive (4 columns → 3 → 2 → 1 on smaller screens)
- Sessions expire after 24 hours

## 👨‍💻 Development

To add new features:

1. **Backend**: Add routes in `server/routes/` and models in `server/models/`
2. **Frontend**: Add components in `client/src/components/`
3. **API calls**: Update `client/src/services/api.js`

## 📄 License

MIT License - Feel free to use this project for learning purposes.

## 🙋‍♂️ Support

For questions or issues, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ for UD Studios Internship**

**Submission Date**: [Your Date]
**Developer**: [Your Name]
