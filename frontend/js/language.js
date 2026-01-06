// GET LANGUAGE ID FROM URL
// Example: language.html?id=1

const params = new URLSearchParams(window.location.search);
const languageId = params.get("id");

// Containers
const content = document.getElementById("topicsContainer");
const questionsContainer = document.getElementById("questionsContainer");

// function for html tags escape
function escapeHTML(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// FETCH TOPICS

fetch(`http://localhost:5000/api/topics/${languageId}`)
  .then((res) => res.json())
  .then((topics) => {
    content.innerHTML = "";

    if (topics.length === 0) {
      content.innerHTML = "<p>No topics available.</p>";
      return;
    }

    topics.forEach((topic) => {
      const topicDiv = document.createElement("div");
      topicDiv.className = "topic";

      topicDiv.innerHTML = `
        <h2 class="topic-title">${topic.title}</h2>
        <p class="topic-explanation">${topic.explanation}</p>

        <div class="code-block">
          <button class="copy-btn" onclick="copyCode(this)">Copy</button>
          <pre><code>${escapeHTML(topic.code).replace(
            /\\n/g,
            "\n"
          )}</code></pre>
        </div>
      `;

      content.appendChild(topicDiv);
    });
  })
  .catch((err) => {
    console.error("Error loading topics:", err);
    content.innerHTML = "<p>Failed to load topics.</p>";
  });

// FETCH PRACTICE QUESTIONS

fetch(`http://localhost:5000/api/questions/${languageId}`)
  .then((res) => res.json())
  .then((data) => {
    questionsContainer.innerHTML = "";

    if (data.length === 0) {
      questionsContainer.innerHTML = "<p>No questions available.</p>";
      return;
    }

    data.forEach((q, index) => {
      questionsContainer.innerHTML += `
        <div class="question">
          <p>${index + 1}. ${escapeHTML(q.question)}</p>

          <label>
            <input type="radio" name="q${index}" value="a"> <span>${escapeHTML(
        q.a
      )}</span>
          </label><br>

          <label>
            <input type="radio" name="q${index}" value="b"> <span>${escapeHTML(
        q.b
      )}</span>
          </label><br>

          <label>
            <input type="radio" name="q${index}" value="c"> <span>${escapeHTML(
        q.c
      )}</span>
          </label><br>

          <label>
            <input type="radio" name="q${index}" value="d"> <span>${escapeHTML(
        q.d
      )}</span>
          </label>

          <input type="hidden" id="answer-${index}" value="${q.answer}">
        </div>
      `;
    });

    questionsContainer.innerHTML += `
      <button class="submit-btn" onclick="checkScore(${data.length})">
        Submit
      </button>
      <p id="score"></p>
    `;
  })
  .catch((err) => {
    console.error("Error loading questions:", err);
    questionsContainer.innerHTML = "<p>Failed to load questions.</p>";
  });

// COPY CODE FUNCTION

function copyCode(btn) {
  const code = btn.nextElementSibling.innerText;
  navigator.clipboard.writeText(code);

  btn.innerText = "Copied!";
  setTimeout(() => (btn.innerText = "Copy"), 1500);
}

// CHECK SCORE

function checkScore(total) {
  let score = 0;

  for (let i = 0; i < total; i++) {
    const questionDiv = document.querySelectorAll(".question")[i];
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    const correct = document.getElementById(`answer-${i}`).value;

    const options = questionDiv.querySelectorAll("label");

    options.forEach((label) => {
      const input = label.querySelector("input");

      // Highlight correct answer
      if (input.value === correct) {
        label.classList.add("correct");
      }

      // Highlight wrong selected answer
      if (selected && input === selected && input.value !== correct) {
        label.classList.add("wrong");
      }
    });

    if (selected && selected.value === correct) {
      score++;
    }

    // Disable question after submit
    questionDiv.classList.add("disabled");
  }

  document.getElementById(
    "score"
  ).innerText = `Your Score: ${score} / ${total}`;
}

const languageNames = {
  1: "C Programming",
  2: "C++ Programming",
  3: "Java Programming",
  4: "Python",
  5: "HTML",
  6: "CSS",
  7: "JavaScript",
  8: "SQL",
  9: "PHP",
};

document.getElementById("languageTitle").innerText =
  languageNames[languageId] || "Programming Language";

const languageIntroMap = {
  1: "C is a powerful general-purpose programming language used for system programming, embedded systems, and operating systems.",
  2: "C++ is an extension of C that supports object-oriented programming and is widely used in game engines and high-performance apps.",
  3: "Java is a platform-independent, object-oriented language widely used in enterprise and Android development.",
  4: "Python is a popular, high-level, general-purpose programming language known for its simple, readable syntax that emphasizes code clarity and uses significant indentation.",
  5: "HTML is the standard markup language used to structure content on the web.",
  6: "CSS is used to style and layout web pages, for example to change colors, fonts, and spacing.",
  7: "JavaScript is a scripting language that enables interactive web pages.",
  8: "SQL is used to manage and query data in relational databases.",
  9: "PHP is a server-side scripting language mainly used for web development.",
};

document.getElementById("languageIntro").innerText =
  languageIntroMap[languageId] || "";

const allLanguages = [
  { id: 1, name: "C" },
  { id: 2, name: "C++" },
  { id: 3, name: "Java" },
  { id: 4, name: "Python" },
  { id: 5, name: "HTML" },
  { id: 6, name: "CSS" },
  { id: 7, name: "JavaScript" },
  { id: 8, name: "SQL" },
  { id: 9, name: "PHP" },
];

const nav = document.getElementById("languageNav");

allLanguages.forEach((lang) => {
  if (lang.id != languageId) {
    nav.innerHTML += `
      <li>
        <a href="language.html?id=${lang.id}">${lang.name}</a>
      </li>
    `;
  }
});
