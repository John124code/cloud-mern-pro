# MERN Stack Blog Application

A full-stack blog application built with MongoDB, Express.js, React.js, and Node.js. This application features user authentication, post creation, and a responsive design.

## Features

- **User Authentication**: Register and login with JWT tokens
- **Post Management**: Create, read, and delete blog posts
- **Like System**: Users can like posts
- **Comments**: Users can comment on posts
- **Responsive Design**: Works on desktop and mobile devices
- **Secure**: Password hashing with bcrypt, protected routes

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd mern-stack
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the `server` directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/mernapp
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
   CORS_ORIGIN=http://localhost:3000
   ```

   For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mernapp?retryWrites=true&w=majority
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   The server will run on http://localhost:5000

2. **Start the frontend development server**
   ```bash
   cd client
   npm run dev
   ```
   The client will run on http://localhost:3000

3. **Open your browser and navigate to http://localhost:3000**

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post (protected)
- `GET /api/posts/:id` - Get a single post
- `PUT /api/posts/:id` - Update a post (protected)
- `DELETE /api/posts/:id` - Delete a post (protected)
- `POST /api/posts/:id/like` - Like/unlike a post (protected)
- `POST /api/posts/:id/comment` - Add a comment to a post (protected)

## Project Structure

```
mern-stack/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React context for state management
│   │   ├── pages/          # Page components
│   │   ├── App.jsx         # Main App component
│   │   ├── App.css         # Global styles
│   │   └── main.jsx        # Entry point
│   └── package.json
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── middleware/     # Custom middleware
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   └── server.js       # Entry point
│   ├── .env                # Environment variables
│   └── package.json
└── README.md
```

## Deployment to Azure

### Prepare for Deployment

1. **Build the React frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Copy build files to server**
   ```bash
   # Copy the build folder to server/public
   cp -r dist ../server/public
   ```

3. **Update server to serve static files**
   Add this to your `server.js`:
   ```javascript
   // Serve static files from React build
   app.use(express.static(path.join(__dirname, 'public')));

   // Catch all handler for React Router
   app.get('*', (req, res) => {
     res.sendFile(path.join(__dirname, 'public', 'index.html'));
   });
   ```

### Azure Deployment Steps

1. **Create an Azure Web App**
   - Go to Azure Portal
   - Create a new Web App
   - Choose Node.js runtime

2. **Set up MongoDB Atlas**
   - Create a MongoDB Atlas cluster
   - Get your connection string
   - Whitelist Azure's IP addresses

3. **Configure environment variables in Azure**
   - Go to Configuration → Application settings
   - Add all your environment variables from `.env`

4. **Deploy using Git**
   - Set up local Git deployment in Azure
   - Push your code to Azure repository

5. **Test your deployed application**

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
