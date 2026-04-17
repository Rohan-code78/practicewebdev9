 // Select form
// const form = document.getElementById("myForm");

// // Add submit event listener
// form.addEventListener("submit", function(event) {
//     event.preventDefault(); // Prevent page reload

//     // Get input values
//     const name = document.getElementById("name").value;
//     const email = document.getElementById("email").value;

//     // Simple validation
//     if (name === "" || email === "") {
//         document.getElementById("message").textContent = "Please fill all fields!";
//         return;
//     }

//     // Success message
//     document.getElementById("message").textContent =
//         `Form submitted successfully! Name: ${name}, Email: ${email}`;

//     // Optional: reset form
// //     form.reset();
// // }) function(params) {
    
// } validateForm() 
//     let user = document.getElementById("username").value;
//     let pass = document.getElementById("password").value;

//     if (user === "" || pass === "") {
//         document.getElementById("error").innerText = "All fields are required!";
//         return false;
//     }

//     if (pass.length < 6) {
//         document.getElementById("error").innerText = "Password must be at least 6 characters!";
//         return false;
//     }

//     alert("Login Successful!");
//     return true;
// function toggleMenu() {
    // let menu = document.getElementById("navLinks");
    // menu.classList.toggle("show");
let users = [];

// Fetch API
// fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())
// .then(data => {
//     users = data;
//     showUsers(users);
// });

// // Display users
// function showUsers(data) {
//     let output = "";

//     data.forEach(user => {
//         output += `
//             <div class="card">
//                 <h3>${user.name}</h3>
//                 <p>${user.email}</p>
//             </div>
//         `;
//     });

//     document.getElementById("result").innerHTML = output;
// }

// // Search event
// document.getElementById("search").addEventListener("keyup", function() {
//     let value = this.value.toLowerCase();

//     let filtered = users.filter(user =>
//         user.name.toLowerCase().includes(value)
//     );

//     showUsers(filtered);
// });
// const questions = [
//   {
//     question: "Capital of India?",
//     answers: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
//     correct: 1
//   },
//   {
//     question: "2 + 2 = ?",
//     answers: ["3", "4", "5", "6"],
//     correct: 1
//   },
//   {
//     question: "JS stands for?",
//     answers: ["Java Style", "JavaScript", "Just Script", "None"],
//     correct: 1
//   }
// ];

// let current = 0;
// let score = 0;

// function loadQuestion() {
//   const q = questions[current];
//   document.getElementById("question").innerText = q.question;

//   const buttons = document.querySelectorAll(".answer");
//   buttons.forEach((btn, index) => {
//     btn.innerText = q.answers[index];
//     btn.classList.remove("correct", "wrong");
//   });
// }

// function checkAnswer(index) {
//   const correct = questions[current].correct;
//   const buttons = document.querySelectorAll(".answer");

//   if (index === correct) {
//     buttons[index].classList.add("correct");
//     score++;
//   } else {
//     buttons[index].classList.add("wrong");
//     buttons[correct].classList.add("correct");
//   }

//   setTimeout(() => {
//     current++;
//     if (current < questions.length) {
//       loadQuestion();
//     } else {
//       document.querySelector(".quiz-container").innerHTML =
//         `<h2>Your Score: ${score}/${questions.length}</h2>`;
//     }
//   }, 1000);
// }

// loadQuestion();