const practiceData = [
  {
    question: 'Qual deve ser o primeiro passo para encontrar VTH?',
    options: [
      'Remover a carga',
      'Curto-circuitar os terminais',
      'Remover todos os resistores',
      'Igualar RL a RTH',
    ],
    correctIndex: 0,
    explanation: 'Para encontrar VTH, removemos a carga e medimos a tensão entre os terminais em aberto.'
  },
  {
    question: 'Qual procedimento correto para encontrar RTH?',
    options: [
      'Reduzir a resistência total em paralelo',
      'Desativar fontes independentes e observar a resistência vista nos terminais',
      'Aplicar a Lei de Ohm diretamente na carga',
      'Ignorar os resistores fora do caminho principal',
    ],
    correctIndex: 1,
    explanation: 'RTH é a resistência equivalente vista pelos terminais após desativar as fontes independentes.'
  },
  {
    question: 'Para o equivalente Norton, o valor de IN representa:',
    options: [
      'A tensão em circuito aberto',
      'A corrente de curto-circuito',
      'A resistência da carga',
      'A potência máxima',
    ],
    correctIndex: 1,
    explanation: 'No equivalente Norton, IN é a corrente de curto-circuito entre os terminais de interesse.'
  },
  {
    question: 'Qual condição produz máxima transferência de potência?',
    options: [
      'RL = 0',
      'RL = RTH',
      'RL = 2 × RTH',
      'RL = VTH',
    ],
    correctIndex: 1,
    explanation: 'Para uma carga resistiva, a máxima potência ocorre quando a resistência da carga é igual à resistência equivalente da fonte.'
  },
];

const quizQuestion = document.getElementById('quiz-question');
const answerOptions = document.getElementById('answer-options');
const quizFeedback = document.getElementById('quiz-feedback');

let currentQuizIndex = 0;

function renderQuiz() {
  if (!quizQuestion || !answerOptions) {
    return;
  }

  const item = practiceData[currentQuizIndex];
  quizQuestion.textContent = item.question;
  answerOptions.innerHTML = '';
  quizFeedback.textContent = '';
  quizFeedback.className = 'feedback';

  item.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    button.textContent = option;

    button.addEventListener('click', () => {
      const isCorrect = index === item.correctIndex;
      const buttons = answerOptions.querySelectorAll('button');

      buttons.forEach((btn, btnIndex) => {
        btn.disabled = true;
        btn.classList.toggle('correct', btnIndex === item.correctIndex);
        btn.classList.toggle('incorrect', btnIndex === index && !isCorrect);
      });

      if (isCorrect) {
        quizFeedback.textContent = '✓ Correto! ' + item.explanation;
        quizFeedback.classList.add('success');
      } else {
        quizFeedback.textContent = 'Não exatamente. ' + item.explanation;
        quizFeedback.classList.add('error');
      }

      setTimeout(() => {
        currentQuizIndex = (currentQuizIndex + 1) % practiceData.length;
        renderQuiz();
      }, 1600);
    });

    answerOptions.appendChild(button);
  });
}

if (quizQuestion && answerOptions) {
  renderQuiz();
}
