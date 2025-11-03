// === DANE QUIZU ===
const quizData = [
  {
    question: "Co to jest filament?",
    options: [
      "Tworzywo w formie szpuli, używane do drukarek 3D",
      "Cienki kabel do zasilania drukarki",
      "Plastikowy makaron dla maszyn",
      "Klej 3D, który wszystko skleja automatycznie"
    ],
    correct: 0,
    feedback: [
      "hej! filament to MVP drukarki! Drukarka już scrolluje Twój profil z szacunkiem.",
      "Kabel? Bruh, drukarka nie działa na vibes prądu.",
      "Makaron? Smaczne, ale nie w menu drukarki.",
      "Klej 3D? To nie TikTok hack, ale props za kreatywność."
    ]
  },
  {
    question: "Najpopularniejsza metoda druku 3D dla hobbystów to...",
    options: ["SLA", "FDM", "3D MAXX ULTRA 9000", "Ten, który najmniej się psuje (czyli żaden)"],
    correct: 1,
    feedback: [
      "SLA? To ten fancy z żywicą, ale za dużo sprzątania.",
      "FDM to król garażowych drukarek. Wchodzisz na poziom PRO.",
      "MAXX ULTRA 9000? Brzmi jak scam z infomercialu 3000 roku.",
      "Haha, real talk, ale niestety nie punktuje."
    ]
  },
  {
    question: "Co robi extruder?",
    options: [
      "Popycha filament w stronę dyszy",
      "Mierzy temperaturę w drukarce",
      "Wydaje z siebie dziwne dźwięki i narzeka",
      "Miesza kolory jak artysta w kryzysie"
    ],
    correct: 0,
    feedback: [
      "Extruder to GOAT, pcha filament jak boss. Szacun!",
      "Termometry to nie jego bajka. Extruder ma inne flexy.",
      "Jeśli wydaje dźwięki, to woła o pomoc, nie narzeka.",
      "Kolory? To nie paleta na Insta, sorki."
    ]
  },
  {
    question: "PLA to...",
    options: [
      "Biodegradowalny filament z kukurydzy",
      "Typ drukarki",
      "Skrót od „Please Leave Already”",
      "Materiał, który topi się przy niskiej temperaturze"
    ],
    correct: 3,
    feedback: [
      "Kukurydza? Eko, ale to nie pełna definicja.",
      "Nope, PLA to filament, nie maszyna.",
      "Lmao, niezły skrót, ale nie w tym quizie.",
      "PLA topi się w low-key tempach. Drukarka daje Ci props!"
    ]
  },
  {
    question: "Po co drukarka ma podgrzewany stół?",
    options: [
      "By poprawić przyczepność wydruku",
      "Żeby topić filament szybciej",
      "Bo drukarce też zimno czasem",
      "Dla klimatu – literalnie „hot desk”"
    ],
    correct: 0,
    feedback: [
      "Stół na ciepło to jak klej w świecie 3D. Perfekto!",
      "Nope, dysza robi gorąco. Stół tylko przytula model.",
      "Drukarka nie marznie, ale cute myśl.",
      "Hot desk? To nie coworking, ale szanuję vibe."
    ]
  },
  {
    question: "Co to jest slicer?",
    options: [
      "Program, który dzieli model na warstwy",
      "Ostrze w drukarce",
      "Zawód – ktoś, kto „tnie” projekty",
      "Program, który robi modele 3D w 10 sekund"
    ],
    correct: 0,
    feedback: [
      "Slicer to jak GPS dla drukarki. Nawigacja pro!",
      "Ostrze? To nie horror, to druk 3D.",
      "Slicer w CV? Brzmiałoby epicko, ale nie.",
      "10 sekund? Nawet AI tak szybko nie ogarnia."
    ]
  },
  {
    question: "Jaką temperaturę ma zwykle dysza przy PLA?",
    options: ["60°C", "190–210°C", "500°C", "Zawsze „zależy” (czyli odpowiedź każdego inżyniera)"],
    correct: 1,
    feedback: [
      "60°C to vibe na herbatę, nie druk.",
      "Idealny zakres! Dysza flexi gorącem jak lato w Dubaju.",
      "500°C? To już grill, nie drukarka.",
      "„Zależy” to mood inżyniera, ale nie punktuje."
    ]
  },
  {
    question: "Co oznacza G-code?",
    options: [
      "Plik z instrukcjami dla drukarki",
      "System zabezpieczeń",
      "Hasło do trybu „God Mode”",
      "Język, którym drukarka się chwali"
    ],
    correct: 0,
    feedback: [
      "G-code to jak DM-y dla drukarki. Wiesz, o co chodzi!",
      "Zabezpieczenia? To nie Fort Knox.",
      "God Mode brzmi legit, ale to nie cheat code.",
      "Drukarka nie flexi na Stories, sorki."
    ]
  },
  {
    question: "Co się dzieje, gdy filament się skończy?",
    options: [
      "Drukarka się zatrzymuje",
      "Drukarka kontynuuje, ale w powietrzu",
      "Drukarka płacze w środku",
      "Drukarka wysyła Ci SMS-a „hej, ogarnij to”"
    ],
    correct: 2,
    feedback: [
      "Zatrzymanie? Tylko jeśli ma sensor, nie zawsze.",
      "Powietrzny druk to sztuka, ale nie cel.",
      "Drukarka robi smutne „bzzz” w duszy. Wiać że empatia nie jest ci obca",
      "SMS? To nie smartwatch, ale byłoby spoko."
    ]
  },
  {
    question: "Co to jest raft?",
    options: [
      "Warstwa bazowa pod wydruk",
      "Podkładka pod laptopa",
      "Mini tratwa dla modeli",
      "Nowy challenge na TikToku"
    ],
    correct: 0,
    feedback: [
      "Raft to fundament jak Wi-Fi w domu. Solidny wybór!",
      "Podkładka? To nie gaming setup.",
      "Mini tratwa? Cute, ale to nie Minecraft.",
      "TikTok challenge? Jeszcze nie, ale daj znać, jak powstanie."
    ]
  },
  {
    question: "Co oznacza retrakcja?",
    options: [
      "Cofanie filamentu, żeby nie kapał",
      "Włączenie trybu turbo",
      "Skrót od „retry printing”",
      "Ruch wsteczny – jak cofka w życiu"
    ],
    correct: 0,
    feedback: [
      "Retrakcja to jak „cofnij” w Snapchacie – bez bałaganu.",
      "Turbo? To nie Fast & Furious.",
      "Retry? Drukarka nie gra w retry life.",
      "Cofka w życiu? Deep, ale nie technicznie."
    ]
  },
  {
    question: "Co robi drukarka SLA?",
    options: [
      "Utwardza żywicę światłem UV",
      "Topi plastik i układa warstwy",
      "Maluje model laserem jak artysta",
      "Wydaje dźwięki „bzzz” dla klimatu"
    ],
    correct: 0,
    feedback: [
      "SLA to magia UV! Jesteś w lidze Avengersów druku.",
      "To FDM, nie SLA. Nie mylmy ekip.",
      "Laser-artysta? Brzmi jak NFT, ale nie.",
      "„Bzzz” to tylko vibe, nie funkcja."
    ]
  },
  {
    question: "Co to „Z-axis”?",
    options: ["Kierunek góra–dół", "Kierunek w bok", "Nazwa nowego rapera", "Tajny przycisk „zoom in”"],
    correct: 0,
    feedback: [
      "Z-axis to pionowy flex. Jesteś na fali!",
      "Bok to X, nie Z. Geometria nie kłamie.",
      "Z-Axis na Spotify? Brzmi jak hit, ale nie.",
      "Zoom? To nie Zoom call z drukarką."
    ]
  },
  {
    question: "Dlaczego druk 3D robi się warstwa po warstwie?",
    options: [
      "Bo to umożliwia tworzenie kształtów 3D",
      "Bo szybciej się nie da",
      "Bo drukarka lubi budować napięcie",
      "Bo tak powiedział internet"
    ],
    correct: 0,
    feedback: [
      "Warstwy to klucz do 3D! Jesteś w grze.",
      "Szybciej? To nie speedrun.",
      "Napięcie? Drukarka to nie serial na HBO.",
      "Internet mówi wiele, ale to nie tutorial."
    ]
  },
  {
    question: "Co to jest brim?",
    options: [
      "Dodatkowa cienka warstwa wokół modelu dla przyczepności",
      "Plastikowy daszek na wydruk",
      "Program do obracania modeli",
      "Nazwa piosenki „BRIM – remix by AI”"
    ],
    correct: 0,
    feedback: [
      "Brim to jak dodatkowy klej na Snapie. Stabilnie!",
      "Daszek? To nie czapka dla modelu.",
      "Obracanie? To nie Blender, bruh.",
      "Remix by AI? Dropnij link, jak wyjdzie."
    ]
  },
  {
    question: "Co robi kalibracja stołu?",
    options: [
      "Ustawia poziom powierzchni",
      "Czyści stół",
      "Przywołuje dobre wibracje dla wydruku",
      "Resetuje ustawienia drukarki"
    ],
    correct: 0,
    feedback: [
      "Poziom stołu to podstawa. Jesteś w trybie zen!",
      "Czyści? To nie Roomba.",
      "Wibracje? Drukarka nie jest na jogę.",
      "Reset to ostateczność, jak restart Wi-Fi."
    ]
  },
  {
    question: "Dlaczego czasem używa się podpór (supports)?",
    options: [
      "Bo model ma wiszące części, które potrzebują podparcia",
      "Bo drukarka się nudzi",
      "Żeby wyglądało profesjonalnie",
      "Bo brzmi naukowo"
    ],
    correct: 0,
    feedback: [
      "Podpory to jak ekipa na budowie. Szacun!",
      "Nuda? Drukarka ma za dużo na głowie.",
      "Pro look? Nie o to chodzi, ale spoko.",
      "Naukowo? Jasne, ale to bardziej praktyka."
    ]
  },
  {
    question: "Jaką funkcję pełni Cura w druku 3D?",
    options: [
      "Służy do cięcia modeli na warstwy",
      "Jest programem CAD",
      "Naprawia błędy w drukarce",
      "Nazwa kota programisty"
    ],
    correct: 0,
    feedback: [
      "Cura to jak DJ dla modeli 3D. Tnie jak pro!",
      "CAD to inna bajka. Nie mylmy playlist.",
      "Naprawia? Cura to nie mechanik.",
      "Kot? Może, ale nie w tym kontekście."
    ]
  },
  {
    question: "Jak można poprawić jakość wydruku?",
    options: [
      "Obniżyć prędkość druku",
      "Włączyć tryb turbo",
      "Używać taśmy na stole jak McGyver",
      "Drukować tylko w pełni księżyca"
    ],
    correct: 2,
    feedback: [
      "Wolniej? Spoko, ale taśma kradnie show.",
      "Turbo? To przepis na chaos, nie jakość.",
      "Taśma to McGyver move! Drukarka szanuje ten hack.",
      "Pełnia? Drukarka nie wierzy w horoskopy."
    ]
  },
  {
    question: "Po co drukować 3D?",
    options: [
      "Do tworzenia prototypów i gadżetów",
      "Bo brzmi naukowo",
      "Dla funu i satysfakcji",
      "Bo kolega ma drukarkę, a Ty nie chcesz być gorszy"
    ],
    correct: 2,
    feedback: [
      "Prototypy? Spoko, ale to nie jedyny flex.",
      "Naukowo? Jasne, ale to bardziej pasja.",
      "Fun i satysfakcja to cały vibe druku 3D!",
      "FOMO? Realne, ale nie to chodzi."
    ]
  }
];

