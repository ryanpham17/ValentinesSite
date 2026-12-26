const noButton = document.getElementById('noButton');
const yesButton = document.getElementById('yesButton');
let movement;

// Pinch zoom can make the visible area smaller than a normal CSS button.
function fitButton() {
    const viewport = window.visualViewport;
    if (!viewport) return;
    noButton.style.maxWidth = `${viewport.width * 0.8}px`;
    noButton.style.maxHeight = `${viewport.height * 0.8}px`;
}

function movementBounds(button) {
    const viewport = window.visualViewport;
    const roomX = Math.max(0, (viewport?.width ?? innerWidth) - button.width);
    const roomY = Math.max(0, (viewport?.height ?? innerHeight) - button.height);
    const inset = Math.min(12, roomX * 0.1, roomY * 0.1);
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    return {
        left: left + inset,
        right: left + roomX - inset,
        top: top + inset,
        bottom: top + roomY - inset
    };
}

function translate(x, y) {
    return `translate(${x}px, ${y}px)`;
}

function overlapsYes(x, y, button, yes) {
    return x < yes.right && x + button.width > yes.left &&
        y < yes.bottom && y + button.height > yes.top;
}

function destination(start) {
    const { left, right, top, bottom } = movementBounds(start);
    const yes = yesButton.getBoundingClientRect();
    const minDistance = Math.min(100, Math.max(right - left, bottom - top) / 3);
    for (let attempt = 0; attempt < 12; attempt++) {
        const x = left + Math.random() * (right - left);
        const y = top + Math.random() * (bottom - top);
        if (!overlapsYes(x, y, start, yes) &&
            Math.hypot(x - start.left, y - start.top) >= minDistance) {
            return translate(x, y);
        }
    }
    // Yes sits left of center, so the right edge is free even on small screens.
    return translate(right, start.top - top > bottom - start.top ? top : bottom);
}

function moveButton() {
    // Read the visible position before leaving the grid or interrupting a move.
    fitButton();
    const start = noButton.getBoundingClientRect();
    movement?.cancel();
    noButton.classList.add('moving');
    noButton.style.transform = destination(start);
    movement = noButton.animate([
        { transform: translate(start.left, start.top) },
        { transform: noButton.style.transform }
    ], { duration: 500, easing: 'ease' });
}

function keepInView() {
    if (!movement) return;
    fitButton();
    const current = noButton.getBoundingClientRect();
    const { left, right, top, bottom } = movementBounds(current);
    let x = Math.max(left, Math.min(current.left, right));
    const y = Math.max(top, Math.min(current.top, bottom));
    if (overlapsYes(x, y, current, yesButton.getBoundingClientRect())) x = right;
    movement.cancel();
    noButton.style.transform = translate(x, y);
}

noButton.addEventListener('pointerenter', moveButton);
window.addEventListener('resize', keepInView);
window.visualViewport?.addEventListener('resize', keepInView);
window.visualViewport?.addEventListener('scroll', keepInView);
