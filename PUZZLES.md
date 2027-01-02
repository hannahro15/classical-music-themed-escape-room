# Puzzle Guide

> [!WARNING]
> **Spoilers ahead!** If you want to play the Classical Music Themed Escape Room without knowing the puzzle order or how clues connect, stop reading here and come back after you have tried the rooms.
>
> This guide explains the puzzle sequence and progression for the first three rooms to help players and contributors understand how everything fits together. It intentionally avoids giving away passwords, puzzle answers, or exact door codes — follow the linked GitHub issues for exact specifications and solutions.

## How the Escape Room Works

Every room follows the same core escape-room flow:

1. **Find clues** by exploring the room and selecting glowing objects (hotspots) to inspect them.
2. **Solve puzzles and padlocks** using those clues and your classical music knowledge.
3. **Collect items** in the **Found items** bar as you unlock them (planned gameplay feature — not yet implemented in the app).
4. **Collect four jigsaw pieces** hidden behind the room's puzzles and discoveries.
5. **Complete the jigsaw** on the puzzle board to reveal the code for the room's exit door.
6. **Enter the door code** to escape and unlock the next room.

Some rooms are still in development. Each table below distinguishes between puzzles that are **partially implemented** in the repository and those that are **planned / not yet built**. For the overall development plan, see [ROADMAP.md](ROADMAP.md) and [issue #488](https://github.com/hannahro15/classical-music-themed-escape-room/issues/488).

## The Practice Room

The Practice Room is the first room in the game and is part of MVP1. Several initial puzzle components exist in `src/rooms/practice-room/`, while the padlocks, item rewards, armchair, puzzle board, and exit door are still being built.

| Step | Puzzle                                                                                                                                                                                                                         | Leads to                                                                                                            | Status                |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | --------------------- |
| 1    | Piano notes, then padlock left of piano ([issue #272](https://github.com/hannahro15/classical-music-themed-escape-room/issues/272), [issue #476](https://github.com/hannahro15/classical-music-themed-escape-room/issues/476)) | Missing half of the sheet music                                                                                     | Partially implemented |
| 2    | Sheet music, then padlock at the top ([issue #272](https://github.com/hannahro15/classical-music-themed-escape-room/issues/272), [issue #275](https://github.com/hannahro15/classical-music-themed-escape-room/issues/275))    | Piano bench with violin card inside                                                                                 | Partially implemented |
| 3    | Violin, then padlock on right ([issue #272](https://github.com/hannahro15/classical-music-themed-escape-room/issues/272), [issue #71](https://github.com/hannahro15/classical-music-themed-escape-room/issues/71))             | Note about the armchair ([issue #477](https://github.com/hannahro15/classical-music-themed-escape-room/issues/477)) | Partially implemented |
| 4    | Armchair ([issue #281](https://github.com/hannahro15/classical-music-themed-escape-room/issues/281))                                                                                                                           | Last jigsaw piece                                                                                                   | Planned / not built   |
| 5    | Puzzle board ([issue #280](https://github.com/hannahro15/classical-music-themed-escape-room/issues/280))                                                                                                                       | Door code                                                                                                           | Planned / not built   |
| 6    | Exit door ([issue #276](https://github.com/hannahro15/classical-music-themed-escape-room/issues/276))                                                                                                                          | Music Library                                                                                                       | Planned / not built   |

### Step-by-step overview

1. **Piano notes, then padlock left of piano** ([issue #272](https://github.com/hannahro15/classical-music-themed-escape-room/issues/272), [issue #476](https://github.com/hannahro15/classical-music-themed-escape-room/issues/476)): Inspect the piano to view the scale clue with missing notes, then use that clue on the padlock to the left of the piano. Solving it gives you the missing half of the sheet music. _Repo status:_ `PianoScalesPuzzle.jsx` shows the note clue from the Piano hotspot; the padlock and reward flow are not yet built.
2. **Sheet music, then padlock at the top** ([issue #272](https://github.com/hannahro15/classical-music-themed-escape-room/issues/272), [issue #275](https://github.com/hannahro15/classical-music-themed-escape-room/issues/275)): Examine the sheet music clue and enter the corresponding digits into the padlock at the top. Solving it opens the piano bench containing the violin card. _Repo status:_ `KeySignaturePuzzle.jsx` implements the key signature clue and 4-digit padlock from the Sheet Music hotspot and records progress for `key-signature`; the piano bench reward is not yet built.
3. **Violin, then padlock on right** ([issue #272](https://github.com/hannahro15/classical-music-themed-escape-room/issues/272), [issue #71](https://github.com/hannahro15/classical-music-themed-escape-room/issues/71)): Inspect the violin on its stand on the right side of the room and use what you find to solve the padlock on the right. Solving it reveals a note pointing you to the armchair ([issue #477](https://github.com/hannahro15/classical-music-themed-escape-room/issues/477)). _Repo status:_ `ViolinStringsPuzzle.jsx` renders the violin illustration from the Violin hotspot; the padlock and armchair note are not yet built.
4. **Armchair** ([issue #281](https://github.com/hannahro15/classical-music-themed-escape-room/issues/281)): Follow the note from step 3 to investigate the armchair in the room and claim the final jigsaw piece. _Repo status:_ Listed in `src/data/rooms.js`, but no hotspot or component exists yet.
5. **Puzzle board** ([issue #280](https://github.com/hannahro15/classical-music-themed-escape-room/issues/280)): Arrange the four collected jigsaw pieces on the puzzle board to assemble the hidden picture and reveal the exit door code. _Repo status:_ Listed in `src/data/rooms.js`, but no hotspot or component exists yet.
6. **Exit door** ([issue #276](https://github.com/hannahro15/classical-music-themed-escape-room/issues/276)): Enter the code obtained from the puzzle board on the exit door to escape the Practice Room and unlock the Music Library. _Repo status:_ Listed as the room's `exit` in `src/data/rooms.js`, but no hotspot or component exists yet.

## The Music Library

The Music Library is the second room in the game. In the current repository, `src/rooms/music-library/MusicLibrary.jsx` is a placeholder component and the room currently routes to the Coming Soon screen, with no puzzles defined yet in `src/data/rooms.js`.

| Step | Puzzle                                                                                                               | Leads to                | Status              |
| ---- | -------------------------------------------------------------------------------------------------------------------- | ----------------------- | ------------------- |
| 1    | Sort composers by period ([issue #478](https://github.com/hannahro15/classical-music-themed-escape-room/issues/478)) | Index card              | Planned / not built |
| 2    | Find the shelf ([issue #479](https://github.com/hannahro15/classical-music-themed-escape-room/issues/479))           | Shelving list           | Planned / not built |
| 3    | Shelve the books ([issue #480](https://github.com/hannahro15/classical-music-themed-escape-room/issues/480))         | "Silence, please" score | Planned / not built |
| 4    | Count the rests ([issue #481](https://github.com/hannahro15/classical-music-themed-escape-room/issues/481))          | Ladder and top shelf    | Planned / not built |
| 5    | Jigsaw and exit door ([issue #482](https://github.com/hannahro15/classical-music-themed-escape-room/issues/482))     | Composer's Study        | Planned / not built |

### Step-by-step overview

_Exact object locations inside the room image are tracked in the linked GitHub issues._

1. **Sort composers by period** ([issue #478](https://github.com/hannahro15/classical-music-themed-escape-room/issues/478)): Put the composers in order by musical period to earn an index card clue.
2. **Find the shelf** ([issue #479](https://github.com/hannahro15/classical-music-themed-escape-room/issues/479)): Use the index card to locate the right shelf in the library and uncover the shelving list.
3. **Shelve the books** ([issue #480](https://github.com/hannahro15/classical-music-themed-escape-room/issues/480)): Arrange the books according to the shelving list to reveal the "Silence, please" score.
4. **Count the rests** ([issue #481](https://github.com/hannahro15/classical-music-themed-escape-room/issues/481)): Read the "Silence, please" score and count its rests to unlock access to the ladder and top shelf.
5. **Jigsaw and exit door** ([issue #482](https://github.com/hannahro15/classical-music-themed-escape-room/issues/482)): Put together the jigsaw pieces to get the exit door code and move on to the Composer's Study.

## The Composer's Study

The Composer's Study is the third room in the game. In the current repository, `src/rooms/composers-study/ComposersStudy.jsx` is a placeholder component and the room currently routes to the Coming Soon screen, with no puzzles defined yet in `src/data/rooms.js`.

| Step | Puzzle                                                                                                           | Leads to                  | Status              |
| ---- | ---------------------------------------------------------------------------------------------------------------- | ------------------------- | ------------------- |
| 1    | Musical password ([issue #483](https://github.com/hannahro15/classical-music-themed-escape-room/issues/483))     | Piano roll on screens     | Planned / not built |
| 2    | Piano roll ([issue #484](https://github.com/hannahro15/classical-music-themed-escape-room/issues/484))           | Three unfinished melodies | Planned / not built |
| 3    | Finish the last bar ([issue #485](https://github.com/hannahro15/classical-music-themed-escape-room/issues/485))  | Audio cable               | Planned / not built |
| 4    | Quiet to loud ([issue #486](https://github.com/hannahro15/classical-music-themed-escape-room/issues/486))        | Teacup                    | Planned / not built |
| 5    | Jigsaw and exit door ([issue #487](https://github.com/hannahro15/classical-music-themed-escape-room/issues/487)) | Baroque Room              | Planned / not built |

### Step-by-step overview

_Exact object locations inside the room image are tracked in the linked GitHub issues._

1. **Musical password** ([issue #483](https://github.com/hannahro15/classical-music-themed-escape-room/issues/483)): Solve the musical password challenge to unlock the piano roll display on the screens.
2. **Piano roll** ([issue #484](https://github.com/hannahro15/classical-music-themed-escape-room/issues/484)): Work through the piano roll on the screens to access three unfinished melodies.
3. **Finish the last bar** ([issue #485](https://github.com/hannahro15/classical-music-themed-escape-room/issues/485)): Complete the final bar of the three unfinished melodies to obtain the audio cable.
4. **Quiet to loud** ([issue #486](https://github.com/hannahro15/classical-music-themed-escape-room/issues/486)): Order the musical markings from quiet to loud to reveal the clue leading to the teacup.
5. **Jigsaw and exit door** ([issue #487](https://github.com/hannahro15/classical-music-themed-escape-room/issues/487)): Complete the jigsaw puzzle to obtain the exit door code and advance to the Baroque Room.
