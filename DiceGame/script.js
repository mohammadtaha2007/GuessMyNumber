// Start JS Code

// Select DOM Elements
const player0Element = document.querySelector(".player--0");
const player1Element = document.querySelector(".player--1");

const score0Element = document.getElementById("score--0");
const curruntScore0Element = document.getElementById("current--0");
const score1Element = document.getElementById("score--1");
const curruntScore1Element = document.getElementById("current--1");

const diceElement = document.querySelector(".dice") ;

const btnNewGame = document.querySelector(".btn--new");
const btnRollDice = document.querySelector(".btn--roll");
const btnHold = document.querySelector(".btn--hold");

// Change Score To 0
score0Element.textContent = 0;
score1Element.textContent = 0;

// Currunt Score
let curruntScore = 0;

// Active Player
let activePlayer = 0;

// Total Score
let totalScore = [0 ,0];

// Playing Game
let playing = true;

// Hide Dice
diceElement.classList.add("hidden");

// Switch Player
const switchPlayer = function () { 
    document.getElementById(`current--${activePlayer}`).textContent = 0;
    curruntScore = 0 ;
    activePlayer = activePlayer === 0 ? 1 : 0;
    player0Element.classList.toggle("player--active");
    player1Element.classList.toggle("player--active");
};

// Roll Dice
btnRollDice.addEventListener("click" , function(){
    if (playing){

        // Create Random Number
        const dice = Math.trunc(Math.random() * 6) + 1;

        // Show Dice
        diceElement.classList.remove("hidden");
        diceElement.src = `dice-${dice}.png`;

        // Add To Currunt Score
        if (dice !== 1){
            curruntScore += dice;
            document.getElementById(`current--${activePlayer}`).textContent = curruntScore;
        } else {
            switchPlayer();
        }
    }
});

// Hold Score
btnHold.addEventListener('click', function () {
  if (playing) {
    // Add current score to active player's Total Score
    totalScore[activePlayer] += curruntScore;

    document.getElementById(`score--${activePlayer}`).textContent = totalScore[activePlayer];

    // Check if player's score is Bigger Than 100
    if (totalScore[activePlayer] >= 100) {
      // End game
      playing = false;
      diceElement.classList.add('hidden');

      document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
      documentquerySelector(`.player--${activePlayer}`).classList.remove('player--active');
    } else {
      // Switch to the next player
      switchPlayer();
    }
  }
});

// New Game
btnNewGame.addEventListener('click', function () {
  totalScore = [0, 0];
  curruntScore = 0;
  activePlayer = 0;
  playing = true;

  score0Element.textContent = 0;
  score1Element.textContent = 0;
  curruntScore0Element.textContent = 0;
  curruntScore1Element.textContent = 0;

  diceElement.classList.add('hidden');
  player0Element.classList.remove('player--winner');
  player1Element.classList.remove('player--winner');
  player0Element.classList.add('player--active');
  player1Element.classList.remove('player--active');
});
