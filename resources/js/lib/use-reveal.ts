import { useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';

/** The most children in one group that get a growing delay; later ones share the last delay. */
const MAX_STAGGER_STEPS = 6;
const STAGGER_STEP_MS = 90;

/**
 * Animates elements in as they scroll into view. Inside the returned ref's element, mark an
 * element with `data-reveal` (optionally `="left"`, `"right"` or `"zoom"`), or mark a list or
 * grid with `data-reveal-stagger` to bring its children in one after another.
 *
 * Content stays visible without JavaScript and for visitors who prefer reduced motion: the
 * hidden starting state only applies once this hook adds `reveal-ready` to the root.
 */
export function useReveal<T extends HTMLElement>(): RefObject<T | null> {
    const rootRef = useRef<T>(null);

    useLayoutEffect(() => {
        const root = rootRef.current;

        if (
            !root ||
            !('IntersectionObserver' in window) ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const targets = Array.from(
            root.querySelectorAll<HTMLElement>('[data-reveal]'),
        );

        root.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach(
            (group) => {
                Array.from(group.children).forEach((child, index) => {
                    if (child instanceof HTMLElement) {
                        child.style.setProperty(
                            '--reveal-delay',
                            `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_STEP_MS}ms`,
                        );
                        targets.push(child);
                    }
                });
            },
        );

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        (entry.target as HTMLElement).dataset.revealed = '';
                        observer.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
        );

        root.classList.add('reveal-ready');
        targets.forEach((target) => observer.observe(target));

        return () => {
            observer.disconnect();
            root.classList.remove('reveal-ready');
        };
    }, []);

    return rootRef;
}
