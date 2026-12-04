let audioCtx = null;
let ambient = null;

function getContext() {
    if (typeof window === "undefined") return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
}

function noiseBuffer(ctx, seconds) {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.5;
    }
    return buffer;
}

export function startAmbient() {
    const ctx = getContext();
    if (!ctx || ambient) return;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    master.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 3);

    const nodes = [];

    // Low ominous drone (detuned low oscillators)
    [55, 55.4, 82.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i === 2 ? "triangle" : "sine";
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = i === 2 ? 0.12 : 0.3;
        osc.connect(g).connect(master);
        osc.start();
        nodes.push(osc);
    });

    // Slow filtered noise wind
    const wind = ctx.createBufferSource();
    wind.buffer = noiseBuffer(ctx, 4);
    wind.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "lowpass";
    windFilter.frequency.value = 420;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.25;
    wind.connect(windFilter).connect(windGain).connect(master);
    wind.start();
    nodes.push(wind);

    // Slow LFO modulating the wind filter for movement
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain).connect(windFilter.frequency);
    lfo.start();
    nodes.push(lfo);

    // Distant high shimmer
    const shimmer = ctx.createOscillator();
    shimmer.type = "sine";
    shimmer.frequency.value = 1244;
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.015;
    const shimmerLfo = ctx.createOscillator();
    shimmerLfo.frequency.value = 0.11;
    const shimmerLfoGain = ctx.createGain();
    shimmerLfoGain.gain.value = 0.012;
    shimmerLfo.connect(shimmerLfoGain).connect(shimmerGain.gain);
    shimmer.connect(shimmerGain).connect(master);
    shimmer.start();
    shimmerLfo.start();
    nodes.push(shimmer, shimmerLfo);

    ambient = { master, nodes };
}

export function stopAmbient() {
    if (!ambient || !audioCtx) return;
    const { master, nodes } = ambient;
    const now = audioCtx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 1);
    nodes.forEach((node) => {
        try { node.stop(now + 1.1); } catch { /* already stopped */ }
    });
    ambient = null;
}