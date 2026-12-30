import { Link } from 'react-router'
import { useGameProgress } from '../progress/useGameProgress'
import SaveWarning from './SaveWarning'
import styles from './RoomHeader.module.css'

function RoomHeader({ title, children }) {
  const { saveResult } = useGameProgress()

  return (
    <>
      <header className={styles.roomHeader}>
        <Link to="/rooms" className={styles.backLink}>
          ← Back to rooms
        </Link>

        <h1 tabIndex={-1} className={styles.roomTitle}>
          {title}
        </h1>

        {children ? <div className={styles.roomActions}>{children}</div> : null}
      </header>
      <SaveWarning saveResult={saveResult} />
    </>
  )
}

export default RoomHeader
