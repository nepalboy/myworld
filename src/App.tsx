import { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import About from './components/About';
import GallerySection from './components/GallerySection';
import AdUnit from './components/AdUnit';
import SiteSearch from './components/SiteSearch';
import { latestStories } from './data/projects';


const CITIES = [
  { name: 'San Diego', tz: 'America/Los_Angeles', lat: 32.7157, lon: -117.1611 },
  { name: 'Bhaktapur', tz: 'Asia/Kathmandu', lat: 27.6710, lon: 85.4298 },
] as const;

function weatherLabel(code: number): string {
  if (code === 0) return '☀️ Clear';
  if ([1,2].includes(code)) return '🌤️ Partly cloudy';
  if (code === 3) return '☁️ Cloudy';
  if ([45,48].includes(code)) return '🌫️ Fog';
  if ([51,53,55,56,57].includes(code)) return '🌦️ Drizzle';
  if ([61,63,65,66,67,80,81,82].includes(code)) return '🌧️ Rain';
  if ([71,73,75,77,85,86].includes(code)) return '❄️ Snow';
  if ([95,96,99].includes(code)) return '⛈️ Thunderstorm';
  return '🌡️ Weather';
}

function CityClocks() {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState<Record<string, string>>({});
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const out: Record<string, string> = {};
      await Promise.all(CITIES.map(async (c) => {
        try {
          const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,weather_code&temperature_unit=celsius`);
          if (!r.ok) throw new Error('weather');
          const d = await r.json();
          const tempC = d.current.temperature_2m;
          const tempF = tempC * 9 / 5 + 32;
          out[c.name] = `${weatherLabel(d.current.weather_code)} ${Math.round(tempF)}°F / ${Math.round(tempC * 10) / 10}°C`;
        } catch { out[c.name] = '—'; }
      }));
      if (!cancelled) setWeather(out);
    };
    load();
    const t = setInterval(load, 15 * 60 * 1000);
    return () => { cancelled = true; clearInterval(t); };
  }, []);
  return (
    <div className="topbar" aria-label="San Diego and Bhaktapur local time and weather">
      {CITIES.map((c) => (
        <div key={c.name} className={`topbar-city topbar-${c.name === 'San Diego' ? 'left' : 'right'}`}>
          <span className="topbar-line">
            <strong>{c.name}</strong>
            <span className="topbar-time"> · {new Intl.DateTimeFormat('en-US', { timeZone: c.tz, hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true }).format(now)}</span>
            <span className="topbar-date"> · {new Intl.DateTimeFormat('en-US', { timeZone: c.tz, weekday: 'short', month: 'short', day: 'numeric' }).format(now)}</span>
          </span>
          <span className="topbar-line topbar-weather">{weather[c.name] ?? '…'}</span>
        </div>
      ))}
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <CityClocks />
        {/* Navigation Header */}
        <nav className="navbar">
          <div className="nav-content">
            <h1 className="nav-logo">OurWorld</h1>
            <div className="nav-links">
              <Link to="/" className="nav-link mobile-hide">Home</Link>
              <Link to="/about" className="nav-link">About</Link>
            </div>
            <SiteSearch />
            <img src="/avatar.jpg" alt="Profile" className="nav-avatar" />
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>

        {/* AdSense: side rail (wide screens) + bottom banner */}
        <aside className="ad-side" aria-label="Advertisement">
          <AdUnit slot="8892136743" format="vertical" />
        </aside>
        <div className="ad-bottom" aria-label="Advertisement">
          <AdUnit slot="1843512666" format="horizontal" />
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <p>&copy; 2027 Nepaliboy.com — Ravi Dhungel. Stories on Nepal travel, Himalayan trekking, medical device cybersecurity, photography, immigration, and San Diego life.</p>
            <p className="footer-meta">Last updated: January 1, 2027 | San Diego</p>
            <div className="footer-links">
              <a href="https://nepalboy.github.io/Travelnew/#/" target="_blank" rel="noopener noreferrer" className="footer-link">
                Travel Blog
              </a>
              <a href="https://www.medicsec.com/" target="_blank" rel="noopener noreferrer" className="footer-link">
                MedicSec
              </a>
              <a href="https://www.amazon.com/Hope-Foothills-Himalayas-education-immigration/dp/1801287775" target="_blank" rel="noopener noreferrer" className="footer-link">
                The Hope
              </a>
              <a href="https://iloveimmigration.blog/" target="_blank" rel="noopener noreferrer" className="footer-link">
                I Love Immigration
              </a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

// Home Page
function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Nepaliboy.com</h1>
          <p className="hero-sub">From the Foothills of the Himalayas to the Coast of California</p>
        </div>
      </section>


      <section className="stories-section">
        <div className="stories-layout">
          <div className="stories-travel">
            <h3 className="stories-column-title">🎄 Travel</h3>
            <div className="stories-grid-travel">
              {latestStories.filter((s) => s.category === 'travel').map((story) => (
                <a key={story.title} href={story.url} target="_blank" rel="noopener noreferrer" className="story-card">
                  <span className="story-image-wrap">
                    <img src={story.image} alt={story.title} className="story-image" loading="lazy" />
                    {story.hikeInfo && (
                      <span className={`hike-badge hike-badge-${story.hikeInfo.difficulty.toLowerCase()}`}>
                        {story.hikeInfo.difficulty.toUpperCase()}
                      </span>
                    )}
                  </span>
                  {story.badge && <span className="story-badge">{story.badge}</span>}
                  <h3 className="story-title">{story.title}</h3>
                  <p className="story-date">{story.date}</p>
                  {story.hikeInfo && (
                    <p className="hike-strip">
                      <span>⏱ {story.hikeInfo.expectedTime}</span>
                      <span>🅿 {story.hikeInfo.parking}</span>
                      {story.hikeInfo.distance && <span>🥾 {story.hikeInfo.distance}</span>}
                      {story.hikeInfo.elevationGain && <span>⛰ {story.hikeInfo.elevationGain}</span>}
                    </p>
                  )}
                  <p className="story-description">{story.description}</p>
                  <span className="story-link">Read the story →</span>
                </a>
              ))}
            </div>
          </div>
          <div className="stories-others">
            <h3 className="stories-column-title stories-column-title-others">✨ Others</h3>
            <div className="stories-grid-others">
              {latestStories.filter((s) => s.category === 'others').map((story) => (
                <a key={story.title} href={story.url} target="_blank" rel="noopener noreferrer" className="story-card story-card-others">
                  <img src={story.image} alt={story.title} className="story-image" loading="lazy" />
                  {story.badge && <span className="story-badge">{story.badge}</span>}
                  <h3 className="story-title">{story.title}</h3>
                  <p className="story-date">{story.date}</p>
                  <p className="story-description">{story.description}</p>
                  <span className="story-link">Read the story →</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>


    </>
  );
}

// About Page
function AboutPage() {
  return <About />;
}

// Gallery Page
function GalleryPage() {
  return <GallerySection />;
}

export default App;
