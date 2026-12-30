import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import './RoomsPage.css'
import rooms from '../data/rooms.js'
import { SAVE_RESULT } from '../progress/progressStorage'
import { useGameProgress } from '../progress/useGameProgress'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import SaveWarning from '../components/SaveWarning'

function RoomsPage() {
  const { saveResult, isRoomUnlocked, isSolved, reset } = useGameProgress()
  const isNewerSave = saveResult === SAVE_RESULT.NEWER_SAVE
  const revealRef = useRef(null)
  useRevealOnScroll(revealRef)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const cancelButtonRef = useRef(null)
  const resetButtonRef = useRef(null)
  const confirmationRef = useRef(null)
  const isResettingRef = useRef(false)

  const closeConfirmation = useCallback(() => {
    confirmationRef.current?.close()
    setShowConfirmation(false)
    resetButtonRef.current?.focus()
  }, [])

  const confirmReset = async () => {
    if (isResettingRef.current) {
      return
    }

    isResettingRef.current = true
    try {
      // Only delete a newer save if the popup has already warned about it.
      const result = await reset({ deleteNewerSave: isNewerSave })

      if (result === SAVE_RESULT.NEWER_SAVE) {
        // The popup now shows the warning, so let the player choose again.
        cancelButtonRef.current?.focus()
        return
      }

      closeConfirmation()
    } finally {
      isResettingRef.current = false
    }
  }

  useEffect(() => {
    if (!showConfirmation) {
      return
    }

    const dialog = confirmationRef.current
    dialog.showModal()
    cancelButtonRef.current?.focus()
    return () => dialog.close()
  }, [showConfirmation])

  const upNextRoom = rooms.find(
    (room) => isRoomUnlocked(room.id) && !(room.exit && isSolved(room.exit)),
  )

  return (
    <main className="rooms-grid-container" ref={revealRef}>
      <header className="rooms-page-header">
        <button
          type="button"
          className="reset-progress-button"
          ref={resetButtonRef}
          aria-haspopup="dialog"
          aria-expanded={showConfirmation}
          aria-controls={showConfirmation ? 'reset-confirmation' : undefined}
          onClick={() => setShowConfirmation(true)}
        >
          Reset progress
        </button>
        {showConfirmation ? (
          <dialog
            id="reset-confirmation"
            className="reset-confirmation"
            ref={confirmationRef}
            aria-labelledby="reset-confirmation-title"
            aria-describedby="reset-confirmation-description"
            onCancel={(event) => {
              event.preventDefault()
              closeConfirmation()
            }}
          >
            <p id="reset-confirmation-title">Are you sure?</p>
            <p id="reset-confirmation-description" aria-live="polite">
              {isNewerSave
                ? 'Your saved progress is from a newer version of the game. Refresh first: that may bring it back. Resetting will delete it for good.'
                : 'This will clear all your progress.'}
            </p>
            <div className="reset-confirmation-actions">
              <button type="button" onClick={confirmReset}>
                Reset
              </button>
              <button
                type="button"
                ref={cancelButtonRef}
                onClick={closeConfirmation}
              >
                Cancel
              </button>
            </div>
          </dialog>
        ) : null}
      </header>
      <h1 tabIndex={-1} className="reveal">
        Select a Room
      </h1>
      <SaveWarning saveResult={saveResult} />
      <div className="rooms-grid">
        {rooms.map((room, index) => {
          const unlocked = isRoomUnlocked(room.id)
          const isUpNext = room.id === upNextRoom?.id
          const escaped = room.exit ? isSolved(room.exit) : false
          const cardContent = (
            <>
              <div className="room-card-image">
                {isUpNext && <span className="up-next-badge">Up next</span>}
                <img
                  src={room.cardImage}
                  alt=""
                  loading={index < 3 ? 'eager' : 'lazy'}
                  width="600"
                  height="600"
                />
              </div>
              <p className="room-card-level">Level {index + 1}</p>
              <h2>{room.title}</h2>
              <p id={`${room.id}-description`}>{room.description}</p>
              {!unlocked ? (
                <span className="room-card-status">
                  <span aria-hidden="true">🔒</span> Locked
                </span>
              ) : escaped ? (
                <span className="room-card-status">
                  <span aria-hidden="true">✓</span> Escaped
                </span>
              ) : (
                <span className="room-card-status">Enter →</span>
              )}
            </>
          )

          const revealStyle = {
            '--reveal-delay': `${(index % 3) * 100}ms`,
          }

          return unlocked ? (
            <Link
              to={`/rooms/${room.id}`}
              className={`room-card reveal${isUpNext ? ' room-card-up-next' : ''}`}
              style={revealStyle}
              key={room.id}
              aria-label={
                isUpNext
                  ? `Enter ${room.title}, Up next`
                  : escaped
                    ? `${room.title}, Escaped`
                    : `Enter ${room.title}`
              }
              aria-describedby={`${room.id}-description`}
            >
              {cardContent}
            </Link>
          ) : (
            <div
              className="room-card room-card-locked reveal"
              style={revealStyle}
              key={room.id}
              role="group"
              aria-label={`${room.title}, Locked`}
            >
              {cardContent}
            </div>
          )
        })}
      </div>
    </main>
  )
}

export default RoomsPage
