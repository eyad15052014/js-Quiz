const allQuestions = {
  easy: [
    {
      q: "ما هي عاصمة مصر؟",
      choices: ["القاهرة", "الإسكندرية", "الأقصر", "أسوان"],
      correct: 0,
    },
    { q: "كم عدد أيام الأسبوع؟", choices: ["5", "6", "7", "8"], correct: 2 },
    { q: "كم عدد شهور السنة؟", choices: ["10", "12", "11", "9"], correct: 1 },
    {
      q: "ما هو لون السماء؟",
      choices: ["أزرق", "أحمر", "أخضر", "أسود"],
      correct: 0,
    },
    { q: "كم عدد قارات العالم؟", choices: ["5", "6", "7", "8"], correct: 2 },
  ],
  medium: [
    {
      q: "من هو مؤسس شركة مايكروسوفت؟",
      choices: ["إيلون ماسك", "بيل غيتس", "ستيف جوبز", "مارك زوكربيرغ"],
      correct: 1,
    },
    {
      q: "كم تبلغ درجة غليان الماء؟",
      choices: ["100", "90", "80", "120"],
      correct: 0,
    },
    {
      q: "ما هي أكبر قارة في العالم؟",
      choices: ["أفريقيا", "آسيا", "أوروبا", "أمريكا"],
      correct: 1,
    },
    {
      q: "في أي عام وُلد النبي محمد ﷺ؟",
      choices: ["570م", "600م", "632م", "490م"],
      correct: 0,
    },
    {
      q: "ما هو الحيوان الذي يُلقب بملك الغابة؟",
      choices: ["النمر", "الأسد", "الفيل", "الدب"],
      correct: 1,
    },
  ],
  hard: [
    {
      q: "من مكتشف قانون الجاذبية؟",
      choices: ["نيوتن", "أينشتاين", "غاليلو", "كوبرنيكوس"],
      correct: 0,
    },
    {
      q: "كم عدد الكواكب في المجموعة الشمسية؟",
      choices: ["7", "8", "9", "10"],
      correct: 1,
    },
    {
      q: "ما هي أطول سورة في القرآن؟",
      choices: ["البقرة", "آل عمران", "النساء", "المائدة"],
      correct: 0,
    },
    {
      q: "من كتب رواية الحرب والسلام؟",
      choices: ["تولستوي", "دوستويفسكي", "تشارلز ديكنز", "شكسبير"],
      correct: 0,
    },
    {
      q: "ما هو العنصر الكيميائي الذي رمزه Fe؟",
      choices: ["ذهب", "حديد", "فضة", "نحاس"],
      correct: 1,
    },
  ],
    very_hard: [
    {
      q:
        "ما اسم النجم النيوتروني الذي يتميز بدورانه السريع جدًا وينبعث منه إشعاعات منتظمة؟",
      choices: [
        "بلازما النجم",
        "الثقب الأسود",
        "النجم النيوتروني النابض",
        "السوبرنوفا",
      ],
      correct: 2,
    },
    {
      q:
        "أي من النظريات التالية تفسر التفاعل بين الجسيمات دون الذرية في إطار النموذج القياسي؟",
      choices: [
        "نظرية الجاذبية الكمية",
        "نظرية النموذج القياسي",
        "نظرية الانفجار العظيم",
        "نظرية الأوتار",
      ],
      correct: 1,
    },
    {
      q:
        "ما اسم أكبر محيط حراري تحت سطح الأرض ينتج حرارة هائلة بفعل النشاط البركاني؟",
      choices: [
        "المحيط الأطلسي",
        "البحر الكاريبي",
        "الحوض الحراري الكبير",
        "المحيط الهادئ",
      ],
      correct: 2,
    },
    {
      q:
        "أي من المركبات التالية هو المسؤول عن تخليق البروتين في الخلية؟",
      choices: ["الريبوسوم", "الميتوكوندريا", "النواة", "الجولجي"],
      correct: 0,
    },
    {
      q:
        "ما اسم الظاهرة التي يتم فيها انحراف الضوء عند مرور الموجات خلال ثقب أسود؟",
      choices: [
        "الانكسار الفضائي",
        "العدسة الجاذبية الشديدة",
        "الانعكاس الكوني",
        "التمدد الكوني",
      ],
      correct: 1,
    },
    {
      q: "ما اسم الغشاء الذي يفصل بين الدماغ والحبل الشوكي ويحميهما؟",
      choices: ["الغشاء النخاعي", "السحايا", "الغشاء الخيطي", "الغشاء العصبي"],
      correct: 1,
    },
    {
      q: "أي من العناصر التالية يعد أثقل من الذهب وأكثر مقاومة للحرارة؟",
      choices: ["الروديوم", "التنغستن", "البلازما", "الأوزميوم"],
      correct: 1,
    },
    {
      q:
        "ما اسم المبدأ الذي ينص على أن موقع وزخم الجسيم لا يمكن معرفته بدقة في نفس الوقت؟",
      choices: [
        "مبدأ انعدام اليقين",
        "نظرية النسبية",
        "مبدأ بقاء الطاقة",
        "مبدأ التراكب الكمومي",
      ],
      correct: 0,
    },
    {
      q:
        "أي من الفضاءات التالية يُعتبر أكثر برودة من الفضاء بين المجرات؟",
      choices: [
        "الفراغ الكوني المظلم",
        "الفضاء الكويكبي",
        "الغلاف الجوي للأرض",
        "المدار الشمسي الخارجي",
      ],
      correct: 0,
    },
    {
      q:
        "ما اسم العملية التي يتم فيها انصهار البروتونات لتكوين الهيليوم داخل النجوم؟",
      choices: [
        "الانشطار النووي",
        "سلسلة بروتون-بروتون",
        "التحلل الإشعاعي",
        "التفاعلات الكيميائية النووية",
      ],
      correct: 1,
    },
  ],
};


