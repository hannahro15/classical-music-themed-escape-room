import { useRef } from 'react'
import { Link, useParams } from 'react-router'
import rooms from '../data/rooms'
import { useGameProgress } from '../progress/useGameProgress'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import SaveWarning from './SaveWarning'
import styles from './ComingSoon.module.css'

function ComingSoon() {
  const { roomId } = useParams()
  const { saveResult } = useGameProgress()
  const room = rooms.find((item) => item.id === roomId)
  const revealRef = useRef(null)
  useRevealOnScroll(revealRef)

  return (
    <main className={styles.comingSoonPage} ref={revealRef}>
      <div className={`${styles.comingSoonContent} reveal`}>
        {room ? (
          <>
            <span className={styles.comingSoonLabel}>Coming soon</span>

            <h1>{room.title} is coming soon!</h1>

            <SaveWarning saveResult={saveResult} />

            <img className={styles.comingSoonImage} src={room.image} alt="" />

            <p className={styles.comingSoonDescription}>{room.description}</p>

            <p className={styles.comingSoonMessage}>
              This room is currently under construction. Check back soon for an
              exciting musical adventure!
            </p>
          </>
        ) : (
          <>
            <span className={styles.comingSoonLabel}>Room not found</span>

            <h1>No such room exists</h1>

            <p className={styles.comingSoonMessage}>
              Sorry, we couldn't find the room you're looking for.
            </p>
          </>
        )}

        <Link to="/rooms" className={styles.backToRooms}>
          ← Back to rooms
        </Link>
      </div>
    </main>
  )
}

export default ComingSoon
