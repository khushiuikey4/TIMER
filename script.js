let dTime = document.querySelector(".displayTime");
let [seconds, minutes, hours] = [0, 0, 0];

let stopButton = document.querySelector(".stop");
let playButton = document.querySelector(".play");
let resetButton = document.querySelector(".reset");

let timer = null;
let stop = () => {
    if (timer) {
        clearInterval(timer);
    }
    timer = null;
}
let play = () => {
    if (timer != null) return;
    timer = setInterval(() => {
        seconds++;
        if (seconds == 60) {
            seconds = 0;
            minutes++;
            if (minutes == 60) {
                minutes = 0;
                hours++;
            }
        }
        let s = (seconds < 10) ? "0" + seconds : seconds;
        let m = (minutes < 10) ? "0" + minutes : minutes;
        let h = (hours < 10) ? "0" + hours : hours;
        dTime.innerHTML = `${h}:${m}:${s}`;
    }, 1000)
}
let reset = () => {
    clearInterval(timer);
    timer = null;
    seconds = 0, minutes = 0, hours = 0;
    dTime.innerHTML = `00:00:00`;

}

stopButton.addEventListener("click", stop);
playButton.addEventListener("click", play);
resetButton.addEventListener("click", reset);