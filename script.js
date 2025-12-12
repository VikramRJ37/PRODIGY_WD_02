let hours = 0, minutes = 0, seconds = 0;
let interval = null;
let running = false;

function startStop() {
    if (!running) {
        interval = setInterval(updateTime, 1000);
        document.getElementById("startBtn").innerText = "Pause";
        running = true;
    } else {
        clearInterval(interval);
        document.getElementById("startBtn").innerText = "Start";
        running = false;
    }
}
function updateTime() {
    seconds++;

    if (seconds == 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes == 60) {
        minutes = 0;
        hours++;
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("display").innerText = `${h}:${m}:${s}`;
}

function reset() {
    clearInterval(interval);
    hours = minutes = seconds = 0;
    document.getElementById("display").innerText = "00:00:00";
    document.getElementById("startBtn").innerText = "Start";
    running = false;
    document.getElementById("laps").innerHTML = "";
}

function recordLap() {
    if (!running) return;

    const lapTime = document.getElementById("display").innerText;
    const li = document.createElement("li");
    li.innerText = `Lap: ${lapTime}`;
    document.getElementById("laps").appendChild(li);
}
