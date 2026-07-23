import React, { useEffect, useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {loading && (
        <div className="loader">
          <div className="music-loader">♪</div>
        </div>
      )}

      <header className="navbar">
        <div className="logo">
          Shreya<span>Ghoshal</span>
        </div>

        <nav className={menuOpen ? "active" : ""}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#music" onClick={closeMenu}>Music</a>
          <a href="#events" onClick={closeMenu}>Events</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#booking" onClick={closeMenu}>Booking</a>
        </nav>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-content glass">
          <p className="tag">Premium Singer Portfolio</p>
          <h1>Voice That Touches Millions</h1>
          <p>
            A modern glassmorphism portfolio experience inspired by elegance,
            emotion, melody and live musical performances.
          </p>

          <div className="hero-buttons">
            <a href="#music" className="btn primary">Explore Music</a>
            <a href="#booking" className="btn secondary">Book Event</a>
          </div>
        </div>

        <div className="hero-card glass">
          <div className="circle-img">
            <img
              src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80"
              alt="Singer"
            />
          </div>

          <h3>Live Performance</h3>
          <p>Melody • Concerts • Studio • Events</p>

          <div className="wave">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-title">
          <p>About Artist</p>
          <h2>The Queen of Melody</h2>
        </div>

        <div className="about-grid">
          <div className="about-img glass">
            <img
              src="https://www.allaboutmusic.in/wp-content/uploads/2025/08/Shreya-Ghoshal.webp"
              alt="Artist"
            />
          </div>

          <div className="about-text glass">
            <h3>Shreya Ghoshal</h3>
            <p>
              Shreya Ghoshal is one of India’s most loved playback singers,
              known for her soulful voice, classical touch and versatile singing
              style across different languages and genres.
            </p>

            <div className="stats">
              <div>
                <h4>20+</h4>
                <span>Years</span>
              </div>
              <div>
                <h4>1000+</h4>
                <span>Songs</span>
              </div>
              <div>
                <h4>Live</h4>
                <span>Concerts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="music section" id="music">
        <div className="section-title">
          <p>Discography</p>
          <h2>Featured Music</h2>
        </div>

        <div className="music-grid">
          <div className="music-card glass">
            <h3>Romantic Melodies</h3>
            <p>Soft, emotional and timeless songs loved by millions.</p>
            <button>Listen Now</button>
          </div>

          <div className="music-card glass">
            <h3>Classical Fusion</h3>
            <p>Beautiful combination of classical and cinematic music.</p>
            <button>Explore</button>
          </div>

          <div className="music-card glass">
            <h3>Live Concert Set</h3>
            <p>Powerful live performance experience for audiences.</p>
            <button>Watch Live</button>
          </div>
        </div>
      </section>

      <section className="events section" id="events">
        <div className="section-title">
          <p>Performances</p>
          <h2>Upcoming Events</h2>
        </div>

        <div className="timeline">
          <div className="event glass">
            <span>June 2026</span>
            <h3>Mumbai Musical Night</h3>
            <p>Live concert with orchestra and premium stage production.</p>
          </div>

          <div className="event glass">
            <span>July 2026</span>
            <h3>Dubai Melody Fest</h3>
            <p>International audience event with special romantic hits.</p>
          </div>

          <div className="event glass">
            <span>August 2026</span>
            <h3>Hyderabad Live</h3>
            <p>Grand concert experience for music lovers and families.</p>
          </div>
        </div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-title">
          <p>Visual Moments</p>
          <h2>Gallery</h2>
        </div>

        <div className="gallery-grid">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkq4wg6Qgv_PPQWrVSZv3cG0HRYeIHeXiibA&s"
            alt="Concert"
          />
          <img
            src="https://static.toiimg.com/thumb/imgsize-23456,msid-98266354,width-600,resizemode-4/98266354.jpg"
            alt="Stage"
          />
          <img
            src="https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=80"
            alt="Music Event"
          />
          <img
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"
            alt="Audience"
          />
        </div>
      </section>

      <section className="booking section" id="booking">
        <div className="booking-box glass">
          <h2>Book Shreya Ghoshal for Premium Events</h2>
          <p>
            For concerts, brand events, private shows, music festivals and media
            collaborations.
          </p>
          <a href="https://wa.me/919999999999" className="btn primary">
            Contact on WhatsApp
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Shreya Ghoshal Portfolio. Designed with Glassmorphism UI.</p>
      </footer>

      <a href="https://wa.me/919999999999" className="whatsapp">
        ✆
      </a>
    </>
  );
}

export default App;