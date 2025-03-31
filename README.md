# MongoDB Atlas Search Harmony

A modern web application for searching MongoDB Atlas data with powerful text search capabilities.

## Features

- Real-time search across MongoDB Atlas collections
- Fuzzy matching and field boosting
- Modern UI with Tailwind CSS
- Type-safe with TypeScript
- Built with Next.js 14

## Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account with a cluster
- MongoDB Atlas Search index configured

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your MongoDB connection string:
   ```
   MONGODB_URI=your_mongodb_connection_string_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Development

- `npm run dev` - Start the development server
- `npm run build` - Build the production application
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint

## MongoDB Atlas Setup

1. Create a MongoDB Atlas cluster
2. Configure Atlas Search index on your collections
3. Create a database user with appropriate permissions
4. Get your connection string from MongoDB Atlas

## License

MIT
