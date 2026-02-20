const hourArrow = document.querySelector(".h"),
    minuteArrow = document.querySelector(".m"),
    secArrow = document.querySelector(".s"),
    hourNum = document.querySelector(".hours"),
    minuteNum = document.querySelector(".minutes");

function clock() {
    let time = new Date(),
        hour = time.getHours(),
        minute = time.getMinutes(),
        second = time.getSeconds();

    hourArrow.style = `transform: rotate(${hour * 30}deg)`;
    minuteArrow.style = `transform: rotate(${minute * 6}deg)`;
    secArrow.style = `transform: rotate(${second * 6}deg)`;

    hourNum.innerHTML = hour < 10 ? "0" + hour : hour;
    minuteNum.innerHTML = minute < 10 ? "0" + minute : minute;

    setTimeout(() => {
        clock();
    }, 1000);
}

clock();

const tabsItem = document.querySelectorAll(".tabsItem"),
    tabsContentItem = document.querySelectorAll(".tabsContentItem");

tabsItem.forEach((call, i) => {
    tabsItem[i].addEventListener('click', () => {
        tabsItem.forEach((item, j) => {
            item.classList.remove('active');
            tabsContentItem[j].classList.remove('active');
        });
        call.classList.add('active');
        tabsContentItem[i].classList.add('active');
    });
});





const stopwatch__hours = document.querySelector(".stopwatch__hours"),
    stopwatch__minutes = document.querySelector(".stopwatch__minutes"),
    stopwatch__seconds = document.querySelector(".stopwatch__seconds"),
    stopwatch__btn = document.querySelector(".stopwatch__btn")

const stopwatch__indicator = document.querySelector(".tabsLink__span");

let second = 0
let minute = 0
let hour = 0
let middle = null
let timer = false

function stopWatch() {
    if (timer == false) {
        return
    }
    second++

    if (second === 60) {
        second = 0
        minute++

    }
    if (minute === 60) {
        minute = 0
        hour++
    }

    stopwatch__seconds.innerHTML = second,
        stopwatch__minutes.innerHTML = minute,
        stopwatch__hours.innerHTML = hour
    middle = setTimeout(() => {
        stopWatch()
    }, 1000);


}
stopwatch__btn.addEventListener('click', () => {
    const state = stopwatch__btn.innerHTML.trim().toLowerCase();

    if (state === 'start') {
        timer = true;
        stopWatch();
        stopwatch__btn.innerHTML = 'stop';

        stopwatch__indicator.classList.add("active");

    } else if (state === 'stop') {
        timer = false;
        clearTimeout(middle);
        stopwatch__btn.innerHTML = 'reset';
        stopwatch__indicator.classList.add("active_clear");



    } else if (state === 'reset') {
        timer = false;
        clearTimeout(middle);

        second = 0;
        minute = 0;
        hour = 0;

        stopwatch__seconds.innerHTML = 0;
        stopwatch__minutes.innerHTML = 0;
        stopwatch__hours.innerHTML = 0;
        stopwatch__btn.innerHTML = "start";

        stopwatch__indicator.classList.remove("active_clear");
        stopwatch__indicator.classList.remove("active");
    }
});