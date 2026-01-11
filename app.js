function updateClock() {
    var now = new Date();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var seconds = now.getSeconds();
    var ampm = hours >= 12 ? "PM" : "AM";

    if (hours > 12) {
        hours = hours - 12;
    }
    if (hours == 0) {
        hours = 12;
    }

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    var timeString = hours + ":" + minutes;
    
    if(document.getElementById("hours-mins")) {
        document.getElementById("hours-mins").innerHTML = timeString;
    }
    if(document.getElementById("ampm")) {
        document.getElementById("ampm").innerHTML = ampm;
    }
    if(document.getElementById("clock")) {
        document.getElementById("clock").innerHTML = timeString + ":" + seconds;
    }
}

setInterval(updateClock, 1000);
updateClock();