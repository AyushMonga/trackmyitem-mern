# TrackMyItem - Lost and Found Web Application

A responsive MERN-based lost and found web application designed for campus use, offering users a secure portal to report, browse, and claim items through role-based authentication.

## Features

- **User Authentication**: Secure login and registration with JWT tokens
- **Role-based Access**: User and admin roles with different permissions
- **Item Reporting**: Report lost or found items with detailed information
- **Geolocation Integration**: Google Maps integration for precise location tracking
- **Media Upload**: Cloudinary integration for efficient image storage and retrieval
- **Item Browsing**: Search and filter items by category, status, and location
- **Claim System**: Secure item claiming process
- **Responsive Design**: Mobile-friendly interface using Bootstrap

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Cloudinary for media storage
- Google Maps API for geolocation

### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- Bootstrap for responsive design
- Google Maps React library

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd TrackMyItem/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration:
   ```
   MONGODB_URI=mongodb://localhost:27017/trackmyitem
   JWT_SECRET=your_jwt_secret_here
   PORT=5000
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   ```

5. Start the backend server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd TrackMyItem/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration:
   ```
   REACT_APP_API_URL=http://localhost:5000
   REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   ```

5. Start the frontend development server:
   ```bash
   npm start
   ```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Register a new account or login with existing credentials
3. Report lost or found items with detailed information and location
4. Browse items using search and filter options
5. Claim items that belong to you

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user information

### Items
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get item by ID
- `POST /api/items` - Create a new item (authenticated)
- `PATCH /api/items/:id` - Update item (owner only)
- `PATCH /api/items/:id/claim` - Claim an item (authenticated)
- `DELETE /api/items/:id` - Delete item (owner only)
- `GET /api/items/near` - Get items near a location

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
