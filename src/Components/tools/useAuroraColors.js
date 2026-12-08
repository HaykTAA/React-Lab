import { useEffect, useState } from "react";

const toRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const toHex = c => "#" + c.map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => {
    const A = toRgb(a), B = toRgb(b);
    return toHex(A.map((v, i) => v + (B[i] - v) * t));
};
const sample = (palette, p) => {
    const x = (((p % 1) + 1) % 1) * palette.length;
    const i = Math.floor(x);
    return mix(palette[i], palette[(i + 1) % palette.length], x - i);
};

export const useAuroraColors = (palette, period = 24000) => {
    const [stops, setStops] = useState(() => [0, 0.1, 0.2].map(o => sample(palette, o)));

    useEffect(() => {
        const start = performance.now();
        const id = setInterval(() => {
            const p = ((performance.now() - start) % period) / period;
            setStops([0, 0.1, 0.2].map(o => sample(palette, p + o)));
        }, 50);
        return () => clearInterval(id);
    }, [palette, period]);

    return stops;
};

export const useIsDark = () => {
    const get = () => document.documentElement.classList.contains("dark");
    const [dark, setDark] = useState(get);
    useEffect(() => {
        const obs = new MutationObserver(() => setDark(get()));
        obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
        return () => obs.disconnect();
    }, []);
    return dark;
};