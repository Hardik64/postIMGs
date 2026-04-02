# postIMGs

A full-stack MERN application for uploading and sharing images with captions. Images are stored via ImageKit and post data is managed in MongoDB.

---

## Tech Stack

**Frontend**
- React (Vite)
- React Router DOM
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)
- ImageKit (image storage)

---

## Features

- Upload images with captions
- Images stored on ImageKit CDN
- Image URLs saved to MongoDB
- Feed page displaying all posts
- Mobile-responsive UI

---

## Project Structure

```
postIMGs/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Feed.jsx        # Displays all posts
│   │   │   └── CreatePost.jsx  # Upload image + caption form
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── server/                 # Node.js + Express backend
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- ImageKit account

### 1. Clone the repository

```bash
git clone https://github.com/Hardik64/postIMGs.git
cd postIMGs
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Start the server:

```bash
npm start
```

### 3. Setup the frontend

```bash
cd client
npm install
```

Create a `.env` file in the `client/` directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Fetch all posts |
| POST | `/api/posts` | Upload a new post |

---

## How It Works

1. User selects an image and writes a caption on the **Create Post** page
2. The image is uploaded to **ImageKit** via the backend
3. The returned image URL along with the caption is saved to **MongoDB**
4. The **Feed** page fetches all posts from MongoDB and displays them

---

## Screenshots

> Feed page displaying posts with images and captions.

---

## License

MIT
