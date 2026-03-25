import { useState, useEffect } from "react";

// ─── HOOK ─────────────────────────────────────────────────────────────────────
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

// ─── PROFILES ────────────────────────────────────────────────────────────────
const PROFILES = {
  V: {
    key: "V", label: "Visionnaire", icon: "◈", color: "#C9A84C", light: "#F5E6B8",
    tagline: "Vous inspirez et entraînez par votre vision",
    desc: "Vous avez le don de projeter les équipes vers un futur désirable. Vous communiquez avec enthousiasme, fédérez autour d'une ambition commune et donnez du sens au quotidien. Votre énergie est contagieuse et votre capacité à créer de l'adhésion est votre plus grand atout.",
    strengths: ["Inspiration & sens du collectif", "Communication émotionnelle forte", "Mobilisation dans le changement", "Vision long terme ambitieuse"],
    vigilance: ["Tendance à négliger l'opérationnel", "Impatience face à l'exécution", "Parfois déconnecté du terrain"],
    tags: ["Inspiration", "Innovation", "Vision"],
  },
  P: {
    key: "P", label: "Pragmatique", icon: "◉", color: "#C0392B", light: "#F5C6C2",
    tagline: "Vous obtenez des résultats par l'action directe",
    desc: "Vous êtes orienté résultats, rapide dans la décision et efficace dans l'exécution. En situation de crise ou d'urgence, vous prenez les commandes naturellement. Votre pragmatisme rassure les équipes et structure l'action dans les moments difficiles.",
    strengths: ["Prise de décision rapide", "Efficacité opérationnelle", "Résilience en situation de crise", "Sens des priorités aiguisé"],
    vigilance: ["Risque de court-circuiter les processus", "Peut manquer d'empathie sous pression", "Tendance à l'imposition"],
    tags: ["Action", "Résultats", "Décision"],
  },
  C: {
    key: "C", label: "Coach", icon: "◎", color: "#27756A", light: "#B8E0DA",
    tagline: "Vous faites grandir les talents autour de vous",
    desc: "Vous croyez profondément au potentiel de chaque collaborateur. Vous êtes à l'écoute, bienveillant et créez un environnement de confiance où chacun peut se développer. Vous construisez des leaders et laissez une empreinte durable dans les organisations.",
    strengths: ["Développement des talents", "Écoute active & empathie", "Création d'une culture de confiance", "Fidélisation des équipes"],
    vigilance: ["Difficulté à recadrer fermement", "Peut hésiter à trancher", "Risque de dépendance relationnelle"],
    tags: ["Développement", "Écoute", "Empathie"],
  },
  S: {
    key: "S", label: "Stratège", icon: "◇", color: "#2B5FAC", light: "#C2D4F5",
    tagline: "Vous sécurisez l'avenir par l'analyse",
    desc: "Vous anticipez, structurez et construisez des décisions solides. Votre rigueur est un atout majeur dans les environnements complexes où la précision est essentielle.",
    strengths: ["Analyse & anticipation des risques", "Construction d'organisations durables", "Rigueur décisionnelle", "Vision systémique"],
    vigilance: ["Peut paraître froid ou distant", "Risque de sur-analyser", "Communication trop factuelle"],
    tags: ["Analyse", "Planification", "Rigueur"],
  },
};

