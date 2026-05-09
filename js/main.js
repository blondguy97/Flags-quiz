"use strict";

import { easyQuestions, mediumQuestions, hardQuestions } from "./questions.js";

const begin = document.querySelector(".begin");
const game = document.querySelector(".game");

const flagsPlace = document.querySelector(".flag__img");
const gameStatus = document.querySelector(".game-status");
const options = document.querySelector(".options");
const correctOrNot = document.querySelector(".current-or-not");

game.classList.remove("show");
begin.classList.add("show");

begin.addEventListener("click", function (event) {
  if (event.target.dataset.level === "easy") {
    startGame(easyQuestions);
  } else if (event.target.dataset.level === "medium") {
    startGame(mediumQuestions);
  } else {
    startGame(hardQuestions);
  }
});

function startGame(questions) {
  let currentQuestionIndex = 0;
  let score = 0;
  let totalQuestions = questions.length - 1;

  game.classList.add("show");
  begin.classList.remove("show");

  function render() {
    correctOrNot.textContent = "Правильно/Неправильно";

    gameStatus.textContent = `${currentQuestionIndex + 1}/${totalQuestions + 1}`;

    options.innerHTML = "";
    flagsPlace.src = questions[currentQuestionIndex].flagUrl;

    questions[currentQuestionIndex].options.forEach(function (question) {
      options.innerHTML += `
        <button class="options__item">${question}</button>
    `;
    });

    document.querySelectorAll(".options__item").forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        checkAnswer(event.target.textContent);
      });
    });
  }

  function checkAnswer(text) {
    document.querySelectorAll(".options__item").forEach(function (btn) {
      btn.disabled = true;
      btn.classList.add("wrong-answer");
      if (btn.textContent === questions[currentQuestionIndex].correct) {
        btn.classList.remove("wrong-answer");
        btn.classList.add("right-answer");
      }
    });

    if (text === questions[currentQuestionIndex].correct) {
      correctOrNot.textContent = "Правильно ✅";
      score = score + 1;
    } else {
      correctOrNot.textContent = "Неправильно ❌";
    }

    setTimeout(function () {
      document.querySelectorAll(".options__item").forEach(function (btn) {
        btn.disabled = false;
      });
      if (currentQuestionIndex < totalQuestions) {
        currentQuestionIndex++;
        correctOrNot.textContent = ``;
        render();
      } else {
        flagsPlace.src = "../images/gameover.webp";
        gameStatus.classList.add("hide");
        correctOrNot.textContent = `Конец игры! Правильных ответов: ${score}`;
        document.querySelectorAll(".options__item").forEach(function (btn) {
          btn.disabled = true;
        });

        options.classList.add("hide");
      }
    }, 1000);
  }

  render();
}
