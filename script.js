var choise = prompt(
  "🌤️ Bisma-shoukat.github.io says:\n\n" +
  "Choose your Maths Fun activity:\n" +
  "1. Multiplication Table\n" +
  "2. Forward Counting\n" +
  "3. Backward Counting\n" +
  "Note: Please write only the name shown above."
).toLowerCase();

if (choise === "welcome") {
  document.writeln(`
    <div class="main">
      <div id="welcomeScreen" class="welcomeScreen">
        <h1>Welcome to the Maths fun land!</h1>
        <p>“Where numbers dance and learning is fun!”</p>
      </div>
    </div>
  `);
}
else if (choise === "forward counting") {
  var start = +prompt("Enter starting number");
  var end = +prompt("Enter ending number");

  document.writeln(`
    <h1 style="text-align:center; color:#fff; margin-top:20px; text-shadow:2px 2px #8e44ad;">
     🌟 Maths Fun Activity 🌟
    <div class="main">
      <div class="outputBox">
        <h2>Forward Counting:</h2>
        <div class="countBox">
  `);

  for (var i = start; i <= end; i++) {
    document.writeln(`<span>${i}</span>`);
  }

  document.writeln(`
        </div>
      </div>
    </div>
  `);
}



else if (choise === "backward counting") {
  var start = +prompt("Enter starting number");
  var end = +prompt("Enter ending number");

  document.writeln(`
    <h1 style="text-align:center; color:#fff; margin-top:20px; text-shadow:2px 2px #8e44ad;">
     🌟 Maths Fun Activity 🌟
    <div class="main">
      <div class="outputBox">
        <h2>Forward Counting:</h2>
        <div class="countBox">
  `);

  for (var i = start; i >= end; i--) {
    document.writeln(`<span>${i}</span>`);
  }

  document.writeln(`
        </div>
      </div>
    </div>
  `);
}

else if (choise === "multiplication table") {
  var number = +prompt("Enter a number for table");
  var start = +prompt("Enter starting number");
  var end = +prompt("Enter ending number");

  document.writeln(`
    <h1 style="text-align:center; color:#fff; margin-top:20px; text-shadow:2px 2px #8e44ad;">
      🌟 Maths Fun Activity 🌟
    </h1>
  `);

  document.writeln(`
    <div class="outputBox">
      <h2>Multiplication Table of ${number}:</h2>
  `);

  for (var i = start; i <= end; i++) {
    document.writeln(`${number} × ${i} = ${number * i} <br>`);
  }

  document.writeln(`</div>`);
}

else {

  document.writeln(`
    <h1 style="text-align:center; color:#fff; margin-top:20px; text-shadow:2px 2px #8e44ad;">
      🌟 Maths Fun Activity 🌟
    </h1>

    <div class="outputBox">
      <h2>⚠ Invalid Choice</h2>
      <p>Please choose only: Forward Counting, Backward Counting, or Multiplication Table</p>
    </div>
  `);
}