const QUESTIONS = [
  { q: "Votre équipe fait face à une crise imprévue. Votre premier réflexe ?", opts: [
    { t: "Réunir l'équipe et rappeler la vision pour garder le cap", p: "V" },
    { t: "Prendre les commandes immédiatement et décider vite", p: "P" },
    { t: "Écouter chacun pour comprendre l'impact humain", p: "C" },
    { t: "Analyser les causes profondes avant d'agir", p: "S" },
  ]},
  { q: "Un collaborateur doute de sa capacité à prendre un nouveau poste. Vous :", opts: [
    { t: "Lui peignez une image enthousiasmante de ce qu'il pourra accomplir", p: "V" },
    { t: "Lui fixez des objectifs clairs et attendez des résultats rapides", p: "P" },
    { t: "L'accompagnez pas à pas en valorisant chaque progrès", p: "C" },
    { t: "Établissez un plan de montée en compétences structuré", p: "S" },
  ]},
  { q: "Lors d'une réunion stratégique, votre contribution principale est :", opts: [
    { t: "Proposer une vision ambitieuse qui redonne de l'élan", p: "V" },
    { t: "Cadrer les décisions et orienter vers l'action concrète", p: "P" },
    { t: "Faciliter les échanges pour que chacun soit entendu", p: "C" },
    { t: "Apporter des données et anticiper les risques", p: "S" },
  ]},
  { q: "Un projet prend du retard. Vous commencez par :", opts: [
    { t: "Remotiver l'équipe en rappelant pourquoi ce projet compte", p: "V" },
    { t: "Identifier les blocages et reprendre le contrôle opérationnel", p: "P" },
    { t: "Échanger avec chaque membre sur ses difficultés vécues", p: "C" },
    { t: "Replanifier avec un diagnostic précis des causes", p: "S" },
  ]},
  { q: "Comment décrivez-vous votre façon de communiquer ?", opts: [
    { t: "Par des récits, des métaphores et des perspectives enthousiasmantes", p: "V" },
    { t: "Direct, concis et focalisé sur ce qu'il faut faire", p: "P" },
    { t: "À l'écoute, chaleureux et attentif aux ressentis", p: "C" },
    { t: "Structuré, avec des faits et des arguments solides", p: "S" },
  ]},
  { q: "Vous devez recruter un nouveau manager. Votre critère prioritaire :", opts: [
    { t: "Sa capacité à incarner une vision et à fédérer", p: "V" },
    { t: "Son orientation résultats et sa capacité à exécuter", p: "P" },
    { t: "Son intelligence émotionnelle et sa posture de développeur", p: "C" },
    { t: "Sa rigueur analytique et sa capacité à structurer", p: "S" },
  ]},
  { q: "Face à une décision difficile, vous avez tendance à :", opts: [
    { t: "Choisir ce qui est le plus aligné avec la vision long terme", p: "V" },
    { t: "Trancher rapidement avec les informations disponibles", p: "P" },
    { t: "Consulter largement pour une solution acceptable par tous", p: "C" },
    { t: "Modéliser les scénarios pour minimiser les risques", p: "S" },
  ]},
  { q: "En période de transformation majeure, votre rôle est :", opts: [
    { t: "Être l'étendard du changement, incarner la nouvelle direction", p: "V" },
    { t: "Gérer la transition opérationnelle et maintenir les résultats", p: "P" },
    { t: "Accompagner les équipes dans la confiance vers l'avenir", p: "C" },
    { t: "Construire la feuille de route et sécuriser les jalons", p: "S" },
  ]},
  { q: "Quel est le principal moteur de performance d'une équipe ?", opts: [
    { t: "Une vision claire et partagée qui donne du sens", p: "V" },
    { t: "Des objectifs ambitieux et un suivi rigoureux", p: "P" },
    { t: "Un climat de confiance où chacun exprime son potentiel", p: "C" },
    { t: "Des processus bien définis et une organisation optimisée", p: "S" },
  ]},
  { q: "Un collaborateur star envisage de quitter l'entreprise. Vous :", opts: [
    { t: "Lui parlez de l'impact qu'il peut avoir et de l'avenir que vous construisez", p: "V" },
    { t: "Négociez une contrepartie concrète pour le retenir", p: "P" },
    { t: "Prenez le temps de comprendre ses aspirations profondes", p: "C" },
    { t: "Évaluez les risques et construisez un plan de rétention", p: "S" },
  ]},
  { q: "Pour vous, le leadership c'est avant tout :", opts: [
    { t: "Montrer un chemin et inspirer les autres à le suivre", p: "V" },
    { t: "Obtenir des résultats et tenir ses engagements", p: "P" },
    { t: "Faire grandir les personnes qui vous entourent", p: "C" },
    { t: "Construire des organisations capables de durer", p: "S" },
  ]},
  { q: "Votre style de réunion préféré :", opts: [
    { t: "Échanges ouverts autour d'une vision inspirante", p: "V" },
    { t: "Réunions courtes, cadrées, décisions claires en sortie", p: "P" },
    { t: "Cercles d'échange où chacun peut s'exprimer librement", p: "C" },
    { t: "Comités structurés avec ordre du jour et compte-rendu", p: "S" },
  ]},
  { q: "Quand un projet n'atteint pas ses résultats, vous :", opts: [
    { t: "Repositionnez la situation dans une perspective plus large", p: "V" },
    { t: "Procédez à un pivot rapide avec des actions correctives", p: "P" },
    { t: "Prenez soin de l'équipe qui peut vivre cela comme un échec", p: "C" },
    { t: "Conduisez une analyse rigoureuse des causes", p: "S" },
  ]},
  { q: "Votre approche face à l'innovation :", opts: [
    { t: "Je pousse constamment vers de nouvelles idées et ruptures", p: "V" },
    { t: "J'adopte ce qui génère un retour rapide et mesurable", p: "P" },
    { t: "Je co-construis avec mes équipes depuis le terrain", p: "C" },
    { t: "J'évalue soigneusement les risques avant tout déploiement", p: "S" },
  ]},
  { q: "Un conflit éclate entre deux membres clés de votre équipe. Vous :", opts: [
    { t: "Leur rappelle les valeurs communes et la vision partagée", p: "V" },
    { t: "Prenez une décision rapide pour ne pas paralyser l'activité", p: "P" },
    { t: "Organisez une médiation pour que chacun soit entendu", p: "C" },
    { t: "Analysez les causes et mettez en place des règles claires", p: "S" },
  ]},
  { q: "Comment définissez-vous le succès dans votre rôle de leader ?", opts: [
    { t: "Avoir inspiré des personnes qui dépassent leurs propres limites", p: "V" },
    { t: "Avoir atteint, voire dépassé, les objectifs fixés", p: "P" },
    { t: "Avoir vu vos collaborateurs grandir et prendre de l'autonomie", p: "C" },
    { t: "Avoir construit une organisation qui fonctionne même sans vous", p: "S" },
  ]},
  { q: "Carte blanche pour transformer votre organisation. Vous commencez par :", opts: [
    { t: "Définir et communiquer une vision inspirante qui embarque tous", p: "V" },
    { t: "Identifier les quick wins qui prouvent que le changement est réel", p: "P" },
    { t: "Consulter les équipes pour co-construire la transformation", p: "C" },
    { t: "Réaliser un diagnostic complet avant la feuille de route", p: "S" },
  ]},
  { q: "Quelle phrase vous correspond le mieux ?", opts: [
    { t: "« Mon équipe croit en quelque chose de plus grand qu'elle-même. »", p: "V" },
    { t: "« Mon équipe livre, maintenant et à chaque fois. »", p: "P" },
    { t: "« Chaque membre est meilleur grâce à moi. »", p: "C" },
    { t: "« Mon équipe prend des décisions intelligentes et durables. »", p: "S" },
  ]},
  { q: "Votre rapport au risque en tant que leader :", opts: [
    { t: "J'accepte les grands risques quand la vision l'exige", p: "V" },
    { t: "Je prends des risques calculés quand l'opportunité est claire", p: "P" },
    { t: "Je préfère avancer prudemment pour préserver la confiance", p: "C" },
    { t: "Je modélise les risques avec soin avant tout engagement", p: "S" },
  ]},
  { q: "Comment votre équipe vous décrirait-elle spontanément ?", opts: [
    { t: "Inspirant(e) — il/elle nous donne envie d'aller plus loin", p: "V" },
    { t: "Efficace — avec lui/elle, ça avance et ça délivre", p: "P" },
    { t: "Bienveillant(e) — il/elle est vraiment là pour nous", p: "C" },
    { t: "Rigoureux/rigoureuse — il/elle pense à tout en avance", p: "S" },
  ]},
];

