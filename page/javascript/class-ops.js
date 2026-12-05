// Expands / collapses the text panel of one project card. Cards whose text already fits do not get the toggle at all.
function toggleDescription(button) {
    const card = button.closest('.c-project');
    // The open panel leaves the layout flow, so pin the card at its closed height first.
    if (!card.classList.contains('is-open')) card.style.minHeight = card.offsetHeight + 'px';
    const open = card.classList.toggle('is-open');
    if (!open) card.style.minHeight = '';
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? button.dataset.less : button.dataset.more;
}

function hideUnneededToggles() {
    document.querySelectorAll('.c-project').forEach((card) => {
        if (card.classList.contains('is-open')) return;
        const desc = card.querySelector('.c-project-desc');
        // Cards inside the closed "older projects" box have no size yet; check them when it opens.
        if (desc.clientHeight === 0) return;
        const needed = desc.scrollHeight > desc.clientHeight + 1;
        card.querySelector('.c-project-toggle').hidden = !needed;
        card.querySelector('.c-project-avail').hidden = needed;
    });
}

hideUnneededToggles();
document.querySelectorAll('.c-project-more').forEach((d) => d.addEventListener('toggle', hideUnneededToggles));
window.addEventListener('resize', () => {
    // Pinned heights go stale when the layout changes, so close any open card.
    document.querySelectorAll('.c-project.is-open').forEach((card) => toggleDescription(card.querySelector('.c-project-toggle')));
    hideUnneededToggles();
});
