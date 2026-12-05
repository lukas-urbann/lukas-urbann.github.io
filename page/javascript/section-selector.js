// Highlights the nav link of the section currently on screen.
const sections = Array.from(document.getElementsByClassName('section-content'));
const navLi = Array.from(document.getElementsByClassName('nav-li'));

let activeIndex = -1;

function updateActive() {
    let index = 0;
    sections.forEach((sec, i) => {
        if (sec.getBoundingClientRect().top <= window.innerHeight / 3) index = i;
    });
    // At the very bottom the last section may be too short to reach the top third.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) index = sections.length - 1;
    if (index === activeIndex) return;
    if (navLi[activeIndex]) navLi[activeIndex].classList.remove('active-btn');
    activeIndex = index;
    navLi[activeIndex].classList.add('active-btn');
}

updateActive();
window.addEventListener('scroll', updateActive, { passive: true });
