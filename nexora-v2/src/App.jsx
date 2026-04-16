import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Timer, Target, RefreshCw, Cpu, Activity, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Constants ---
const CHROMA_PALETTE = ['#00f2ff', '#ff00ea', '#7000ff', '#ffea00'];
const PHRASES = [
  "In the binary twilight, the ghost in the machine awakens.",
  "Cybernetic dreams are synthesized from silicon and stardust.",
  "The terminal is a portal to the decentralized future of intelligence.",
  "Code is the modern magic, and developers are the literal architects of reality.",
  "Nexora V2: Elevating digital performance through ultra-modern engineering.",
  "Algorithms are the blood of the information age, flowing through fiber optics.",
  "Every line of code is a brushstroke on the canvas of the digital universe.",
  "Intelligence is the new frontier, where logic meets boundless imagination.",
  "Quantum encryption will safeguard the secrets of the next generation.",
  "Zero and one: the simplest building blocks of the most complex civilizations."
];

// --- Sub-components ---

const SpeedGauge = ({ wpm }) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const maxWPM = 120;
  const offset = circumference - (Math.min(wpm, maxWPM) / maxWPM) * circumference;

  return (
    <div className="gauge-container">
      <svg width="150" height="150" className="gauge-svg">
        <defs>
          <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f2ff" />
            <stop offset="100%" stopColor="#7000ff" />
          </linearGradient>
        </defs>
        <circle cx="75" cy="75" r={radius} className="gauge-circle-bg" />
        <motion.circle 
          cx="75" cy="75" r={radius} 
          className="gauge-circle-progress"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        />
      </svg>
      <div className="gauge-label">
        <span className="gauge-value">{wpm}</span>
        <span className="gauge-unit">WPM</span>
      </div>
      <style jsx>{`
        .gauge-label {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          display: flex;
          flex-direction: column;
        }
        .gauge-value {
          font-family: var(--font-tech);
          font-size: 2rem;
          color: white;
          line-height: 1;
        }
        .gauge-unit {
          font-size: 0.6rem;
          color: var(--text-dim);
          letter-spacing: 2px;
        }
      `}</style>
    </div>
  );
};

const ChromaBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 80;

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
        this.color = CHROMA_PALETTE[Math.floor(Math.random() * CHROMA_PALETTE.length)];
        this.opacity = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0 || this.y > canvas.height || this.y < 0) {
          this.reset();
        }
      }
      draw() {
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      // Multi-color Neural Network lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="particles-canvas" />;
};

// --- Main App ---

