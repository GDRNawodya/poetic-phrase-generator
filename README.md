# Poetic Quote Generator

A simple web app that generates a poetic quote and a matching background image based on a person's favorite activity and place.

## Live Demo
👉 [View Live Site](https://gdrnawodya.github.io/poetic-phrase-generator/)

## Features
- Fetches a random background image from Unsplash based on `favoritePlace`.
- Generates a poetic quote in the style of Oscar Wilde using an AI prompt (`favoriteActivity` + `favoritePlace`).
- Displays the author's avatar, name, and the current month and year.
- Uses `localStorage` to cache the last generated quote for the same prompt.

## Technologies Used
- HTML5
- CSS3 (Google Fonts)
- Vanilla JavaScript (ES Modules)
- Unsplash API & OpenAI API (via Scrimba proxy)

## How to Customize
Open `index.js` and update the following variables:
```javascript
let name = "Your Name"
let favoriteActivity = "your favorite activity"
let favoritePlace = "your favorite place"
let temperature = 1 // Value between 0 and 1 (higher = more creative)
