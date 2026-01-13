// Start Coding JS

// ************************

// Const Random Number
let secretNum = Math.trunc(Math.random() * 20 + 1);
console.log(secretNum);

// Let Score
let score = 20;

// Let HighScore
let highscore = 0;

// Select Check Button
document
  .querySelector(".check")
  // Adding Click Event Handler
  .addEventListener("click", function () {
    const guess = Number(document.querySelector(".guess").value);
    console.log(guess);
    // If No Number in The Input
    if (!guess) {
      document.querySelector(".message").textContent = "There Is No Number🚫";

      // If Guessed Number Is Ture
    } else if (guess === secretNum) {
      document.querySelector("h1").textContent = "You Guess Number🥳"
      document.querySelector(".message").textContent = "This Is Correct Number✅";
      document.querySelector(".number").textContent = secretNum;
      document.querySelector("body").style.backgroundColor = "green";
      document.querySelector(".number").style.width = "30rem";

      // Add HighScore To Code
      if (score > highscore) {
        highscore = score;
        document.querySelector(".highscore").textContent = highscore;
      }

      // If Guessed Number Is Higher
    } else if (guess > secretNum) {
      // Continue When Score is Higher than 1
      if (score > 1) {
        document.querySelector(
          ".message"
        ).textContent = `Correct Number Is Lower than ${guess}📈`;
        score--;
        document.querySelector(".score").textContent = score;

        // Losing When Score is 0
      } else {
        document.querySelector("h1").textContent = "You Could not Guess😞"
        document.querySelector(".number").textContent = secretNum;
        document.querySelector(".message").textContent = "You Lost The Game😞";
        document.querySelector(".score").textContent = 0;
        document.querySelector("body").style.backgroundColor = "red";
        document.querySelector(".number").style.width = "30rem";
      }

      // If Guessed Number Is Lower
    } else if (guess < secretNum) {
      // Continue When Score is Higher than 1
      if (score > 1) {
        document.querySelector(
          ".message"
        ).textContent = `Correct Number Is Higher than ${guess}📉`;
        score--;
        document.querySelector(".score").textContent = score;

        // Losing When Score is 0
      } else {
        document.querySelector("h1").textContent = "You Could not Guess😞"
        document.querySelector(".number").textContent = secretNum;
        document.querySelector(".message").textContent = "You Lost The Game😞";
        document.querySelector(".score").textContent = 0;
        document.querySelector("body").style.backgroundColor = "red";
        document.querySelector(".number").style.width = "30rem";
      }
    }
  });

// Reset Game Parameters By Again Button
document.querySelector(".again").addEventListener("click", function () {
  score = 20;
  secretNum = Math.trunc(Math.random() * 20 + 1);
  document.querySelector(".score").textContent = score;
  document.querySelector(".message").textContent = "Start Guessing...";
  document.querySelector(".number").textContent = "?";
  document.querySelector(".guess").value = "";
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".number").style.width = "15rem";
  document.querySelector("h1").textContent = "Guess My Number!"
});
