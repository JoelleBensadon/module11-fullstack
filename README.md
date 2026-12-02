# Module 11 - Full-Stack Integration

## Project Description

This project is a React and TypeScript application that connects to the DummyJSON REST API. Users can log in, access a protected dashboard, view user data, and log out.

## Features

- Home page
- Login page
- JWT authentication
- Protected dashboard
- REST API integration
- Custom API hook
- Environment variables
- Loading and error handling
- Logout functionality

## Technologies Used

- React
- TypeScript
- Vite
- React Router
- DummyJSON API

## API

https://dummyjson.com

## Demo Login

Username: emilys

Password: emilyspass

## Running the Project

1. Run `npm install`
2. Create a `.env` file containing `VITE_API_URL=https://dummyjson.com`
3. Run `npm run dev`

## Authentication

The application uses JWT authentication. The token is stored in localStorage after a successful login and removed when the user logs out.

## CORS

CORS was tested using Chrome Developer Tools. The API response headers confirmed that requests from the React application's origin were allowed.

## Deployment

The React front end is deployed on Vercel and communicates with the separately hosted DummyJSON API.