import { useRef } from 'react'
import { Link } from 'react-router'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import './HomePage.css'

function HomePage() {
  const revealRef = useRef(null)
  useRevealOnScroll(revealRef)

  return (
    <main className="home-page" ref={revealRef}>
      <h1 tabIndex={-1} className="reveal">
        Classical Music Themed Escape room
      </h1>

      <p className="reveal" style={{ '--reveal-delay': '120ms' }}>
        Tonight is your big concert. You've come to the old conservatory early
        to warm up, but the building has other ideas. One by one, its rooms lock
        you in, and only a real musician can find the way out. Make it through
        all nine rooms to reach the Concert Hall before the curtain goes up. The
        old caretaker can't open the doors either, but he'll help you over the
        speaker when you're stuck.
      </p>

      <Link
        to="/rooms"
        id="enter-btn"
        className="reveal"
        style={{ '--reveal-delay': '240ms' }}
      >
        Enter
      </Link>

      <section
        className="how-to-play reveal"
        style={{ '--reveal-delay': '360ms' }}
        aria-labelledby="how-to-play-title"
      >
        <h2 id="how-to-play-title">How to Play</h2>
        <ol>
          <li>Choose a room to begin your adventure.</li>
          <li>Look for objects that glow to find puzzles.</li>
          <li>Solve the puzzles in order to make progress.</li>
          <li>Escape the room to unlock the next one.</li>
        </ol>
        <p>Your progress is saved in this browser.</p>
      </section>
    </main>
  )
}

export default HomePage
