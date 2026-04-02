import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import './Feed.css'

const Feed = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [posts, setPosts] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/posts')
      .then((response) => {
        setPosts(response.data.posts);
      })
      .catch((error) => {
        console.log(error);
      })
  }, [])

  return (
    <div className="feed-page">
      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          <img src="/logo.png" alt="PostIMGs" />
          <span>PostIMGs</span>
        </Link>
        <div className="navbar-actions">
          <Link to="/create-post" className="navbar-link" id="nav-create">
            📷 Create
          </Link>
          <Link to="/feed" className={`navbar-link ${location.pathname === '/feed' ? 'active' : ''}`} id="nav-feed">
            📜 Feed
          </Link>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme" id="theme-toggle-btn" style={{ position: 'static' }}>
            <div className="theme-toggle-track">
              <div className="theme-toggle-knob">
                {theme === 'dark' ? '🌙' : '☀️'}
              </div>
            </div>
          </button>
        </div>
      </nav>

      {/* Feed Content */}
      <section className="feed-section" id="feed-content">
        <h1>Feed</h1>
        <hr className="feed-divider" />

        {posts.length > 0 ? (
          posts.map(post => (
            <div key={post._id} className="post-card">
              <img src={post.image} alt={post.caption || 'Post image'} />
              <h3>{post.caption}</h3>
            </div>
          ))
        ) : (
          <div className="feed-empty">
            <span className="feed-empty-icon">📭</span>
            <p>No posts yet. Be the first to share!</p>
            <Link to="/create-post" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '14px' }}>
              Create a Post
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}

export default Feed
