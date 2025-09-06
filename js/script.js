function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  fetch("login.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `username=${username}&password=${password}`,
  })
    .then((res) => res.text())
    .then((data) => {
      if (data.trim() === "success") {
        localStorage.setItem("username", username);
        window.location.href = "home.html";
      } else {
        document.getElementById("login-error").textContent =
          "Invalid credentials!";
      }
    });
}

function saveMood() {
  let username = localStorage.getItem("username");
  let mood = document.getElementById("mood").value;
  let note = document.getElementById("note").value;

  fetch("save_mood.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `username=${username}&mood=${mood}&note=${note}`,
  })
    .then((res) => res.text())
    .then((data) => {
      if (data.trim() === "Saved") {
        document.getElementById("save-msg").textContent =
          "Mood saved successfully!";
        fetchMoods(); // 🔁 Reload moods after save
      } else {
        document.getElementById("save-msg").textContent = "Error saving mood.";
      }
    });
}

function fetchMoods() {
  fetch("fetch_moods.php")
    .then((res) => res.json())
    .then((data) => {
      const moodList = document.getElementById("mood-list");
      moodList.innerHTML = ""; // Clear old list

      if (data.status === "success") {
        data.data.forEach((entry) => {
          const card = document.createElement("div");
          card.className = "mood-card";
          card.innerHTML = `
            <p><strong>Mood:</strong> ${entry.mood}</p>
            <p><strong>Note:</strong> ${entry.note}</p>
            <p><small>${entry.created_at}</small></p>
          `;
          moodList.appendChild(card);
        });
      } else {
        moodList.innerHTML = "<p>No moods found.</p>";
      }
    });
}

// Optional: Fetch moods automatically on home page load
window.onload = function () {
  if (window.location.pathname.includes("home.html")) {
    fetchMoods();
  }
};
