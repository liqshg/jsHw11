// 1

let minutes = 60
const time1 = document.getElementById("time1")
const message = document.getElementById("message")

const timer1 = setInterval(() => {
    minutes -= 1;
    time1.textContent = `${minutes} min`

    if (minutes === 30) {
        message.textContent = 'Less than a half of the time is left'
    }
    if (minutes === 0) {
        clearInterval(timer1)
    }
}, 60000)



// 2

const time2 = document.getElementById("time2")
const btn = document.getElementById("btn")
const box = document.getElementById("box")

let milliseconds = 30000

const timer2 = setInterval(() => {
    btn.disabled = true
    milliseconds -= 1
    time2.textContent = `${milliseconds} ms`

    if (milliseconds === 10000) {
        box.style.display = "flex"
    }
    if (milliseconds <= 0) {
        clearInterval(timer2)
        btn.disabled = false
    }

}, 1)