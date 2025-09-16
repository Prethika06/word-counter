// Function to count words, characters, sentences, and paragraphs
const countWords = () => {
  const textarea = document.getElementById("words");
  const str = textarea.value.trim();

  // Count words
  const words = str === "" ? 0 : (str.match(/\b\w+\b/g) || []).length;

  // Count characters
  const chars = str.length;

  // Count sentences
  const sentences =
    str === "" ? 0 : str.split(/[.!?]+/).filter((s) => s.trim() !== "").length;

  // Count paragraphs
  const paragraphs =
    str === "" ? 0 : str.split(/\n+/).filter((p) => p.trim() !== "").length;

  // Reading time (~200 words per minute)
  let readingTime = (words / 200).toFixed(2);

  // Update result fields
  document.getElementById("wordCount").innerText = `${words} words`;
  document.getElementById("charCount").innerText = `${chars} characters`;
  document.getElementById("sentenceCount").innerText = `${sentences} sentences`;
  document.getElementById(
    "paragraphCount"
  ).innerText = `${paragraphs} paragraphs`;
  document.getElementById("reading-time").innerText = `~${readingTime} min`;
};

// Event listeners

// Update counts when user types
const textarea = document.getElementById("words");
textarea.addEventListener("input", countWords);

// Clear textarea when button is clicked
const clearBtn = document.getElementById("clearBtn");
clearBtn.addEventListener("click", () => {
  textarea.value = "";
  countWords();
  textarea.focus();
});

// Run once on page load
countWords();

// Toggle light/dark theme
const themeToggle = document.getElementById("themeToggle");
const body = document.body;
themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode"); // toggles the class

  if (body.classList.contains("light-mode")) {
    themeToggle.innerText = "Dark Mode";
  } else {
    themeToggle.innerText = "Light Mode";
  }
});
