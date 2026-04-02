import React, { useState, useRef } from 'react'
import axios from 'axios'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import './CreatePost.css'

const CreatePost = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    axios.post('http://localhost:3000/create-post', formData)
      .then((response) => {
        navigate('/feed');
      })
      .catch((error) => {
        console.log(error);
        alert("Error creating post");
      })
  }

  return (
    <div className="create-post-page">
      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          <img src="/logo.png" alt="PostIMGs" />
          <span>PostIMGs</span>
        </Link>
        <div className="navbar-actions">
          <Link to="/create-post" className={`navbar-link ${location.pathname === '/create-post' ? 'active' : ''}`} id="nav-create">
            📷 Create
          </Link>
          <Link to="/feed" className="navbar-link" id="nav-feed">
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

      {/* Create Post Content */}
      <section className="create-post-section" id="create-post-content">
        <h1>Create Post</h1>
        <hr className="create-divider" />

        <form onSubmit={handleSubmit}>
          <div className="file-upload-wrapper">
            <label className="file-upload-label" htmlFor="file-input">
              {preview ? (
                <div className="image-preview">
                  <img src={preview} alt="Preview" />
                </div>
              ) : (
                <>
                  <span className="file-upload-icon">📷</span>
                  <span className="file-upload-text">Click to upload a photograph</span>
                  <span className="file-upload-hint">PNG, JPG, GIF up to 10MB</span>
                </>
              )}
            </label>
            <input
              type="file"
              id="file-input"
              name="image"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>

          <input type="text" name="caption" placeholder="Write a caption..." required />
          <button type="submit">📷 Share Post</button>
        </form>
      </section>
    </div>
  )
}

export default CreatePost