// ─── RADAR ───────────────────────────────────────────────────────────────────
function RadarChart({ scores, maxVal = 12, size = 240 }) {
  const cx = size / 2, cy = size / 2, r = size * 0.34;
  const axes = [
    { key: "V", label: "Visionnaire", angle: -90 },
    { key: "P", label: "Pragmatique", angle: 0 },
    { key: "C", label: "Coach", angle: 90 },
    { key: "S", label: "Stratège", angle: 180 },
  ];
  const pCol = { V: "#C9A84C", P: "#C0392B", C: "#27756A", S: "#2B5FAC" };
  const pt = (angle, radius) => {
    const rad = (angle * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };
  const rings = [0.25, 0.5, 0.75, 1];
  const dataPts = axes.map(({ key, angle }) => {
    const ratio = Math.min((scores[key] || 0) / maxVal, 1);
    const { x, y } = pt(angle, r * ratio);
    return `${x},${y}`;
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="rf" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(201,168,76,0.22)" />
          <stop offset="100%" stopColor="rgba(201,168,76,0.03)" />
        </radialGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      {rings.map((ratio, i) => {
        const rpts = axes.map(({ angle }) => { const { x, y } = pt(angle, r * ratio); return `${x},${y}`; });
        return <polygon key={i} points={rpts.join(" ")} fill="none"
          stroke={i === 3 ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)"}
          strokeWidth={i === 3 ? 1.5 : 1} />;
      })}
      {axes.map(({ key, angle }) => {
        const end = pt(angle, r);
        return <line key={key} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />;
      })}
      <polygon points={dataPts.join(" ")} fill="url(#rf)" stroke="rgba(201,168,76,0.7)" strokeWidth="1.5"
        style={{ transition: "all 0.5s cubic-bezier(.4,0,.2,1)" }} />
      {axes.map(({ key, angle }) => {
        const ratio = Math.min((scores[key] || 0) / maxVal, 1);
        if (ratio < 0.01) return null;
        const { x, y } = pt(angle, r * ratio);
        return (
          <g key={key} filter="url(#glow)">
            <circle cx={x} cy={y} r={5} fill={pCol[key]} style={{ transition: "all 0.5s cubic-bezier(.4,0,.2,1)" }} />
            <circle cx={x} cy={y} r={2.5} fill="white" opacity="0.6" style={{ transition: "all 0.5s" }} />
          </g>
        );
      })}
      {axes.map(({ key, label, angle }) => {
        const { x, y } = pt(angle, r + 34);
        return <text key={key} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
          fill={pCol[key]} fontSize="10" fontFamily="'DM Sans', sans-serif" fontWeight="600" letterSpacing="0.8">{label}</text>;
      })}
    </svg>
  );
}

// ─── SCORE BAR ───────────────────────────────────────────────────────────────
function ScoreBar({ profile, score, maxVal, isMain }) {
  const p = PROFILES[profile];
  const pct = Math.round((score / maxVal) * 100);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "12px",
      padding: "12px 16px", borderRadius: "8px",
      background: isMain ? `${p.color}12` : "rgba(255,255,255,0.02)",
      border: `1px solid ${isMain ? p.color + "40" : "rgba(255,255,255,0.06)"}`,
    }}>
      <span style={{ color: p.color, fontSize: "16px", minWidth: "18px", textAlign: "center" }}>{p.icon}</span>
      <span style={{ color: isMain ? p.light : "rgba(200,215,235,0.55)", fontWeight: isMain ? 600 : 400, fontSize: "13px", minWidth: "90px" }}>{p.label}</span>
      <div style={{ flex: 1, background: "rgba(255,255,255,0.07)", borderRadius: "3px", height: "3px" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: p.color, borderRadius: "3px", transition: "width 1s cubic-bezier(.4,0,.2,1) 0.3s" }} />
      </div>
      <span style={{ color: isMain ? p.color : "rgba(180,200,230,0.35)", fontWeight: 600, fontSize: "12px", minWidth: "32px", textAlign: "right" }}>{pct}%</span>
    </div>
  );
}

