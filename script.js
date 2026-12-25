const gradeForm = document.getElementById("gradeForm");
const result = document.getElementById("result");

gradeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const studentId = document.getElementById("studentId").value.trim();

  const subjects = ["math", "english", "computer", "physics", "biology"];
  const scores = subjects.map(function (subject) {
    return Number(document.getElementById(subject).value);
  });

  if (!name || !studentId) {
    result.textContent = "Please enter the student's name and ID.";
    return;
  }

  if (scores.some(score => !Number.isFinite(score) || score < 0 || score > 100)) {
    result.textContent = "Please enter a score between 0 and 100 for every subject.";
    return;
  }

  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = total / scores.length;

  let grade;
  if (average >= 90) {
    grade = "A";
  } else if (average >= 80) {
    grade = "B";
  } else if (average >= 70) {
    grade = "C";
  } else if (average >= 60) {
    grade = "D";
  } else {
    grade = "F";
  }

  result.innerHTML = `
    <h2>Student Results</h2>
    <p><strong>Name:</strong> ${escapeHTML(name)}</p>
    <p><strong>Student ID:</strong> ${escapeHTML(studentId)}</p>
    <p><strong>Total Score:</strong> ${total.toFixed(2)} / 500</p>
    <p><strong>Average:</strong> ${average.toFixed(2)}%</p>
    <p class="grade"><strong>Final Grade:</strong> ${grade}</p>
  `;
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character];
  });
}
