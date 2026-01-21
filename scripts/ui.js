const createElement = (tag, className, text = '') => {
  const element= document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};

const createButton = (className, text, onclick, disabled = false) => {
  const button = createElement('button', className, text);
  button.onclick = onclick;
  if (disabled) button.disabled = true;
  return button;
};

const renderWelcome = () => {
  const hello = createElement('div', 'hello');
  hello.append(
    createElement('h1', 'hello__text', 'Привет! Это ТЕСТ'),
    createElement('p', 'hello__text', 'Какие простые эко-привычки ты можешь включить в свой день?'),
    createButton('button button__start', 'Начать тест', startTest)
  );
  app.replaceChildren(hello);
};

const renderQuestion = () => {
  const card = createElement('div', 'card');
  const question = questions[state.currentQuestionIndex];
  const selected = state.answers[state.currentQuestionIndex];
  const hasAnswer = selected !== null && (typeof selected !== 'object' || selected.length > 0);
  
  const optionsContainer = createElement('div', 'options__container');
  question.answers.forEach((answer, i) => {
    const active = Array.isArray(selected) ? selected.includes(i) : selected === i;
    const optionBtn = createButton(
      `option ${active ? 'option__selected' : ''}`, 
      answer.text_answer, 
      () => selectAnswer(i)
    );
    optionsContainer.append(optionBtn);
  });
  
  const navContainer = createElement('div', 'question__nav-progress-container');
  const buttonNav = createElement('div', 'button__nav');
  
  const previousButton = createButton(
    'button button__previous', 
    'Назад', 
    previousQuestion, 
    state.currentQuestionIndex === 0
  );

  const nextButton = createButton(
    'button button__next',
    state.currentQuestionIndex === questions.length - 1 ? 'Завершить' : 'Далее',
    nextQuestion,
    !hasAnswer
  );
  
  buttonNav.append(previousButton, nextButton);
  navContainer.append(
    buttonNav,
    createElement('span', 'progress', `${state.currentQuestionIndex + 1}/${questions.length}`)
  );
  
  card.append(
    createElement('h2', 'question__title', question.question),
    optionsContainer,
    navContainer
  );
  
  app.replaceChildren(card);
};

const renderResults = () => {
  const card = createElement('div', 'card');
  const results = calculateResults();
  const resultsList = createElement('div', 'results__list');

  results.forEach(result => {
    const resultCard = createElement('div', 'result__card');
    resultCard.append(
      createElement('h3', 'result__subtitle', result.title),
      createElement('p', 'result__description', result.description)
    );
    resultsList.append(resultCard);
  });

  card.append(
    createElement('h2', 'results__title', 'Эко-привычки, которые тебе наиболее подходят:'),
    resultsList,
    createButton('button buttton__reset', 'Пройти заново', resetTest)
  );
  
  app.replaceChildren(card);
};

