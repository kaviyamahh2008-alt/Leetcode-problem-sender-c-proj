const problems = [
  {
    title: "Two Sum",
    difficulty: "Easy",
    description: "Given an array of integers and a target, return the indices of the two numbers that add up to the target.",
    example: "Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]"
  },
  {
    title: "Reverse String",
    difficulty: "Easy",
    description: "Write a function that reverses a string. The input is given as an array of characters.",
    example: "Input: ['h', 'e', 'l', 'l', 'o']\nOutput: ['o', 'l', 'l', 'e', 'h']"
  },
  {
    title: "Contains Duplicate",
    difficulty: "Easy",
    description: "Given an integer array, return true if any value appears at least twice, otherwise return false.",
    example: "Input: [1, 2, 3, 1]\nOutput: true"
  }
];

const today = new Date();
const problem = problems[Math.floor((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000)) % problems.length];

document.getElementById("problemTitle").textContent = problem.title;
document.getElementById("difficulty").textContent = problem.difficulty;
document.getElementById("problemDescription").textContent = problem.description;
document.getElementById("exampleText").textContent = problem.example;

document.getElementById("sendButton").addEventListener("click", () => {
  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const status = document.getElementById("status");

  if (!name || !email) {
    status.textContent = "Please enter both your name and email address.";
    status.style.color = "#ffbd78";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = "Please enter a valid email address.";
    status.style.color = "#ffbd78";
    return;
  }

  status.textContent = `Demo successful! Today's "${problem.title}" problem is ready for ${name} (${email}). No real email was sent.`;
  status.style.color = "#6cf0c8";
});
