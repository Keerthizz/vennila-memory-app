const gameContainer = document.getElementById('gameContainer');
const movesDisplay = document.getElementById('moves');
const restartButton = document.getElementById('restartButton');

const emojis = ['🌙','🌙','⭐','⭐','🌟','🌟','☁️','☁️','🌕','🌕','🌌','🌌','🌠','🌠','🌞','🌞'];
let moves = 0;
let flippedCards = [];
let matchedCards = [];

// Shuffle function
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Create cards
function createCards() {
  const shuffledEmojis = shuffle([...emojis]);
  shuffledEmojis.forEach((emoji) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.emoji = emoji;
    card.textContent = '';
    card.addEventListener('click', flipCard);
    gameContainer.appendChild(card);
  });
}

// Flip card logic
function flipCard(e) {
  const card = e.target;
  if (flippedCards.length < 2 && !card.classList.contains('flipped') && !matchedCards.includes(card)) {
    card.classList.add('flipped');
    card.textContent = card.dataset.emoji;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      moves++;
      movesDisplay.textContent = moves;
      checkMatch();
    }
  }
}

// Check match
function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.dataset.emoji === card2.dataset.emoji) {
    matchedCards.push(card1, card2);
    flippedCards = [];
  } else {
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      card1.textContent = '';
      card2.textContent = '';
      flippedCards = [];
    }, 800);
  }
}

// Restart game
function restartGame() {
  gameContainer.innerHTML = '';
  moves = 0;
  movesDisplay.textContent = moves;
  flippedCards = [];
  matchedCards = [];
  createCards();
}

// Initialize
restartButton.addEventListener('click', restartGame);
createCards();
