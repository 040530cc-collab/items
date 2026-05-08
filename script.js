const suggestions = {
  happy: {
    title: "Great to hear that you feel happy.",
    text: "You could write down what helped you feel positive today. This can help you notice healthy habits and repeat them later."
  },
  stressed: {
    title: "It is okay to feel stressed.",
    text: "Try choosing one small task to start with, take a short break, and avoid doing everything at once."
  },
  tired: {
    title: "Your energy level matters.",
    text: "Consider a short rest, drinking water, or planning study time in smaller blocks."
  },
  anxious: {
    title: "Anxiety can feel difficult.",
    text: "Try slow breathing, write down your main worry, and consider talking to someone you trust or a support service."
  }
};

const buttons = document.querySelectorAll(".mood-button");
const resultTitle = document.querySelector("#result-title");
const resultText = document.querySelector("#result-text");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    const suggestion = suggestions[mood];

    buttons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");

    resultTitle.textContent = suggestion.title;
    resultText.textContent = suggestion.text;
  });
});
