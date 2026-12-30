// Calculate safe positions for No during movement, resizing and zooming.

// These limits apply to the top-left corner of No. Subtract its size so
// its right and bottom edges also stay inside the visible screen.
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

export function translate(x, y) {
    return `translate(${x}px, ${y}px)`;
}

function overlapsYes(x, y, button, yes) {
    return x < yes.right && x + button.width > yes.left &&
        y < yes.bottom && y + button.height > yes.top;
}

// Try several spots to find one far enough away that leaves Yes clickable.
export function randomPosition(start, yes) {
    const { left, right, top, bottom } = movementBounds(start);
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

// On rotation or zoom, keep the current position as much as possible.
export function constrainedPosition(current, yes) {
    const { left, right, top, bottom } = movementBounds(current);
    let x = Math.max(left, Math.min(current.left, right));
    const y = Math.max(top, Math.min(current.top, bottom));
    if (overlapsYes(x, y, current, yes)) x = right;
    return translate(x, y);
}
