import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import './Home.css'

const Home = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="home-page">
      {/* Theme Toggle */}
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme" id="theme-toggle-btn">
        <div className="theme-toggle-track">
          <div className="theme-toggle-knob">
            {theme === 'dark' ? '🌙' : '☀️'}
          </div>
        </div>
      </button>

      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-bg">
          <img src="/hero-bg.png" alt="" aria-hidden="true" />
        </div>

        <div className="hero-content">
          <img src="/logo.png" alt="PostIMGs Logo" className="hero-logo" />
          <h1 className="hero-title">PostIMGs</h1>
          <p className="hero-tagline">Est. 2026 — Image Sharing</p>
          <hr className="hero-divider" />
          <p className="hero-description">
          A platform that allows users to upload images as posts and view them in a live feed, creating a basic image-sharing experience.
          </p>

          <div className="hero-buttons">
            <Link to="/create-post" className="btn btn-primary" id="btn-create-post">
              <span className="btn-icon">📷</span>
              Create Post
            </Link>
            <Link to="/feed" className="btn btn-secondary" id="btn-feed">
              <span className="btn-icon">📜</span>
              Browse Feed
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
