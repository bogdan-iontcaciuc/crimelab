import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/cases.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
const AI_URL = import.meta.env.VITE_AI_URL || "http://localhost:3002";

export default function Cases() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function generate(difficulty) {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(`${AI_URL}/api/generate-case`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ difficulty })
            });
            if (!res.ok) throw new Error("Generare eșuată");
            const data = await res.json();

            const caseRes = await fetch(`${API_URL}/cases`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: data.title,
                    description: data.description,
                    location: data.location,
                    victim: data.victim,
                    difficulty: data.difficulty || difficulty
                })
            });
            const newCase = await caseRes.json();
            const caseId = String(newCase.id);

            await Promise.all([
                ...data.evidence.map((e) => fetch(`${API_URL}/evidence`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ...e, caseId })
                })),
                ...data.suspects.map((s) => fetch(`${API_URL}/suspects`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ...s, caseId })
                })),
                ...data.timeline.map((t) => fetch(`${API_URL}/timeline`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ...t, caseId })
                }))
            ]);

            await fetch(`${AI_URL}/api/register-solution`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ caseId, solutionSuspectId: data.solutionSuspectId })
            });

            navigate(`/investigation/${caseId}`);
        } catch (e) {
            setError("Generarea a eșuat. Verifică serverele.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="cases-page">
            <div className="cases-container">
                <h1 style={{ textAlign: "center" }}>Alege dificultatea</h1>
                <p style={{ textAlign: "center", opacity: 0.8 }}>Generează un caz nou în funcție de dificultate.</p>
                {error && <p>{error}</p>}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, marginTop: 32, maxWidth: 900, margin: "32px auto 0" }}>
                    {[
                        { label: "Usor", color: "#22c55e", desc: "Cazuri simple, indicii clare, puțini suspecți." },
                        { label: "Mediu", color: "#eab308", desc: "Intrigi moderate, mai multe probe și alibiuri." },
                        { label: "Greu", color: "#ef4444", desc: "Cazuri complexe, multe contradicții și suspecți." }
                    ].map(({ label, color, desc }) => (
                        <button
                            key={label}
                            disabled={loading}
                            onClick={() => generate(label)}
                            onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = color; e.currentTarget.style.color = "#fff"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = color; }}
                            style={{
                                padding: "32px 24px",
                                minHeight: 160,
                                fontSize: 22,
                                fontWeight: 700,
                                borderRadius: 16,
                                border: `2px solid ${color}`,
                                background: "transparent",
                                color,
                                cursor: loading ? "not-allowed" : "pointer",
                                opacity: loading ? 0.6 : 1,
                                transition: "all 0.2s ease",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 12
                            }}
                        >
                            <span>{label}</span>
                            <span style={{ fontSize: 14, fontWeight: 400, opacity: 0.9 }}>{desc}</span>
                        </button>
                    ))}
                </div>
                {loading && <p>Se generează...</p>}
            </div>
        </div>
    );
}
