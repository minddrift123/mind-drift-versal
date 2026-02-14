document.addEventListener("DOMContentLoaded", function() {
    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }
});
// Navigation
function goLogin() {
    window.location.href = "login.html";
}

// Login Function
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username && password) {
        localStorage.setItem("user", username);
        window.location.href = "dashboard.html";
    } else {
        alert("Please enter username and password");
    }
}

// Logout
function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}

// Focus Session
function startFocus() {
    document.getElementById("status").innerText =
        "🔥 Focus Session Started! Stay Productive!";
}
let time = 4 * 60; // 4 minutes in seconds
let timerInterval;

// Format Time (MM:SS)
function updateDisplay() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    document.getElementById("timer").innerText =
        minutes + ":" + seconds;
}

// Start Timer
function startTimer() {

    if (timerInterval) return; // Prevent multiple intervals

    document.getElementById("status").innerText =
        "🔥 Focus Session Running...";

    timerInterval = setInterval(() => {

        if (time > 0) {
            time--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;

            document.getElementById("status").innerText =
            "Focus Session Completed ";
        }

    }, 1000);
}

// Pause Timer
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    document.getElementById("status").innerText =
        " Focus Paused";
}

// Reset Timer
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    time = 25 * 60;
    updateDisplay();

    document.getElementById("status").innerText =
    "Timer Reset";
}
//update score
function updateScore() {

    document.getElementById("score").innerText = score;

    if (score <= 20) {
        document.getElementById("level").innerText = "😴 Low Focus Level";
    } 
    else if (score <= 60) {
        document.getElementById("level").innerText = "👍 Good Productivity";
    } 
    else {
        document.getElementById("level").innerText = "🔥 Deep Work Mode Activated!";
    }

    localStorage.setItem("score", score);
    generateSuggestion();   
}
function generateSuggestion() {

    let suggestion = "";
    let currentHour = new Date().getHours();

    if (score <= 20) {
        suggestion = "Try shorter 15-minute focus sessions to build momentum.";
    } 
    else if (score <= 60) {
        suggestion = "You're doing well! Try reducing distractions for deeper work.";
    } 
    else {
        suggestion = "Excellent productivity! Consider tackling high-priority tasks now.";
    }

    // Time-based intelligence
    if (currentHour >= 22 || currentHour < 6) {
        suggestion += " ⚠ You are working late. Make sure to rest properly.";
    }

    document.getElementById("aiSuggestion").innerText = suggestion;
}
// Initialize display on page load
updateDisplay();
updateScore();
generateSuggestion();