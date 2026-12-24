import { useRef, useState } from 'react'
import practiceRoomImage from '../../assets/images/rooms/practice-room.webp'
import PuzzleModal from '../../components/PuzzleModal'
import Hotspot from '../../components/Hotspot'
import RoomHeader from '../../components/RoomHeader'
import AskCaretaker from '../../components/AskCaretaker'
import rooms from '../../data/rooms'
import { useGameProgress } from '../../progress/useGameProgress'
import PianoScalesPuzzle from './puzzles/PianoScalesPuzzle'
import KeySignaturePuzzle from './puzzles/KeySignaturePuzzle'
import ViolinStringsPuzzle from './puzzles/ViolinStringsPuzzle'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import styles from './PracticeRoom.module.css'

const practiceRoomData = rooms.find((room) => room.id === 'practice-room')

function PracticeRoom() {
  const [activeModal, setActiveModal] = useState(null)
  const { isSolved, solve } = useGameProgress()
  const revealRef = useRef(null)
  useRevealOnScroll(revealRef)

  const renderModalContent = () => {
    switch (activeModal) {
      case 'piano':
        return <PianoScalesPuzzle />
      case 'sheet-music':
        return <KeySignaturePuzzle onSolved={() => solve('key-signature')} />
      case 'violin':
        return <ViolinStringsPuzzle />
      default:
        return null
    }
  }

  const modalTitles = {
    piano: 'Piano',
    'sheet-music': 'Sheet Music',
    violin: 'Violin',
  }

  const roomAltText =
    'A music practice room with a piano, open sheet music, a cushioned piano stool, ' +
    'a violin on a stand, an armchair, a tall plant in the corner, ' +
    'acoustic panels on the walls and sheet music scattered on the floor around a set of headphones.'

  return (
    <main className={styles.practiceRoom} ref={revealRef}>
      <RoomHeader title={practiceRoomData.title}>
        <AskCaretaker
          hintSteps={practiceRoomData.hintSteps}
          isSolved={isSolved}
        />
      </RoomHeader>
      <div className={`${styles.roomContainer} reveal`}>
        <img src={practiceRoomImage} alt={roomAltText} draggable={false} />

        <Hotspot
          label="Piano"
          anchor="top"
          top={50.5}
          left={56}
          width={30}
          height={3.5}
          shape="rounded-rectangle"
          onClick={() => setActiveModal('piano')}
        />

        <Hotspot
          label="Sheet Music"
          anchor="bottom"
          top={50}
          left={59.75}
          width={13.5}
          height={12}
          onClick={() => setActiveModal('sheet-music')}
        />

        <Hotspot
          label="Violin"
          top={67}
          left={85}
          width={10}
          height={30}
          shape="rounded-rectangle"
          onClick={() => setActiveModal('violin')}
        />
      </div>

      <PuzzleModal
        label={modalTitles[activeModal]}
        open={Boolean(activeModal)}
        onClose={() => setActiveModal(null)}
      >
        {renderModalContent()}
      </PuzzleModal>
    </main>
  )
}

export default PracticeRoom
