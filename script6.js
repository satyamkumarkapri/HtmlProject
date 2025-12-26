function generateGreeting() {
  const name = document.getElementById("nameInput").value.trim();
  const mood = document.getElementById("moodInput").value;
  const output = document.getElementById("greetingMessage");

  if (!name || !mood) {
    output.textContent = "Please enter your name and mood!";
    output.classList.add("show");
    return;
  }

  // ------------------------------
  // Time-Based Greeting Logic
  // ------------------------------
  const hour = new Date().getHours();
  let timeGreeting = "";

  if (hour < 12) {
    timeGreeting = "Good Morning ☀️";
  } else if (hour < 17) {
    timeGreeting = "Good Afternoon 🌤️";
  } else {
    timeGreeting = "Good Evening 🌙";
  }

  // ------------------------------
  // Mood-Based Messages
  // ------------------------------
  let moodMessage = "";

  switch (mood) {
    case "happy":
      moodMessage = "It's great to see you smiling 😊";
      break;
    case "sad":
      moodMessage = "Don't worry, better days are coming ❤️";
      break;
    case "excited":
      moodMessage = "Your energy is contagious! ⚡";
      break;
    case "tired":
      moodMessage = "Take a little rest, you deserve it 😴";
      break;
    default:
      moodMessage = "";
  }

  // Final message
  output.textContent = `${timeGreeting}, ${name}! ${moodMessage}`;

  // Trigger the animation
  output.classList.remove("hidden");
  output.classList.add("show");
}
