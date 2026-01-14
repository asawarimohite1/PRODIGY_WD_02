let startTime;
let elapsedTime = 0;
let timerInterval;

// Start stopwatch
function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 100);
}

// Pause stopwatch
function pause() {
    clearInterval(timerInterval);
}

// Reset stopwatch
function reset() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    document.getElementById("display").innerHTML = "00:00:00";
    document.getElementById("laps").innerHTML = "";
}

// Update time display
function updateTime() {
    elapsedTime = Date.now() - startTime;

    let milliseconds = Math.floor((elapsedTime % 1000) / 10);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);

    document.getElementById("display").innerHTML =
        `${format(minutes)}:${format(seconds)}:${format(milliseconds)}`;
}

// Add lap
function lap() {
    let lapTime = document.getElementById("display").innerHTML;
    let li = document.createElement("li");
    li.innerText = lapTime;
    document.getElementById("laps").appendChild(li);
}

// Format time
function format(time) {
    return time < 10 ? "0" + time : time;
}
