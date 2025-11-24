


function runClock() {
    let now = new Date();


    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();


    let hourDeg = (hours % 12) * 30 + minutes * 0.5;
    let minDeg = minutes * 6 + seconds * 0.1;
    let secDeg = seconds * 6;

    document.querySelector(".hour").style.transform = `rotate(${hourDeg - 90}deg)`;

    document.querySelector(".minute").style.transform = `rotate(${minDeg - 90}deg)`;

    document.querySelector(".second").style.transform = `rotate(${secDeg - 90}deg)`;
}

setInterval(runClock, 1000);
runClock();





function goPage(url){
    document.getElementById("loader").style.display = "block";
    setTimeout(() => {
        window.location.href = url;
    }, 700);
}











// =====================calendar==========================

