// Start Coding JS

// ************************

// Generate Random Number
let randomNum = Math.trunc(Math.random() * 100 + 1);

// Let Random Number
let secretNum = randomNum;
console.log(secretNum);

// Let Score
let score = 50;

// Let HighScore
let highscore = 0;

// ************************

// Functions For Refactoring
// .message
const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};

// H1
const h1Text = function (message) {
  document.querySelector("h1").textContent = message;
};

// .number
const hiddenNum = function (message) {
  document.querySelector(".number").textContent = message;
};

// bodyBackGroundColor
const bodyBG = function (color) {
  document.querySelector("body").style.backgroundColor = color;
};

// .numberStyle
const hiddenNumWidth = function (size) {
  document.querySelector(".number").style.width = size;
};

// .score
const displayScore = function (message) {
  document.querySelector(".score").textContent = message;
};

// ************************

// Select Check Button
document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  console.log(guess);
  // If No Number in The Input
  if (!guess) {
    displayMessage("There Is No Number🚫");

    // If Guessed Number Is Ture
  } else if (guess === secretNum) {
    h1Text("You Guess Number🥳");
    displayMessage("This Is Correct Number✅");
    hiddenNum(secretNum);
    bodyBG("green");
    hiddenNumWidth("30rem");

    // Add HighScore To Code
    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }

    // If Guessed Number Is False
  } else if (guess !== secretNum) {
    // Continue When Score is Higher than 1
    if (score > 1) {
      displayMessage(
        guess > secretNum
          ? `Correct Number Is Lower than ${guess}📈`
          : `Correct Number Is Higher than ${guess}📉`,
      );
      score--;
      displayScore(score);

      // Losing When Score is 0
    } else {
      h1Text("You Could not Guess😞");
      hiddenNum(secretNum);
      displayMessage("You Lost The Game😞");
      displayScore(0);
      bodyBG("red");
      hiddenNumWidth("30rem");
    }
  }
});

// Reset Game Parameters By Again Button
document.querySelector(".again").addEventListener("click", function () {
  score = 50;
  secretNum = Math.trunc(Math.random() * 100 + 1);
  displayScore(score);
  displayMessage("Start Guessing...");
  hiddenNum("?");
  document.querySelector(".guess").value = "";
  bodyBG("#222");
  hiddenNumWidth("15rem");
  h1Text("Guess Number In The Box!");
});
