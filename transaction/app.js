document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- Equalizer ---------------- */

  const containers = document.querySelectorAll(".bars");

  containers.forEach(container => {
    const count = Number(container.dataset.count || 24);

    for (let i = 0; i < count; i++) {
      const bar = document.createElement("div");
      bar.classList.add("bar");
      bar.style.animationDelay = `${i * 0.05}s`;
      container.appendChild(bar);
    }
  });


  /* ---------------- Canvas #demo-2 ---------------- */

  const demo2Canvas = document.querySelector('#demo-2 canvas');

  if (demo2Canvas) {
    const ctx2 = demo2Canvas.getContext('2d');

    ctx2.font = "12pt system-ui";
    ctx2.textAlign = "center";
    ctx2.fillStyle = "red";
    ctx2.strokeStyle = "blue";

    const coordinates = [
      [50, 50],
      [150, 450],
      [250, 250],
      [350, 450],
      [450, 50]
    ];

    ctx2.beginPath();

    const [firstX, firstY] = coordinates[0];
    ctx2.moveTo(firstX, firstY);

    for (let i = 1; i < coordinates.length; i++) {
      const [x, y] = coordinates[i];
      ctx2.lineTo(x, y);
    }

    ctx2.closePath();
    ctx2.stroke();

    for (const [x, y] of coordinates) {
      ctx2.fillText(`(${x}, ${y})`, x, y - 10);
    }
  }


  /* ---------------- Canvas #demo-3 ---------------- */

  const demo3Canvas = document.querySelector('#demo-3 canvas');

  if (demo3Canvas) {
    const ctx3 = demo3Canvas.getContext('2d');

    ctx3.strokeStyle = "black";
    ctx3.lineWidth = 2;

    // Vertical line
    ctx3.beginPath();
    ctx3.moveTo(200, 80);
    ctx3.lineTo(200, 50);
    ctx3.stroke();

    // Circle
    ctx3.beginPath();
    ctx3.arc(200, 30, 20, 0, 2 * Math.PI);
    ctx3.stroke();

    // Big curve
    ctx3.beginPath();
    ctx3.moveTo(180, 130);
    ctx3.quadraticCurveTo(200, 30, 220, 130);
    ctx3.stroke();

    // Smaller curve
    ctx3.beginPath();
    ctx3.moveTo(180, 80);
    ctx3.quadraticCurveTo(200, 30, 220, 80);
    ctx3.stroke();
  }


  /* ---------------- Math Game Canvas ---------------- */

  const mainCanvas = document.getElementById("mainCanvas");

  if (!mainCanvas) return;

  const ctx = mainCanvas.getContext("2d");

  const boxSize = 80;
  const totalQuestions = 5;

  let correctAnswers = 0;
  let currentQuestion = 0;

  const questions = [
    { q: "1 + 1", a: 2 },
    { q: "3 + 2", a: 5 },
    { q: "5 - 1", a: 4 },
    { q: "2 × 3", a: 6 },
    { q: "10 ÷ 2", a: 5 }
  ];

  const totalXDistance = mainCanvas.width - boxSize;
  const totalYDistance = mainCanvas.height - boxSize;

  const stepX = totalXDistance / totalQuestions;
  const stepY = totalYDistance / totalQuestions;

  function draw() {
    ctx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);

    const box1X = correctAnswers * stepX;
    const box1Y = correctAnswers * stepY;

    const box2X = totalXDistance - correctAnswers * stepX;
    const box2Y = totalYDistance - correctAnswers * stepY;

    ctx.fillStyle = "red";
    ctx.strokeStyle = "blue";
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.rect(box1X, box1Y, boxSize, boxSize);
    ctx.rect(box2X, box2Y, boxSize, boxSize);
    ctx.fill();
    ctx.stroke();
  }

  function loadQuestion() {
    const questionElement = document.getElementById("question");

    if (currentQuestion < totalQuestions) {
      questionElement.textContent = questions[currentQuestion].q;
    } else {
      questionElement.textContent = "All questions answered!";
    }
  }

  const checkButton = document.getElementById("check");

  checkButton.addEventListener("click", () => {

    if (currentQuestion >= totalQuestions) return;

    const answerInput = document.getElementById("answer");
    const userAnswer = Number(answerInput.value);

    if (userAnswer === questions[currentQuestion].a) {
      correctAnswers++;
      currentQuestion++;

      document.getElementById("score").textContent = correctAnswers;

      draw();
      loadQuestion();
    } else {
      alert("Wrong answer! Try again.");
    }

    answerInput.value = "";
  });

  // Initial render
  draw();
  loadQuestion();

});