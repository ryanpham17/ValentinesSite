// Handle pointer input and animate No while keeping it inside the visible screen.
import { useEffect, useRef } from 'react';
import { constrainedPosition, randomPosition, translate } from '../utils/buttonPosition.js';

const MOVE_DURATION_MS = 500;

// Pinch zoom can make the visible screen smaller than a normal button.
function measureButton(button) {
    const viewport = window.visualViewport;
    if (viewport) {
        button.style.maxWidth = `${viewport.width * 0.8}px`;
        button.style.maxHeight = `${viewport.height * 0.8}px`;
    }
    return button.getBoundingClientRect();
}

export default function NoButton({ yesButtonRef }) {
    // Refs keep track of the real button and its animation between renders.
    const buttonRef = useRef(null);
    const animationRef = useRef(null);

    function moveButton() {
        const button = buttonRef.current;
        // Measure before changing position or cancelling the previous move.
        // This lets the first hover and quick repeat taps start where No is visible.
        const start = measureButton(button);
        const yes = yesButtonRef.current.getBoundingClientRect();
        animationRef.current?.cancel();

        button.classList.add('moving');
        button.style.transform = randomPosition(start, yes);
        animationRef.current = button.animate(
            [
                { transform: translate(start.left, start.top) },
                { transform: button.style.transform },
            ],
            { duration: MOVE_DURATION_MS, easing: 'ease' },
        );
    }

    useEffect(() => {
        const viewport = window.visualViewport;

        function keepInView() {
            // Until the first move, CSS positions No beside Yes.
            if (!animationRef.current) return;

            const button = buttonRef.current;
            const current = measureButton(button);
            const yes = yesButtonRef.current.getBoundingClientRect();
            animationRef.current.cancel();
            button.style.transform = constrainedPosition(current, yes);
        }

        window.addEventListener('resize', keepInView);
        viewport?.addEventListener('resize', keepInView);
        viewport?.addEventListener('scroll', keepInView);

        // React runs this cleanup when the button leaves the page.
        return () => {
            window.removeEventListener('resize', keepInView);
            viewport?.removeEventListener('resize', keepInView);
            viewport?.removeEventListener('scroll', keepInView);
            animationRef.current?.cancel();
        };
    }, [yesButtonRef]);

    // Pointer events work with both mouse hover and a finger touching the screen.
    return (
        <button type="button" className="btn" ref={buttonRef} onPointerEnter={moveButton}>
            NO
        </button>
    );
}
