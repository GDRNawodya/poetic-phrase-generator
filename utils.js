const quoteSpan = document.querySelector(".quote-span")
const quoteWrapper = document.querySelector(".quote-wrapper")
const nameSpan = document.querySelector(".name-span")
const loader = document.getElementById("loader")

function startLoading() {
  nameSpan.style.display = "none"
  quoteWrapper.style.display = "none"
  loader.style.display = "block"
  document.body.style.backgroundImage = ""
}

function stopLoading(name, url, quote) {
  nameSpan.style.display = "inline"
  quoteWrapper.style.display = "block"
  loader.style.display = "none"
  nameSpan.textContent = `${name} - ${getDate()}`
  document.body.style.backgroundImage = `url(${url})`
  quoteSpan.textContent = quote
}

export async function generateTextAndImage(
  name,
  favActivity,
  favPlace,
  temperature
) {
  startLoading()
  let url = getImage(favPlace)
  let quote = await getQuote(favActivity, favPlace)
  stopLoading(name, url, quote)
}

function getDate() {
  const date = new Date()
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ]
  return `${monthNames[date.getMonth()]} ${date.getFullYear()}`
}

function getImage(query) {
  // Reliable high-res random nature/place image fallback via Picsum
  return `https://picsum.photos/1600/900?random=${Math.floor(Math.random() * 1000)}`
}

async function getQuote(favActivity, favPlace) {
  const quotes = [
    `To wander in ${favPlace} while lost in ${favActivity} is to discover that the soul has far better taste than the world gives it credit for.`,
    `In the quiet mischief of ${favPlace}, one finds that ${favActivity} is merely the art of ignoring everything dull.`,
    `One should always be slightly obsessed with ${favActivity}—especially when ${favPlace} provides such an absurdly good backdrop.`
  ]
  return quotes[Math.floor(Math.random() * quotes.length)]
}
```[cite: 7]

මේක save කරලා විනාඩියකින් විතර page එක **Hard Refresh (`Ctrl + Shift + R`)** කරලා බලන්න. එතකොට loading එක නැතිවෙලා, ලස්සන background image එකක් එක්ක quote එක load වෙයි.

*(ඊළඟට ඔයාට පුළුවන් `index.js` එකේ තියෙන `"Guil Hernandez"`, `"kayaking"`, `"florida keys"` වෙනුවට ඔයාගේ නම සහ විස්තර දාලා, `avatar.jpg` එකටත් ඔයාගේ photo එකක් දාගන්න[cite: 4].)*
