# Contributing

Thanks for wanting to help with the Classical Music Themed Escape Room! 🎻

> [!IMPORTANT]
> Please wait until an issue is assigned to you before you start working on it or open a pull request. Comment on the issue to say you'd like to take it, and I'll assign it to you. This stops two people working on the same thing.

## Finding something to work on

Before choosing an issue, check the [Project Roadmap](ROADMAP.md) to understand the development stages and what the game needs next.

The project is being developed in three stages:

- **MVP1:** Complete the Practice Room so it is playable from start to finish. Contributors are encouraged to look for MVP1 issues first.
- **MVP2:** Build the other eight rooms and improve the game's design and polish.
- **MVP3:** Add extras and nice-to-have features.

Each stage uses MoSCoW priority labels. Must-have issues should be prioritised first, followed by should-have and could-have issues.

- New to the project? Look for issues labelled [`good first issue`](https://github.com/hannahro15/classical-music-themed-escape-room/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22). They're small, self-contained tasks that are a good place to start.
- Want something bigger? Issues labelled [`help wanted`](https://github.com/hannahro15/classical-music-themed-escape-room/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22help%20wanted%22) are ones I'd especially welcome help with.
- Check the [project board](https://github.com/users/hannahro15/projects/17) to see what's already in progress.
- Comment on the issue to say you'd like to work on it, and wait for me to assign it to you before you start, so two people don't work on the same thing. This project moves quickly, so if you haven't opened a pull request within 2 weeks of being assigned, I'll unassign the issue so someone else can pick it up. Just comment again if you'd like it back. For a very small fix, like a typo, you can open a pull request without being assigned if nobody else has the issue, but I'd still rather you ask first.
- Found a bug or have an idea that isn't in the [issues](https://github.com/hannahro15/classical-music-themed-escape-room/issues) yet? You're welcome to [open a new issue](https://github.com/hannahro15/classical-music-themed-escape-room/issues/new). Please check the existing issues first so it isn't a duplicate, and wait for a reply before you write any code, so we can agree on the approach.

## Setting up

You'll need [Node.js](https://nodejs.org/) v20.19+ or v22.12+.

1. Fork this repository, then clone your fork:

   ```bash
   git clone https://github.com/<your-username>/classical-music-themed-escape-room.git
   cd classical-music-themed-escape-room
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

   Please use npm rather than yarn or pnpm, so `package-lock.json` stays the only lockfile.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Then open [http://localhost:5173/classical-music-themed-escape-room/](http://localhost:5173/classical-music-themed-escape-room/) in your browser.

## Making a change

1. Make sure your fork has the latest changes. On your fork's GitHub page, click **Sync fork** → **Update branch**, then pull them down:

   ```bash
   git switch main
   git pull
   ```

2. Start a new branch from an up-to-date `main` for every issue, and don't reuse an old one:

   ```bash
   git switch -c short-description-of-change
   ```

3. Keep each pull request to one issue that's been assigned to you, and keep it small.
4. If you add or change a puzzle, read the [Puzzle Guide](PUZZLES.md) (contains spoilers) to check how it fits into the room's order and progression, and double-check the music theory (note names, key signatures, clefs) before opening a pull request.
5. Check your change works on a phone-sized screen and using only a keyboard.
6. Write short commit messages in the present tense, for example `Add a footer with the image credit`.
7. Run Prettier before opening a pull request:

   ```bash
   npm run format
   ```

8. Before you open a pull request, make sure all of these pass:

   ```bash
   npm run lint
   npm run build
   npm run test:run
   ```

9. Open a pull request and write `Closes #<issue number>` in the description. If your change affects how the game looks, add a screenshot.
10. Everyone whose pull request is merged is added to [CONTRIBUTORS.md](CONTRIBUTORS.md) by the maintainer, in batches, so please don't add your own name. If your pull request was merged more than two weeks ago and you're still not on the list, comment on your pull request and I'll add you.

11. While your pull request is open, GitHub may say your branch is out of date or has conflicts. If so, sync your fork again (see step 1), then merge `main` into your branch and push:

    ```bash
    git switch main
    git pull
    git switch your-branch
    git merge main
    git push
    ```

    When GitHub shows an **Update branch** button on your pull request, it does the same thing.

## Images, audio and fonts

Please don't add any images, audio clips or fonts to the project without asking first. Open an issue, or comment on the one you're working on, saying what you'd like to add and where it's from, and wait for my approval before including it in a pull request. Pull requests that add these files without approval won't be merged.

Once I've agreed, only add files you have the right to share, and say where they came from in your pull request. Classical pieces are usually public domain, but most recordings of them are not.

Screenshots in your pull request description are fine, because they don't get added to the project.

## Voluntary contributions

All contributions are voluntary, and no payment is offered or accepted.

## Response times

Response times vary depending on my schedule, but I'll do my best to reply to issues and pull requests within a reasonable time. Thanks for your patience!

## Getting help

Stuck? Ask in the issue and I'll help.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).

## Code of conduct

By taking part, you agree to follow the [code of conduct](CODE_OF_CONDUCT.md).
