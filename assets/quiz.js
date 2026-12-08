const initQuiz = (form) => {
  const questions = [...form.querySelectorAll("[data-correct]")];
  const result = form.querySelector("[data-quiz-result]");

  const evaluateQuestion = (question) => {
    const selected = question.querySelector("input:checked");
    const feedback = question.querySelector("[data-feedback]");
    const options = [...question.querySelectorAll(".quiz-option")];

    options.forEach((option) => option.classList.remove("is-correct", "is-wrong"));
    if (!selected) {
      feedback.textContent = "";
      feedback.className = "question-feedback";
      return null;
    }

    const isCorrect = selected.value === question.dataset.correct;
    const selectedOption = selected.closest(".quiz-option");
    selectedOption.classList.add(isCorrect ? "is-correct" : "is-wrong");
    feedback.textContent = isCorrect
      ? `Верно. ${question.dataset.explanation}`
      : `Пока нет. ${question.dataset.hint}`;
    feedback.className = `question-feedback ${isCorrect ? "correct" : "incorrect"}`;
    return isCorrect;
  };

  questions.forEach((question) => {
    question.addEventListener("change", () => evaluateQuestion(question));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = questions.map(evaluateQuestion);
    const unanswered = answers.filter((answer) => answer === null).length;

    if (unanswered > 0) {
      result.textContent = `Осталось ответить: ${unanswered}.`;
      return;
    }

    const score = answers.filter(Boolean).length;
    result.textContent = score === questions.length
      ? `${score} из ${questions.length}. Можно переходить к реальной админке.`
      : `${score} из ${questions.length}. Перечитай разбор выше и попробуй ещё раз.`;
  });

  const resetButton = form.querySelector("[data-reset]");
  resetButton.addEventListener("click", () => {
    form.reset();
    questions.forEach((question) => evaluateQuestion(question));
    result.textContent = "";
    questions[0].querySelector("input").focus();
  });
};

document.querySelectorAll("[data-quiz]").forEach(initQuiz);
