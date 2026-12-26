import { SAVE_RESULT } from '../progress/progressStorage'
import styles from './SaveWarning.module.css'

function SaveWarning({ saveResult }) {
  if (saveResult === SAVE_RESULT.SAVED) {
    return null
  }

  return (
    <p className={styles.warning} role="status">
      {saveResult === SAVE_RESULT.NEWER_SAVE
        ? 'A newer version of the game is available. Refresh the page to get your saved progress.'
        : "Your progress can't be saved in this browser, so it will be lost when you close this tab."}
    </p>
  )
}

export default SaveWarning