// ─── SECTION LABEL ───────────────────────────────────────────────────────────
function SectionLabel({ color, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
      <div style={{ width: "3px", height: "20px", background: color || "rgba(201,168,76,0.6)", borderRadius: "2px" }} />
      <span style={{ color: "rgba(180,200,225,0.4)", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" }}>{text}</span>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const isMobile = useIsMobile();
  const [phase, setPhase] = useState("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const [showRadar, setShowRadar] = useState(false);

  const scores = { V: 0, P: 0, C: 0, S: 0 };
  answers.forEach(k => { if (k) scores[k]++; });

  const dominantKey = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const dominant = PROFILES[dominantKey];
  const q = QUESTIONS[current];
  const total = QUESTIONS.length;
  const pCol = { V: "#C9A84C", P: "#C0392B", C: "#27756A", S: "#2B5FAC" };
  const sortedProfiles = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  function handleNext() {
    if (!selected) return;
    setTransitioning(true);
    setTimeout(() => {
      const newAnswers = [...answers, selected];
      if (current + 1 < total) {
        setAnswers(newAnswers);
        setCurrent(c => c + 1);
        setSelected(null);
        setShowRadar(false);
        setTransitioning(false);
      } else {
        setAnswers(newAnswers);
        setPhase("result");
        setTransitioning(false);
      }
    }, 260);
  }

  function handleRestart() {
    setPhase("intro"); setCurrent(0); setAnswers([]);
    setSelected(null); setShowRadar(false);
  }

  const px = isMobile ? "20px" : "24px";
  const maxW = "900px";

  return (
    <div style={{ minHeight: "100vh", background: "#09090f", color: "#e8eaf0", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }

        .fade-up { animation: fadeUp 0.55s cubic-bezier(.22,1,.36,1) both; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        .fade-out { animation: fadeOut 0.26s ease both; }
        @keyframes fadeOut { to { opacity:0; transform:translateY(-10px); } }

        /* Option button */
        .opt {
          width: 100%; padding: 16px 18px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 8px;
          color: rgba(210,220,235,0.8);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; line-height: 1.5;
          text-align: left; cursor: pointer;
          transition: all 0.2s cubic-bezier(.4,0,.2,1);
          display: flex; align-items: flex-start; gap: 14px;
          -webkit-tap-highlight-color: transparent;
        }
        .opt:active { transform: scale(0.99); }
        .opt:hover:not(.locked) { border-color: rgba(201,168,76,0.3); color:#e8eaf0; background: rgba(201,168,76,0.04); }
        .opt.opt-sel { border-color: rgba(201,168,76,0.65); background: rgba(201,168,76,0.08); color:#fff; }
        .opt-letter {
          width: 26px; height: 26px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.14);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; color: rgba(255,255,255,0.35);
          flex-shrink: 0; margin-top: 1px;
          transition: all 0.2s; font-weight: 600;
        }
        .opt-sel .opt-letter { border-color: #C9A84C; background: #C9A84C; color: #09090f; }

        /* Buttons */
        .btn-gold {
          padding: 15px 40px;
          background: linear-gradient(135deg, #C9A84C, #a88534);
          color: #09090f; border: none; border-radius: 6px;
          font-family: 'DM Sans', sans-serif; font-weight: 600;
          font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase;
          cursor: pointer; transition: all 0.25s ease; width: 100%;
          -webkit-tap-highlight-color: transparent;
        }
        .btn-gold:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(201,168,76,0.25); }
        .btn-gold:active { transform: scale(0.98); }
        .btn-gold:disabled { opacity: 0.3; cursor: not-allowed; transform: none; }

        .btn-ghost {
          padding: 14px 36px;
          background: transparent; color: rgba(255,255,255,0.45);
          border: 1px solid rgba(255,255,255,0.12); border-radius: 6px;
          font-family: 'DM Sans', sans-serif; font-size: 12px;
          letter-spacing: 1.5px; text-transform: uppercase;
          cursor: pointer; transition: all 0.22s; width: 100%;
          -webkit-tap-highlight-color: transparent;
        }
        .btn-ghost:hover { color: rgba(255,255,255,0.75); border-color: rgba(255,255,255,0.3); }

        /* Mobile radar toggle */
        .radar-toggle {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 14px;
          border: 1px solid rgba(201,168,76,0.25); border-radius: 20px;
          background: rgba(201,168,76,0.06);
          color: rgba(201,168,76,0.7); font-size: 11px;
          letter-spacing: 1.5px; text-transform: uppercase;
          cursor: pointer; -webkit-tap-highlight-color: transparent;
          font-family: 'DM Sans', sans-serif; font-weight: 500;
        }

        .divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent); }

        .profile-card-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
        }
        @media (max-width: 767px) {
          .profile-card-grid { grid-template-columns: repeat(2, 1fr); }
          .result-hero-grid { grid-template-columns: 1fr !important; }
          .forces-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Decorative rings */}
      <div style={{ position:"fixed", top:"-200px", right:"-200px", width:"500px", height:"500px", border:"1px solid rgba(201,168,76,0.05)", borderRadius:"50%", pointerEvents:"none" }} />
      <div style={{ position:"fixed", top:"-100px", right:"-100px", width:"320px", height:"320px", border:"1px solid rgba(201,168,76,0.07)", borderRadius:"50%", pointerEvents:"none" }} />
      <div style={{ position:"fixed", bottom:"-160px", left:"-160px", width:"450px", height:"450px", border:"1px solid rgba(43,95,172,0.06)", borderRadius:"50%", pointerEvents:"none" }} />

      {/* ══ INTRO ══════════════════════════════════════════════════════════════ */}
      {phase === "intro" && (
        <div className="fade-up" style={{ maxWidth: maxW, margin:"0 auto", padding: isMobile ? "60px 20px 60px" : "80px 24px 80px", minHeight:"100vh", display:"flex", flexDirection:"column", justifyContent:"center" }}>

          {/* Eyebrow */}
          <div style={{ display:"flex", alignItems:"center", gap:"14px", marginBottom: isMobile ? "36px" : "48px" }}>
            <div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.08)" }} />
            <span style={{ color:"#C9A84C", fontSize:"10px", letterSpacing:"4px", textTransform:"uppercase", fontWeight:500, whiteSpace:"nowrap" }}>Évaluation · Leadership</span>
            <div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.08)" }} />
          </div>

          {/* Headline */}
          <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize: isMobile ? "52px" : "80px", fontWeight:300, color:"#f0ece4", lineHeight:0.95, letterSpacing:"-1px", marginBottom:"6px" }}>
            Quel type
          </h1>
          <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize: isMobile ? "52px" : "80px", fontWeight:600, color:"#C9A84C", fontStyle:"italic", lineHeight:0.95, letterSpacing:"-1px", marginBottom: isMobile ? "28px" : "36px" }}>
            de leader<br />êtes-vous ?
          </h1>

          <p style={{ color:"rgba(180,200,225,0.5)", fontSize: isMobile ? "15px" : "16px", lineHeight:1.8, maxWidth:"500px", marginBottom: isMobile ? "40px" : "56px", fontWeight:300 }}>
            20 mises en situation pour révéler votre posture naturelle de décideur. Radar interactif · Profil complet · Sans inscription.
          </p>

          {/* 4 profiles */}
          <div className="profile-card-grid" style={{ background:"rgba(255,255,255,0.06)", borderRadius:"10px", overflow:"hidden", marginBottom: isMobile ? "40px" : "56px", border:"1px solid rgba(255,255,255,0.06)" }}>
            {Object.values(PROFILES).map(p => (
              <div key={p.key} style={{ padding: isMobile ? "20px 16px" : "26px 20px", background:"#09090f" }}>
                <div style={{ width:"2px", height:"28px", background:p.color, opacity:0.7, marginBottom:"14px" }} />
                <div style={{ fontFamily:"'Cormorant Garamond', serif", color:p.color, fontSize: isMobile ? "17px" : "19px", fontWeight:600, marginBottom:"5px" }}>{p.label}</div>
                <div style={{ color:"rgba(180,200,225,0.35)", fontSize:"10px", letterSpacing:"0.8px", lineHeight:1.6, textTransform:"uppercase" }}>{p.tags.join(" · ")}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div>
            <button className="btn-gold" style={{ maxWidth: isMobile ? "100%" : "280px" }} onClick={() => setPhase("test")}>
              Commencer le test
            </button>
            <div style={{ display:"flex", gap:"20px", flexWrap:"wrap", marginTop:"20px" }}>
              {["20 questions", "5 minutes", "Gratuit"].map(t => (
                <span key={t} style={{ color:"rgba(180,200,225,0.3)", fontSize:"11px", letterSpacing:"1.5px", textTransform:"uppercase" }}>— {t}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══ TEST ══════════════════════════════════════════════════════════════ */}
      {phase === "test" && (
        <div style={{ maxWidth: maxW, margin:"0 auto", padding: `0 ${px}`, minHeight:"100vh", display:"flex", flexDirection:"column" }}>

          {/* Top nav */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding: isMobile ? "20px 0 18px" : "28px 0 22px", borderBottom:"1px solid rgba(255,255,255,0.06)", marginBottom: isMobile ? "20px" : "36px", gap:"12px" }}>
            <span style={{ fontFamily:"'Cormorant Garamond', serif", color:"#C9A84C", fontSize: isMobile ? "16px" : "18px", fontWeight:500, fontStyle:"italic", flexShrink:0 }}>Leadership</span>

            {/* Progress dots — reduced on mobile */}
            <div style={{ display:"flex", gap: isMobile ? "3px" : "4px", flexWrap: isMobile ? "nowrap" : "nowrap", overflow:"hidden", flex:1, justifyContent:"center" }}>
              {QUESTIONS.map((_, i) => (
                <div key={i} style={{
                  width: isMobile ? (i === current ? "14px" : "4px") : (i === current ? "20px" : "6px"),
                  height: isMobile ? "3px" : "4px", borderRadius:"2px", flexShrink:0,
                  background: i < current ? pCol[answers[i]] : i === current ? "#C9A84C" : "rgba(255,255,255,0.1)",
                  transition:"all 0.3s ease",
                }} />
              ))}
            </div>

            <span style={{ color:"rgba(180,200,225,0.35)", fontSize:"11px", letterSpacing:"2px", textTransform:"uppercase", flexShrink:0 }}>{current + 1}/{total}</span>
          </div>

          {/* Content: side-by-side on desktop, stacked on mobile */}
          <div style={{ display:"flex", gap: isMobile ? 0 : "52px", alignItems:"flex-start", flex:1 }}>

            {/* QUESTION COLUMN */}
            <div style={{ flex:1 }} className={transitioning ? "fade-out" : "fade-up"} key={current}>

              {/* Big number */}
              <div style={{ fontFamily:"'Cormorant Garamond', serif", color:"rgba(201,168,76,0.2)", fontSize: isMobile ? "56px" : "72px", fontWeight:300, lineHeight:1, marginBottom: isMobile ? "-8px" : "-12px", letterSpacing:"-2px" }}>
                {String(current + 1).padStart(2, "0")}
              </div>

              <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize: isMobile ? "20px" : "27px", fontWeight:500, color:"#f0ece4", lineHeight:1.35, marginBottom: isMobile ? "22px" : "28px", letterSpacing:"-0.2px" }}>
                {q.q}
              </h2>

              {/* Options */}
              <div style={{ display:"flex", flexDirection:"column", gap:"8px", marginBottom:"24px" }}>
                {q.opts.map((opt, i) => (
                  <button key={i} className={`opt ${selected === opt.p ? "opt-sel" : ""}`} onClick={() => setSelected(opt.p)}>
                    <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                    <span>{opt.t}</span>
                  </button>
                ))}
              </div>

              {/* Mobile: radar toggle */}
              {isMobile && (
                <div style={{ marginBottom:"20px" }}>
                  <button className="radar-toggle" onClick={() => setShowRadar(v => !v)}>
                    <span>◈</span>
                    {showRadar ? "Masquer le radar" : "Voir mon profil en direct"}
                  </button>
                  {showRadar && (
                    <div className="fade-up" style={{ marginTop:"16px", padding:"20px", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"12px", background:"rgba(255,255,255,0.02)", display:"flex", flexDirection:"column", alignItems:"center", gap:"16px" }}>
                      <RadarChart scores={scores} maxVal={total * 0.55} size={180} />
                      <div style={{ display:"flex", flexDirection:"column", gap:"6px", width:"100%" }}>
                        {Object.values(PROFILES).map(p => (
                          <div key={p.key} style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                            <span style={{ color:p.color, fontSize:"12px", minWidth:"14px" }}>{p.icon}</span>
                            <div style={{ flex:1, height:"2px", background:"rgba(255,255,255,0.06)", borderRadius:"1px" }}>
                              <div style={{ height:"100%", width:`${Math.round((scores[p.key] / Math.max(current, 1)) * 100)}%`, background:p.color, borderRadius:"1px", transition:"width 0.5s ease", opacity:0.7 }} />
                            </div>
                            <span style={{ color:p.color, fontSize:"11px", fontWeight:600, minWidth:"20px", textAlign:"right" }}>{scores[p.key]}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Action row */}
              <div style={{ display:"flex", flexDirection: isMobile ? "column" : "row", justifyContent: isMobile ? "stretch" : "space-between", alignItems: isMobile ? "stretch" : "center", gap:"12px" }}>
                {!isMobile && (
                  <span style={{ color:"rgba(180,200,225,0.22)", fontSize:"11px", letterSpacing:"1.5px", textTransform:"uppercase" }}>
                    {current + 1 < total ? `${total - current - 1} restantes` : "Dernière question"}
                  </span>
                )}
                <button className="btn-gold" style={{ maxWidth: isMobile ? "100%" : "200px" }} onClick={handleNext} disabled={!selected}>
                  {current + 1 < total ? "Suivant →" : "Mes résultats →"}
                </button>
              </div>
            </div>

            {/* RADAR — desktop only sticky sidebar */}
            {!isMobile && (
              <div style={{ flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", gap:"14px", position:"sticky", top:"40px" }}>
                <div style={{ padding:"24px", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"12px", background:"rgba(255,255,255,0.02)" }}>
                  <RadarChart scores={scores} maxVal={total * 0.55} size={200} />
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:"8px", width:"100%" }}>
                  {Object.values(PROFILES).map(p => (
                    <div key={p.key} style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                      <span style={{ color:p.color, fontSize:"13px", minWidth:"16px", textAlign:"center" }}>{p.icon}</span>
                      <div style={{ flex:1, height:"2px", background:"rgba(255,255,255,0.06)", borderRadius:"1px" }}>
                        <div style={{ height:"100%", width:`${Math.round((scores[p.key] / Math.max(current, 1)) * 100)}%`, background:p.color, borderRadius:"1px", transition:"width 0.5s ease", opacity:0.7 }} />
                      </div>
                      <span style={{ color:p.color, fontSize:"11px", fontWeight:600, minWidth:"20px", textAlign:"right" }}>{scores[p.key]}</span>
                    </div>
                  ))}
                </div>
                <span style={{ color:"rgba(180,200,225,0.2)", fontSize:"9px", letterSpacing:"2px", textTransform:"uppercase" }}>Profil en direct</span>
              </div>
            )}
          </div>

          <div style={{ height: isMobile ? "40px" : "60px" }} />
        </div>
      )}

      {/* ══ RESULT ════════════════════════════════════════════════════════════ */}
      {phase === "result" && (
        <div className="fade-up" style={{ maxWidth: maxW, margin:"0 auto", padding: isMobile ? "48px 20px 72px" : "72px 24px 80px" }}>

          {/* Eyebrow */}
          <div style={{ display:"flex", alignItems:"center", gap:"14px", marginBottom: isMobile ? "40px" : "52px" }}>
            <div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.07)" }} />
            <span style={{ color:"#C9A84C", fontSize:"10px", letterSpacing:"4px", textTransform:"uppercase", fontWeight:500, whiteSpace:"nowrap" }}>Votre profil de leader</span>
            <div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.07)" }} />
          </div>

          {/* Hero: stacked on mobile, side-by-side on desktop */}
          <div className="result-hero-grid" style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr auto", gap: isMobile ? "32px" : "40px", alignItems:"start", marginBottom: isMobile ? "40px" : "52px" }}>
            <div>
              <div style={{ fontFamily:"'Cormorant Garamond', serif", color:"rgba(201,168,76,0.25)", fontSize: isMobile ? "72px" : "96px", fontWeight:300, lineHeight:1, marginBottom:"-16px", letterSpacing:"-4px" }}>{dominant.icon}</div>
              <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize: isMobile ? "48px" : "68px", fontWeight:600, color:dominant.color, fontStyle:"italic", lineHeight:0.95, letterSpacing:"-1px", marginBottom:"18px" }}>
                {dominant.label}
              </h1>
              <p style={{ fontFamily:"'Cormorant Garamond', serif", color:"rgba(200,215,235,0.55)", fontSize: isMobile ? "18px" : "21px", fontWeight:300, fontStyle:"italic", lineHeight:1.5, maxWidth:"400px", marginBottom:"20px" }}>
                « {dominant.tagline} »
              </p>
              <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
                {dominant.tags.map(t => (
                  <span key={t} style={{ padding:"4px 12px", borderRadius:"3px", fontSize:"10px", fontWeight:500, letterSpacing:"1.5px", textTransform:"uppercase", border:`1px solid ${dominant.color}50`, color:dominant.color, background:`${dominant.color}10` }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Radar */}
            <div style={{ padding: isMobile ? "24px" : "28px", border:`1px solid ${dominant.color}25`, borderRadius:"12px", background:`${dominant.color}06`, display:"flex", justifyContent:"center" }}>
              <RadarChart scores={scores} maxVal={total * 0.55} size={isMobile ? 200 : 220} />
            </div>
          </div>

          <div className="divider" style={{ marginBottom:"36px" }} />

          {/* Portrait */}
          <div style={{ marginBottom:"40px" }}>
            <SectionLabel color={dominant.color} text="Portrait" />
            <p style={{ fontFamily:"'Cormorant Garamond', serif", color:"rgba(220,230,245,0.85)", fontSize: isMobile ? "17px" : "20px", lineHeight:1.8, fontWeight:400 }}>{dominant.desc}</p>
          </div>

          {/* Score bars */}
          <div style={{ marginBottom:"40px" }}>
            <SectionLabel color={dominant.color} text="Répartition de votre profil" />
            <div style={{ display:"flex", flexDirection:"column", gap:"7px" }}>
              {sortedProfiles.map(([key, val]) => (
                <ScoreBar key={key} profile={key} score={val} maxVal={total * 0.55} isMain={key === dominantKey} />
              ))}
            </div>
          </div>

          <div className="divider" style={{ marginBottom:"36px" }} />

          {/* Forces & Vigilance */}
          <div className="forces-grid" style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "32px" : "24px", marginBottom:"40px" }}>
            <div>
              <SectionLabel color="#27756A" text="Vos forces" />
              {dominant.strengths.map((s, i) => (
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:"12px", paddingBottom:"13px", borderBottom:"1px solid rgba(255,255,255,0.05)", marginBottom:"13px" }}>
                  <span style={{ color:"#27756A", marginTop:"3px", fontSize:"11px", flexShrink:0 }}>◆</span>
                  <span style={{ color:"rgba(200,220,210,0.8)", fontSize:"14px", lineHeight:1.55 }}>{s}</span>
                </div>
              ))}
            </div>
            <div>
              <SectionLabel color="#C0392B" text="Points de vigilance" />
              {dominant.vigilance.map((v, i) => (
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:"12px", paddingBottom:"13px", borderBottom:"1px solid rgba(255,255,255,0.05)", marginBottom:"13px" }}>
                  <span style={{ color:"#C0392B", marginTop:"3px", fontSize:"11px", flexShrink:0 }}>◆</span>
                  <span style={{ color:"rgba(220,200,200,0.75)", fontSize:"14px", lineHeight:1.55 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Insight */}
          <div style={{ padding: isMobile ? "24px 22px" : "30px 34px", border:"1px solid rgba(255,255,255,0.07)", borderRadius:"10px", background:"rgba(255,255,255,0.02)", marginBottom:"44px", position:"relative" }}>
            <div style={{ position:"absolute", top:"-1px", left:"32px", right:"32px", height:"1px", background:`linear-gradient(90deg, transparent, ${dominant.color}55, transparent)` }} />
            <p style={{ fontFamily:"'Cormorant Garamond', serif", color:"rgba(200,215,235,0.6)", fontSize: isMobile ? "16px" : "18px", lineHeight:1.8, fontStyle:"italic", fontWeight:300 }}>
              Il n'existe pas de profil idéal. Les leaders les plus accomplis savent mobiliser les quatre postures selon le contexte — inspirer, agir, développer, structurer. Votre profil{" "}
              <span style={{ color:dominant.color, fontWeight:600 }}>{dominant.label}</span>{" "}est votre force naturelle. Identifiez vos profils secondaires et travaillez à les activer.
            </p>
          </div>

          <button className="btn-ghost" onClick={handleRestart}>
            Recommencer le test
          </button>
        </div>
      )}
    </div>
  );
}