let current = 0,
  score = 0,
  timerInterval,
  timeLeft = 10,
  questions = [];
const main = document.getElementById("main");
const headerTitle = document.getElementById("headerTitle");

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startQuiz(level) {
  questions = shuffle(allQuestions[level]).slice(0, 5);
  current = 0;
  score = 0;
  renderQuestion();
}

function renderQuestion() {
  clearInterval(timerInterval);
  if (current >= questions.length) {
    return showFinal();
  }
  const q = questions[current];
  timeLeft = 10;
  headerTitle.textContent = `السؤال ${current + 1} من ${questions.length}`;
  main.innerHTML = `<div id='timer'>الوقت المتبقي: ${timeLeft} ثانية</div><div class='qtext'>${
    q.q
  }</div>${q.choices
    .map((c, i) => `<button class='opt' data-i='${i}'>${c}</button>`)
    .join("")}`;
  document
    .querySelectorAll(".opt")
    .forEach((o) => o.addEventListener("click", () => selectAnswer(o, q)));
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById(
      "timer"
    ).textContent = `الوقت المتبقي: ${timeLeft} ثانية`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      nextQuestion();
    }
  }, 1000);
}

function selectAnswer(btn, q) {
  clearInterval(timerInterval);
  document.querySelectorAll(".opt").forEach((o) => (o.disabled = true));
  const idx = Number(btn.dataset.i);
  if (idx === q.correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    document.querySelectorAll(".opt")[q.correct].classList.add("correct");
  }
  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  current++;
  renderQuestion();
}

function showFinal() {
  headerTitle.textContent = "انتهى الاختبار";
  main.innerHTML = `<h3>نتيجتك: ${score} من ${
    questions.length
  }</h3><p>النسبة: ${((score / questions.length) * 100).toFixed(
    0
  )}%</p><button class='btn' id='retry'>إعادة المحاولة</button>`;
  document.getElementById("retry").onclick = () => location.reload();
}

document
  .querySelectorAll("#levelSelect .btn")
  .forEach((b) => (b.onclick = () => startQuiz(b.dataset.level)));