const App = () => {
  const [targetText, setTargetText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [errorCount, setErrorCount] = useState(0);
  
  const timerRef = useRef(null);

  useEffect(() => {
    initTest();
  }, []);

  const initTest = () => {
    setTargetText(PHRASES[Math.floor(Math.random() * PHRASES.length)]);
    setUserInput("");
    setTimer(0);
    setIsActive(false);
    setIsFinished(false);
    setErrorCount(0);
    setStartTime(null);
    clearInterval(timerRef.current);
  };

  const handleKeyDown = (e) => {
    if (isFinished) return;

    if (!isActive && e.key.length === 1) {
      setIsActive(true);
      setStartTime(Date.now());
      timerRef.current = setInterval(() => setTimer(prev => prev + 1), 1000);
    }

    if (e.key === 'Backspace') {
      setUserInput(prev => prev.slice(0, -1));
      return;
    }

    if (e.key.length === 1 && userInput.length < targetText.length) {
      if (e.key !== targetText[userInput.length]) {
        setErrorCount(prev => prev + 1);
        // Chroma Glitch Visual
        document.body.style.filter = 'hue-rotate(90deg) contrast(1.5)';
        setTimeout(() => document.body.style.filter = 'none', 100);
      }
      const newVal = userInput + e.key;
      setUserInput(newVal);
      if (newVal.length === targetText.length) finishTest();
    }
  };

  const calculateWPM = () => {
    if (!startTime) return 0;
    const minutes = (Date.now() - startTime) / 60000;
    return Math.round((userInput.length / 5) / (minutes || 0.01));
  };

  const calculateAccuracy = () => {
    if (!userInput.length) return 100;
    const correct = userInput.split('').filter((c, i) => c === targetText[i]).length;
    return Math.round((correct / userInput.length) * 100);
  };

  const finishTest = () => {
    clearInterval(timerRef.current);
    setIsFinished(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: CHROMA_PALETTE
    });
  };

  const currentWPM = calculateWPM();

  return (
    <div className="main-wrapper" onKeyDown={handleKeyDown} tabIndex="0" style={{ outline: 'none' }}>
      <ChromaBackground />
      <div className="mesh-bg"></div>
      <div className="vignette"></div>

      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="app-shell"
      >
        <header className="main-header">
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 1, -1, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="logo-box"
          >
            <h1 className="logo-v2 text-gradient">NEXORA CHROMA</h1>
            <div className="sub-badge">
              <Activity size={12} />
              <span>SYSTEM REVISION: 2.1.4</span>
            </div>
          </motion.div>
        </header>

        <section className="engine-arena">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div 
                key="test"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-panel typing-container"
              >
                <div className="arena-header">
                  <div className="hud-stats">
                    <div className="hud-metric">
                      <Timer size={18} className="blue-icon" />
                      <span>{timer}s</span>
                    </div>
                    <div className="hud-metric">
                      <Zap size={18} className="pink-icon" />
                      <span>{calculateAccuracy()}%</span>
                    </div>
                  </div>
                  <SpeedGauge wpm={currentWPM} />
                </div>

                <div className="typing-display">
                  {targetText.split('').map((char, index) => {
                    let cls = "letter";
                    if (index < userInput.length) cls += (userInput[index] === char ? " correct" : " incorrect");
                    else if (index === userInput.length) cls += " active";
                    return <span key={index} className={cls}>{char}</span>;
                  })}
                </div>

                <div className="arena-hint">
                  {isActive ? "ACCELERATION LOGGED..." : "INITIALIZE KEY-SEQUENCE TO START"}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="results"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel result-card"
              >
                <div className="result-title">
                  <Trophy size={42} className="gold-text" />
                  <h2 className="text-gradient">CHROMA REPORT</h2>
                </div>

                <div className="results-grid">
                  <div className="stat-card">
                    <span className="label">NEURAL SPEED</span>
                    <span className="value">{calculateWPM()}</span>
                    <span className="unit">WPM</span>
                  </div>
                  <div className="stat-card">
                    <span className="label">PRECISION</span>
                    <span className="value">{calculateAccuracy()}</span>
                    <span className="unit">%</span>
                  </div>
                  <div className="stat-card highlight-glow">
                    <span className="label">MISSES</span>
                    <span className="value">{errorCount}</span>
                    <span className="unit">COUNT</span>
                  </div>
                </div>

                <button className="restart-btn" onClick={initTest}>
                  <RefreshCw size={20} />
                  <span>NEW SEQUENCE</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <footer className="hacker-footer">
          <div className="status-item">
             <span>CTRL</span> + <span>R</span> TO REBOOT
          </div>
          <div className="tech-info">
             [ ARCH: ULTRA-VIBRANT ] [ BUILD: MARCH-29-2026 ]
          </div>
        </footer>
      </motion.div>

      <style jsx>{`
        .main-wrapper { height: 100vh; display: flex; justify-content: center; align-items: center; }
        .app-shell { width: 95%; max-width: 1000px; display: flex; flex-direction: column; gap: 3rem; z-index: 50; }
        .main-header { text-align: center; }
        .sub-badge { 
          display: inline-flex; align-items: center; gap: 0.5rem; 
          background: rgba(0, 242, 255, 0.1); padding: 5px 15px; 
          border-radius: 20px; font-size: 0.7rem; color: var(--chroma-1);
          border: 1px solid rgba(0, 242, 255, 0.2);
        }
        .engine-arena { min-height: 500px; padding: 1rem; }
        .typing-container, .result-card { padding: 3rem; display: flex; flex-direction: column; gap: 2rem; }
        .arena-header { display: flex; justify-content: space-between; align-items: center; }
        .hud-stats { display: flex; flex-direction: column; gap: 1rem; }
        .hud-metric { display: flex; align-items: center; gap: 0.8rem; font-size: 1.2rem; }
        .blue-icon { color: var(--chroma-1); }
        .pink-icon { color: var(--chroma-2); }
        .typing-display { font-size: 2.2rem; line-height: 1.4; color: var(--text-dim); }
        .arena-hint { margin-top: auto; text-align: center; font-size: 0.8rem; letter-spacing: 3px; color: var(--text-dim); }
        
        /* Result Overhaul */
        .result-title { display: flex; flex-direction: column; align-items: center; gap: 1rem; margin-bottom: 1rem; }
        .gold-text { color: #ffea00; filter: drop-shadow(0 0 10px #ffea00); }
        .results-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .stat-card { background: rgba(255, 255, 255, 0.03); padding: 2rem; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.05); }
        .stat-card .value { font-size: 3rem; display: block; }
        .highlight-glow { border-color: var(--chroma-2); box-shadow: 0 0 20px rgba(255, 0, 234, 0.1); }
        
        .restart-btn { 
          background: linear-gradient(45deg, var(--chroma-1), var(--chroma-3)); 
          color: white; border: none; padding: 1.2rem; border-radius: 12px;
          font-family: var(--font-tech); cursor: pointer; display: flex; align-items: center; justify-content: center;
          gap: 1rem; font-size: 1.1rem; transition: all 0.3s;
        }
        .restart-btn:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0, 242, 255, 0.4); }
        
        .hacker-footer { display: flex; justify-content: space-between; font-size: 0.7rem; color: var(--text-dim); opacity: 0.6; }
        .status-item span { border: 1px solid var(--text-dim); padding: 1px 4px; border-radius: 3px; margin: 0 3px; }
      `}</style>
    </div>
  );
};

export default App;
