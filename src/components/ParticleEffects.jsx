import { useEffect, useRef } from "react";
import "../styles/particles.css";

const BLOOD_COLORS = ["#8b0000", "#a30000", "#c1121f", "#6a0000", "#e63946"];

function makeDrop(width, height) {
    const size = 2 + Math.random() * 5;
    return {
        x: Math.random() * width,
        y: -10 - Math.random() * 40,
        size,
        vy: 2 + Math.random() * 6,
        drift: (Math.random() - 0.5) * 2,
        gravity: 0.18 + Math.random() * 0.12,
        color: BLOOD_COLORS[Math.floor(Math.random() * BLOOD_COLORS.length)],
        opacity: 0.35 + Math.random() * 0.5,
        life: 0,
        maxLife: 200 + Math.random() * 120
    };
}

function ParticleEffects({ trigger = 0, density = 1, className = "" }) {
    const canvasRef = useRef(null);
    const dropsRef = useRef([]);
    const rafRef = useRef(null);
    const sizeRef = useRef({ width: 0, height: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        sizeRef.current = { width: window.innerWidth, height: window.innerHeight };
        canvas.width = sizeRef.current.width;
        canvas.height = sizeRef.current.height;

        const resize = () => {
            sizeRef.current = { width: window.innerWidth, height: window.innerHeight };
            canvas.width = sizeRef.current.width;
            canvas.height = sizeRef.current.height;
        };
        window.addEventListener("resize", resize);
        return () => {
            window.removeEventListener("resize", resize);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    useEffect(() => {
        if (trigger === 0) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const { width, height } = sizeRef.current;

        const amount = Math.min(70, Math.round(28 * density) + 12);
        for (let i = 0; i < amount; i++) dropsRef.current.push(makeDrop(width, height));

        if (rafRef.current) return;

        const tick = () => {
            const { width: w, height: h } = sizeRef.current;
            const drops = dropsRef.current;
            ctx.clearRect(0, 0, w, h);
            for (let i = drops.length - 1; i >= 0; i--) {
                const d = drops[i];
                d.life += 1;
                d.vy += d.gravity;
                d.y += d.vy;
                d.x += d.drift;
                ctx.globalAlpha = d.opacity;
                ctx.fillStyle = d.color;
                ctx.beginPath();
                ctx.ellipse(d.x, d.y, d.size, d.size * (1 + Math.min(d.vy * 0.4, 3)), 0, 0, Math.PI * 2);
                ctx.fill();
                if (d.life > d.maxLife || d.y > h + 20) drops.splice(i, 1);
            }
            ctx.globalAlpha = 1;
            if (drops.length > 0) {
                rafRef.current = requestAnimationFrame(tick);
            } else {
                ctx.clearRect(0, 0, w, h);
                rafRef.current = null;
            }
        };
        rafRef.current = requestAnimationFrame(tick);
    }, [trigger, density]);

    return (
        <canvas
            ref={canvasRef}
            className={`particle-canvas ${className}`.trim()}
            aria-hidden="true"
        />
    );
}

export default ParticleEffects;