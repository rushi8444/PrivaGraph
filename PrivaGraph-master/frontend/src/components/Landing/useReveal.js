import { useEffect } from 'react';

/** Adds `is-visible` to every `.reveal` element once it scrolls into view. */
export default function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll('.landing-page .reveal');
        if (!('IntersectionObserver' in window)) {
            els.forEach((el) => el.classList.add('is-visible'));
            return undefined;
        }
        const io = new IntersectionObserver(
            (entries) => entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            }),
            { threshold: 0.15 }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);
}