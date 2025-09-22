# User Management Dashboard

A React.js application for managing users with full CRUD operations, filtering, searching, and pagination.

## Features

- View all users from JSONPlaceholder API
- Add new users
- Edit existing users
- Delete users
- Search users by name or email
- Filter users by multiple fields
- Sort users by name, email, or phone
- Pagination with customizable page sizes
- Responsive design
- Error handling and form validation

## Setup & Installation

1. Clone or create the project directory
2. Install dependencies: `npm install`
3. Start the development server: `npm start`
4. Open http://localhost:3000 in your browser

## Project Structure

- `/src/components/` - React components
- `/src/services/` - API service layer
- `/src/App.js` - Main application component
- `/src/App.css` - Global styles

## Technologies Used

- React.js
- Axios for API calls
- JSONPlaceholder API
- CSS3 with responsive design

## API Endpoints

Uses JSONPlaceholder API:
- GET /users - Fetch all users
- POST /users - Create new user
- PUT /users/:id - Update user
- DELETE /users/:id - Delete user

Note: JSONPlaceholder simulates API responses but doesn't persist changes.