const quizQuestions = [
  {
    id: 1,
    question: "What is JavaScript?",
    options: [
      "A markup language",
      "A styling language",
      "A programming language",
      "A database",
    ],
    correctAnswer: "A programming language",
  },
  {
    id: 2,
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "All of the above"],
    correctAnswer: "All of the above",
  },
  {
    id: 3,
    question: "Which data type is NOT primitive in JavaScript?",
    options: ["String", "Number", "Boolean", "Object"],
    correctAnswer: "Object",
  },
  {
    id: 4,
    question: "What is the output of typeof null?",
    options: ["null", "object", "undefined", "number"],
    correctAnswer: "object",
  },
  {
    id: 5,
    question: "Which method converts JSON string into JavaScript object?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.convert()",
      "JSON.object()",
    ],
    correctAnswer: "JSON.parse()",
  },
  {
    id: 6,
    question: "Which operator is used for strict equality?",
    options: ["=", "==", "===", "!="],
    correctAnswer: "===",
  },
  {
    id: 7,
    question: "Which array method adds an element at the end?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: "push()",
  },
  {
    id: 8,
    question: "What does NaN stand for?",
    options: ["Not a Name", "Not a Number", "Null and Number", "New and Null"],
    correctAnswer: "Not a Number",
  },
  {
    id: 9,
    question: "Which event occurs when a button is clicked?",
    options: ["onload", "onclick", "onchange", "onhover"],
    correctAnswer: "onclick",
  },
  {
    id: 10,
    question: "Which method is used to select an element by ID?",
    options: [
      "getElementsByClassName",
      "querySelectorAll",
      "getElementById",
      "getElementsByTagName",
    ],
    correctAnswer: "getElementById",
  },
  {
    id: 11,
    question: "Which keyword is used to stop a loop?",
    options: ["stop", "exit", "break", "return"],
    correctAnswer: "break",
  },
  {
    id: 12,
    question: "What does DOM stand for?",
    options: [
      "Data Object Model",
      "Document Object Model",
      "Display Object Model",
      "Digital Object Model",
    ],
    correctAnswer: "Document Object Model",
  },
];

let childDiv = document.querySelector("#child-div");
let container = document.querySelector("#container");

let optnDiv = document.createElement("div");
optnDiv.className = "optnDiv";
let questionNo = 0;

function renderData() {
  let questions = document.querySelector("#content");
  let el = quizQuestions[questionNo];

  //   console.log(el);

  optnDiv.innerHTML = "";
  //   childDiv.innerHTML = "";

  let para = document.createElement("p");
  para.className = "para";
  para.innerText = el.question;

  let a = document.createElement("input");
  a.value = el.options[0];
  a.className = "optns";

  a.type = "button";

  let b = document.createElement("input");
  b.value = el.options[1];
  b.className = "optns";
  b.type = "button";

  let c = document.createElement("input");
  c.value = el.options[2];
  c.className = "optns";
  c.type = "button";

  let d = document.createElement("input");
  d.value = el.options[3];
  d.className = "optns";
  d.type = "button";

  a.addEventListener("click", () => {
    if (a.value == el.correctAnswer) {
      console.log("correct answer");
      a.style.backgroundColor = "green";
      a.style.color = "white";
    } else {
      a.style.backgroundColor = "red";
      console.log("wrong answer");
      a.style.color = "white";
      if (a.value == el.correctAnswer) {
        a.style.backgroundColor = "green";
      } else if (b.value == el.correctAnswer) {
        b.style.backgroundColor = "green";
        b.style.color = "white";
      } else if (c.value == el.correctAnswer) {
        c.style.backgroundColor = "green";
        c.style.color = "white";
      } else if (d.value == el.correctAnswer) {
        d.style.backgroundColor = "green";
        d.style.color = "white";
      }
    }
  });

  b.addEventListener("click", () => {
    if (b.value == el.correctAnswer) {
      console.log("correct answer");
      b.style.backgroundColor = "green";
      b.style.color = "white";
    } else {
      console.log("wrong answer");
      b.style.backgroundColor = "red";
      b.style.color = "white";
      if (a.value == el.correctAnswer) {
        a.style.backgroundColor = "green";
        a.style.color = "white";
      } else if (b.value == el.correctAnswer) {
        b.style.backgroundColor = "green";
        b.style.color = "white";
      } else if (c.value == el.correctAnswer) {
        c.style.backgroundColor = "green";
        c.style.color = "white";
      } else if (d.value == el.correctAnswer) {
        d.style.backgroundColor = "green";
        d.style.color = "white";
      }
    }
  });

  c.addEventListener("click", () => {
    if (c.value == el.correctAnswer) {
      console.log("correct answer");
      c.style.backgroundColor = "green";
      c.style.color = "white";
    } else {
      c.style.backgroundColor = "red";
      c.style.color = "white";
      console.log("wrong answer");
      if (a.value == el.correctAnswer) {
        a.style.backgroundColor = "green";
        a.style.color = "white";
      } else if (b.value == el.correctAnswer) {
        b.style.backgroundColor = "green";
        b.style.color = "white";
      } else if (c.value == el.correctAnswer) {
        c.style.backgroundColor = "green";
        c.style.color = "white";
      } else if (d.value == el.correctAnswer) {
        d.style.backgroundColor = "green";
        d.style.color = "white";
      }
    }
  });
  d.addEventListener("click", () => {
    if (d.value == el.correctAnswer) {
      console.log("correct answer");
      d.style.color = "white";
      d.style.backgroundColor = "green";
    } else {
      d.style.backgroundColor = "red";
      d.style.color = "white";
      if (a.value == el.correctAnswer) {
        a.style.backgroundColor = "green";
        a.style.color = "white";
      } else if (b.value == el.correctAnswer) {
        b.style.backgroundColor = "green";
        b.style.color = "white";
      } else if (c.value == el.correctAnswer) {
        c.style.backgroundColor = "green";
        c.style.color = "white";
      } else if (d.value == el.correctAnswer) {
        d.style.backgroundColor = "green";
        d.style.color = "white";
      }
      console.log("wrong answer");
    }
  });

  optnDiv.append(a, b, c, d);
  childDiv.append(optnDiv);

  questions.innerHTML = "";

  questions.append(para);
  let span = document.querySelector("#span");
  span.innerText = questionNo + 1;
}
renderData();

let prev = document.querySelector("#prev");
prev.addEventListener("click", () => {
  if (questionNo == 0) {
    alert("something went wrong");
  } else {
    questionNo = questionNo - 1;
    renderData();
    // console.log(questionNo, "prev");
  }
});

let next = document.querySelector("#next");

next.addEventListener("click", () => {
  if (questionNo == quizQuestions.length) {
    alert("all completed");
  } else {
    questionNo = questionNo + 1;
    renderData();
  }
});
console.log(questionNo);