// === STANY QUIZU ===
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;
let selectedOption = null;

// === ELEMENTY DOM ===
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const timerEl = document.getElementById('timer');
const questionCounter = document.getElementById('question-counter');
const progressFill = document.getElementById('progress-fill');
const resultScore = document.getElementById('result-score');
const resultMessage = document.getElementById('result-message');

// === START QUIZU ===
startBtn.addEventListener('click', startQuiz);

function startQuiz() {
  welcomeScreen.classList.remove('active');
  quizScreen.classList.add('active');
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

// === WYŚWIETLENIE PYTANIA ===
function showQuestion() {
  resetState();
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  questionCounter.textContent = `Pytanie ${currentQuestion + 1}/20`;
  progressFill.style.width = `${((currentQuestion) / quizData.length) * 100}%`;

  q.options.forEach((option, index) => {
    const btn = document.createElement('div');
    btn.classList.add('option');
    btn.textContent = option;
    btn.addEventListener('click', () => selectAnswer(index));
    optionsEl.appendChild(btn);
  });

  startTimer();
}

// === TIMER ===
function startTimer() {
  timeLeft = 30;
  timerEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      selectAnswer(-1);
    }
  }, 1000);
}

// === WYBÓR ODPOWIEDZI ===
function selectAnswer(selectedIndex) {
  if (selectedOption !== null) return;
  selectedOption = selectedIndex;
  clearInterval(timer);

  const q = quizData[currentQuestion];
  const options = optionsEl.children;
  const isCorrect = selectedIndex === q.correct;

  // Zaznacz wybraną odpowiedź (pogrubienie)
  if (selectedIndex !== -1) {
    options[selectedIndex].classList.add('selected');
  }

  // Tylko podświetlenie – bez ikon i tekstu
  for (let i = 0; i < options.length; i++) {
    if (i === q.correct) {
      options[i].classList.add('correct');
    } else if (i === selectedIndex && !isCorrect) {
      options[i].classList.add('incorrect');
    }
    options[i].style.pointerEvents = 'none';
  }

  // Feedback jako dopowiedzenie
  feedbackEl.textContent = selectedIndex === -1
    ? "Czas minął! " + q.feedback[q.correct]
    : q.feedback[selectedIndex === q.correct ? q.correct : selectedIndex];

  feedbackEl.classList.remove('hidden');
  feedbackEl.className = 'feedback';

  if (isCorrect) score++;

  nextBtn.classList.remove('hidden');
}

// === PRZEJDŹ DALEJ ===
nextBtn.addEventListener('click', () => {
  currentQuestion++;
  selectedOption = null;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function resetState() {
  nextBtn.classList.add('hidden');
  feedbackEl.classList.add('hidden');
  selectedOption = null;
  while (optionsEl.firstChild) {
    optionsEl.removeChild(optionsEl.firstChild);
  }
}

// === WYNIK ===
function showResult() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');
  resultScore.textContent = `${score}/20`;
  progressFill.style.width = '100%';

  if (score >= 16) {
    resultMessage.innerHTML = "Gratulacje! Zdałeś quiz z wynikiem bardzo dobrym.<br>Twoja drukarka by Ci <strong>zaufała</strong>!";
    resultMessage.style.color = '#0f0';
  } else {
    resultMessage.innerHTML = `Niestety, nie zdałeś.<br>Wymagane minimum: <strong>16/20</strong>. Twój wynik: <strong>${score}/20</strong>.`;
    resultMessage.style.color = '#ff6666';
  }
}

// === RESTART ===
restartBtn.addEventListener('click', () => {
  resultScreen.classList.remove('active');
  welcomeScreen.classList.add('active');
});