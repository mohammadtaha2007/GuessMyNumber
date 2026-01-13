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
document.querySelector(".check")
  // Adding Click Event Handler
  .addEventListener("click", function () {
    const guess = Number(document.querySelector(".guess").value);
    console.log(guess);
    // If No Number in The Input
    if (!guess) {
      document.querySelector(".message").textContent = "There Is No Number🚫";

      // If Guessed Number Is Ture
    } else if (guess === secretNum) {
      document.querySelector(".message").textContent = "This Is Correct Number✅";
      document.querySelector(".number").textContent = secretNum;
      document.querySelector("body").style.backgroundColor = "green";
      document.querySelector(".number").style.width = "30rem";

      // Add HighScore To Code
      if (score > highscore) {
        highscore = score;
        document.querySelector(".highscore").textContent = highscore;
      }
    }
  });
