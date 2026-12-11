# Typing Speed Test

A browser-based typing game with two modes. Choose a difficulty, type each displayed word before its timer expires, and track your progress.

## Technologies

- HTML
- CSS
- Vanilla JavaScript

## Game modes

- **Classic Mode:** Type each word before its per-word timer expires. The first word has three extra seconds. Complete the selected word list to win; a timeout ends the game.
- **Speed Test Mode:** Work through the selected word list. A timeout counts as an incorrect attempt and advances to the next word. At the end, the game reports correct words, timed-out attempts, accuracy, and words per minute.

Both modes draw words at random without repetition within an attempt. The available difficulty levels are:

| Difficulty | Time per word | Word selection |
| --- | ---: | --- |
| Easy | 4 seconds | Words shorter than 4 characters |
| Normal | 3 seconds | Words 4–5 characters long |
| Hard | 2 seconds | Words 6 or more characters long |

The first word receives three additional seconds in either mode. Speed Test accuracy is correct words divided by completed attempts (correct words plus timeouts). Words per minute is the correct word count divided by elapsed test time in minutes.

## Run

Open `typingSpeed.html` in a modern browser. No package installation or build step is required. The styles, icons, fonts, and game code are included in the repository. The page requests Work Sans from Google Fonts and uses a system fallback when that service is unavailable.

## Project structure

```text
typingSpeed.html  Game interface and mode selection
css/              Normalize, game styles, and Font Awesome styles
imgs/             Mode selection images
js/main.js        Word lists, game state, timers, and results
webfonts/         Local Font Awesome font files
```
