const slideshow = document.querySelector(".slideshow");

let scrollAmount = 0;

function autoScroll() {

    scrollAmount += 1;

    slideshow.style.transform =
        `translateX(-${scrollAmount}px)`;

    if (scrollAmount >= 1400) {

        scrollAmount = 0;

    }

}

setInterval(autoScroll, 20);