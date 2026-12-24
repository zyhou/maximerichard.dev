const REACH = { x: 13, y: 9 };

/** Makes the eyes of Esc follow the pointer, unless the visitor asked for less motion. */
export function followPointer(root: string) {
    const gaze = document.querySelector<SVGGElement>(`${root} .esc-gaze`);
    if (!gaze || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;

    const look = (pointer: { x: number; y: number }) => {
        const box = gaze.getBoundingClientRect();
        const dx = pointer.x - (box.left + box.width / 2);
        const dy = pointer.y - (box.top + box.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const strength = Math.min(dist / 280, 1);
        gaze.style.transform = `translate(${(dx / dist) * strength * REACH.x}px, ${(dy / dist) * strength * REACH.y}px)`;
    };

    window.addEventListener(
        'pointermove',
        (event) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => look({ x: event.clientX, y: event.clientY }));
        },
        { passive: true },
    );

    document.documentElement.addEventListener('pointerleave', () => {
        cancelAnimationFrame(frame);
        gaze.style.transform = '';
    });
}
