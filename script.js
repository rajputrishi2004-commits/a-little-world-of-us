
const reasons = [
  "Your smile can make an ordinary day feel special.",
  "I love how excited you get about the little things.",
  "Your laugh is one of my favourite sounds.",
  "You make walks feel like adventures.",
  "You somehow make everything even more exciting.",
  "I love the way you care.",
  "Because you're my favourite person to annoy.",
  "Because choosing ice cream flavours with you is an adventure.",
  "Because being with you feels like home."
];

let reasonIndex = 0;

function nextReason() {
  reasonIndex = (reasonIndex + 1) % 100;

  document.getElementById('reasonNum').textContent =
    `REASON ${reasonIndex + 1} OF 100`;

  document.getElementById('reasonText').textContent =
    reasons[reasonIndex] ||
    "Because there are a hundred little reasons, and a thousand more I haven't put into words yet. ♡";
}


// MINI QUIZ

const questions = [
  {
    q: "What do I want more of with you?",
    a: [
      "More late-night conversations",
      "More random dates",
      "More silly photographs",
      "A lifetime of all these moments"
    ],
    r: "Correct answer: A lifetime of all these moments. 💞"
  },
  {
    q: "What would I choose on a bad day?",
    a: [
      "A little patience and a hug",
      "Your favorite food",
      "A long conversation",
      "All of these, obviously!"
    ],
    r: "Correct answer: All of these, obviously! 💞"
  },
  {
    q: "Which nickname suits you the most?",
    a: [
      "Pippo",
      "Poopie",
      "Paetudhari princess",
      "All of the above"
    ],
    r: "Correct answer: Paetudhari princess 💞"
  }
];

let qi = 0;

function renderQ() {
  let q = questions[qi];

  document.getElementById('question').textContent = q.q;

  document.getElementById('answers').innerHTML =
    q.a.map(x =>
      `<button class="answer" onclick="document.getElementById('gameResult').textContent='${q.r}'">${x}</button>`
    ).join('');

  document.getElementById('gameResult').textContent = '';
}

function nextQuestion() {
  qi = (qi + 1) % questions.length;
  renderQ();
}

renderQ();



// BACKGROUND MUSIC

const audio = new Audio(
    "./music/Yeh Fitoor Mera - Arijit Singh Vocals Only - Yeh Fitoor Mera - Arijit Singh Vocals Only (128 kbps).mp3"
);

audio.loop = true;
audio.volume = 0.5;

let isPlaying = false;

async function toggleMusic() {
    const b = document.getElementById("musicBtn");

    if (!isPlaying) {
        try {
            await audio.play();
            isPlaying = true;
            b.textContent = "♫ Stop music";
        } catch (error) {
            console.error("Music error:", error);
            alert("Music could not play. Check the MP3 filename and location.");
        }
    } else {
        audio.pause();
        isPlaying = false;
        b.textContent = "♫ Play our music";
    }
}


