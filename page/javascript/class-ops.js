// Expands / collapses a project description. Cards whose text already fits don't get the toggle at all.
function toggleDescription(button) {
    const card = button.closest('.c-project');
    const open = card.classList.toggle('is-open');
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? button.dataset.less : button.dataset.more;
}

function hideUnneededToggles() {
    document.querySelectorAll('.c-project').forEach((card) => {
        if (card.classList.contains('is-open')) return;
        const desc = card.querySelector('.c-project-desc');
        // Cards inside the closed "older projects" box have no size yet; check them when it opens.
        if (desc.clientHeight === 0) return;
        card.querySelector('.c-project-toggle').hidden = desc.scrollHeight <= desc.clientHeight + 1;
    });
}

hideUnneededToggles();
document.querySelectorAll('.c-project-more').forEach((d) => d.addEventListener('toggle', hideUnneededToggles));
window.addEventListener('resize', hideUnneededToggles);
