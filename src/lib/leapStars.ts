/** Where the feet of Esc are across his drawing, from 0 (left) to 1 (right). */
const FEET = 0.62;

/** Half of the `band-leap` animation in BandRunner.astro: he takes off this long before a star reaches his feet. */
const RISE = 360;

/**
 * Makes Esc jump over each star of the scrolling band. The words have different widths, so the stars come at an
 * uneven pace that CSS alone cannot follow. Positions are measured again before each jump, which covers resizes and
 * late fonts.
 */
export function leapStars() {
    const runner = document.querySelector('.band-runner');
    const track = document.querySelector('.ticker__track');
    const list = track?.firstElementChild;
    const duration = track?.getAnimations()[0]?.effect?.getComputedTiming().duration;
    if (!runner || !track || !list || typeof duration !== 'number') return;

    const stars = [...track.querySelectorAll('.star')];

    const waitForNextStar = () => {
        const { left, width } = runner.getBoundingClientRect();
        const feet = left + width * FEET;
        const speed = list.getBoundingClientRect().width / duration;
        const delays = stars
            .map((star) => {
                const box = star.getBoundingClientRect();
                return (box.left + box.width / 2 - feet) / speed - RISE;
            })
            .filter((delay) => delay > 0);

        window.setTimeout(() => runner.classList.add('is-leaping'), Math.min(...delays));
    };

    runner.addEventListener('animationend', () => {
        runner.classList.remove('is-leaping');
        waitForNextStar();
    });

    waitForNextStar();
}
