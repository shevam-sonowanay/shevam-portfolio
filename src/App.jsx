import React, { useRef, useState, useEffect } from "react";
import Lenis from "lenis";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  ExternalLink,
  Code2,
  X,
  Sparkles,
  Check,
  Copy,
  Folder,
  FileCode2,
  Terminal,
  Play,
  RotateCcw,
  Command,
  Search,
  ArrowRight,
  Cpu,
} from "lucide-react";

const GH_USER = "shevam-sonowanay";
const GITHUB_PROFILE = "https://github.com/" + GH_USER;
const LINKEDIN_PROFILE = "https://linkedin.com/in/" + GH_USER + "/";
const EMAIL_ADDRESS = "shevam009@gmail.com";


const PROJECTS = [
  {
    id: "elevate-2027",
    num: "01",
    title: "ELEVATE 2027",
    subtitle: "AI Performance Telemetry & OKR Command Center",
    category: "AI & SAAS",
    filterGroup: "AI & SAAS",
    metric: "+94% TELEMETRY CLARITY",
    asciiTag: "ELEVATE // TELEMETRY",
    description:
      "AI-powered performance telemetry and career roadmap command center featuring a 4-axis skill radar, sprint velocity wave charts, What-If focus sliders, and an AI Devil's Advocate blind-spot audit.",
    architecture:
      "React + Vite with custom cubic-bezier SVG telemetry charts, procedural Web Audio feedback, Canvas dossier rendering, and Gemini multi-model fallback serverless routes.",
    tech: ["React", "Gemini AI", "Tailwind CSS", "SVG Telemetry", "Vercel"],
    liveUrl: "https://elevate-2027-neon.vercel.app/",
    repoUrl: GITHUB_PROFILE + "/elevate-2027",

  },
  {
    id: "github-city",
    num: "02",
    title: "GITHUB 3D CITY",
    subtitle: "WebGL Cyberpunk Contribution Metropolis",
    category: "3D & WEBGL",
    filterGroup: "3D & WEBGL",
    metric: "60.0 FPS · 730+ TOWERS",
    asciiTag: "WEBGL // METROPOLIS",
    description:
      "Converts any developer's GitHub commit graph into a navigable neon skyline with 1v1 VS arena battles, WASD drone flight mode, and post-processing bloom.",
    architecture:
      "React Three Fiber, Three.js, procedural HTML5 Canvas curtain-wall textures, and a server-side GitHub GraphQL proxy on Vercel.",
    tech: ["Three.js", "React Three Fiber", "WebGL", "GraphQL", "Tailwind"],
    liveUrl: "https://github-city-navy.vercel.app/",
    repoUrl: GITHUB_PROFILE + "/github-city",
  },
  {
    id: "jarvis-voice-assistant",
    num: "03",
    title: "JARVIS VOICE AI",
    subtitle: "Multilingual Desktop Neural Assistant",
    category: "AI & PYTHON",
    filterGroup: "SYSTEMS & PYTHON",
    metric: "3 LANGUAGES · BARGE-IN",
    asciiTag: "JARVIS // NEURAL OS",
    description:
      "Real-time, interruptible desktop voice assistant with multithreaded barge-in listening, English/Hindi/Marathi Edge-TTS voices, and 9 OS automation tools.",
    architecture:
      "Multithreaded Python audio pipeline combining SpeechRecognition, Edge-TTS synthesis, Pygame queues, and Gemini Function Calling.",
    tech: ["Python", "Gemini API", "Edge-TTS", "Multithreading"],
    liveUrl: GITHUB_PROFILE + "/jarvis-voice-assistant",
    repoUrl: GITHUB_PROFILE + "/jarvis-voice-assistant",
  },
  {
    id: "hackathon-team-finder",
    num: "04",
    title: "HACKATHON FINDER",
    subtitle: "Real-Time Builder Matchmaking Platform",
    category: "FULL-STACK",
    filterGroup: "AI & SAAS",
    metric: "LIVE FIRESTORE SYNC",
    asciiTag: "SYNC // MATCHMAKER",
    description:
      "Connects developers, designers, and engineers for hackathons based on tech stack, role availability, and project goals.",
    architecture:
      "React SPA backed by Firebase Authentication and real-time Firestore stack filtering.",
    tech: ["React", "Firebase", "JavaScript", "Tailwind CSS"],
    liveUrl: GITHUB_PROFILE + "/hackathon-team-finder",
    repoUrl: GITHUB_PROFILE + "/hackathon-team-finder",
  },
  {
    id: "ai-code-mentor",
    num: "05",
    title: "AI CODE MENTOR",
    subtitle: "Automated Big-O & Refactoring Engine",
    category: "AI & SAAS",
    filterGroup: "AI & SAAS",
    metric: "BIG-O + AST DIAGNOSTICS",
    asciiTag: "AST // COMPLEXITY",
    description:
      "Analyzes code snippets to break down time/space complexity, flag edge-case bugs, and guide clean architectural refactoring.",
    architecture:
      "Structured Gemini prompt pipeline returning complexity diagnostics and idiomatic code improvements.",
    tech: ["React", "Gemini API", "REST APIs", "JavaScript"],
    liveUrl: GITHUB_PROFILE + "/ai-code-mentor",
    repoUrl: GITHUB_PROFILE + "/ai-code-mentor",
  },
  {
    id: "dsa-visualizer",
    num: "06",
    title: "DSA VISUALIZER",
    subtitle: "Interactive Sorting & Pathfinding Engine",
    category: "ALGORITHMS",
    filterGroup: "3D & WEBGL",
    metric: "FRAME-ACCURATE STEPPING",
    description:
      "Step-by-step visual execution engine for sorting and algorithmic comparisons with real-time speed and array controls.",
    architecture:
      "Asynchronous generator state machine animating comparisons, swaps, and sorted partitions.",
    tech: ["JavaScript", "Algorithms", "HTML5", "CSS3"],
    liveUrl: GITHUB_PROFILE + "/dsa-visualizer",
    repoUrl: GITHUB_PROFILE + "/dsa-visualizer",
  },
  {
    id: "pdf-lecture-notes-qa",
    num: "07",
    title: "PDF NOTES Q&A",
    subtitle: "Academic Document Intelligence Tool",
    category: "AI & PYTHON",
    filterGroup: "SYSTEMS & PYTHON",
    metric: "GROUNDED SLIDE RAG",
    description:
      "Upload engineering lecture PDFs to extract structured summaries and ask grounded natural-language questions over course slides.",
    architecture:
      "Python document chunking pipeline paired with Gemini LLM synthesis for technical Q&A.",
    tech: ["Python", "Gemini API", "NLP", "PDF Parsing"],
    liveUrl: GITHUB_PROFILE + "/pdf-lecture-notes-qa",
    repoUrl: GITHUB_PROFILE + "/pdf-lecture-notes-qa",
  },
  {
    id: "smart-file-organizer",
    num: "08",
    title: "SMART ORGANIZER",
    subtitle: "Automated OS Directory Classification CLI",
    category: "AUTOMATION",
    filterGroup: "SYSTEMS & PYTHON",
    metric: "ZERO-COLLISION SWEEPS",
    description:
      "Scans cluttered desktop folders and automatically classifies documents, media, archives, and source code into clean hierarchies.",
    architecture:
      "Cross-platform Python OS automation engine with collision-safe renaming and dry-run logs.",
    tech: ["Python", "OS Automation", "CLI"],
    liveUrl: GITHUB_PROFILE + "/smart-file-organizer",
    repoUrl: GITHUB_PROFILE + "/smart-file-organizer",
  },
  {
    id: "cpp-task-expense-tracker",
    num: "09",
    title: "C++ TRACKER CLI",
    subtitle: "Zero-Dependency Systems Productivity Engine",
    category: "SYSTEMS C++",
    filterGroup: "SYSTEMS & PYTHON",
    metric: "C++17 NATIVE BINARY",
    description:
      "Lightweight command-line task and personal finance manager engineered in C++17 with persistent file serialization.",
    architecture:
      "Object-oriented C++ STL architecture with custom disk parsers and structured terminal tables.",
    tech: ["C++17", "STL", "File I/O", "Data Structures"],
    liveUrl: GITHUB_PROFILE + "/cpp-task-expense-tracker",
    repoUrl: GITHUB_PROFILE + "/cpp-task-expense-tracker",
  },
];

const REPO_FILES = {
  "shevam_core.cpp": {
    lang: "C++17",
    runCmd: "g++ -std=c++17 -O3 shevam_core.cpp -o core && ./core",
    runLogs: [
      "[0.04s] Compiling shevam_core.cpp with -O3 optimization...",
      "[0.11s] Linking C++17 STL containers (0 warnings, 0 errors)",
      "[0.15s] [READY] C++17 · Python · React · Three.js · Gemini AI",
      "[0.18s] Process finished with exit code 0.",
    ],
    content: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Engineer {
    string name = "Shevam Sonowanay";
    string institution = "ADYPSOE Pune · B.Tech CE '30";
    vector<string> stack = {"C++17", "Python", "React", "Three.js", "Gemini AI"};
};

int main() {
    Engineer dev;
    for (const auto& tool : dev.stack) {
        cout << "[READY] " << tool << "\\n";
    }
    return 0;
}`,
  },
  "jarvis_neural.py": {
    lang: "PYTHON 3",
    runCmd: "python3 jarvis_neural.py --mode=barge-in",
    runLogs: [
      "[0.06s] Initializing multithreaded audio listener...",
      "[0.19s] Loaded Edge-TTS voices: [English, Hindi, Marathi]",
      "[0.31s] Connected Google Gemini Function Calling (9 OS tools)",
      "[0.42s] JARVIS Neural Pipeline online — latency 42ms.",
    ],
    content: `import asyncio
from google import genai

class JarvisMultilingualOS:
    def __init__(self):
        self.languages = ["English", "Hindi", "Marathi"]
        self.barge_in = True

    async def process_voice_stream(self, transcript: str):
        # Interruptible multithreaded audio + OS tool execution
        response = await self.reason_with_gemini(transcript)
        return {"status": "EXECUTED", "reply": response}`,
  },
  "CyberMetropolis.jsx": {
    lang: "REACT + WEBGL",
    runCmd: "npx vite build --mode production",
    runLogs: [
      "[0.08s] Bundling React Three Fiber + Three.js WebGL2 shaders...",
      "[0.24s] Generating procedural HTML5 Canvas window textures...",
      "[0.38s] GPU-instanced 730 contribution towers locked @ 60.0 FPS.",
      "[0.45s] Production bundle ready for Vercel Edge deployment.",
    ],
    content: `import { useFrame } from "@react-three/fiber";

export function GitHubSkyline({ contributions }) {
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // GPU-instanced tower elevation + neon bloom pass
    animateCyberDistricts(contributions, t);
  });

  return <instancedMesh args={[null, null, 730]} />;
}`,
  },
  "README.md": {
    lang: "MARKDOWN",
    runCmd: "npx shevam-cli --audit-portfolio",
    runLogs: [
      "[0.05s] Scanning GitHub @shevam-sonowanay...",
      "[0.14s] Verified 9 public repositories & 2 live Vercel apps",
      "[0.21s] All systems operational. Ready for internships & builds.",
    ],
    content: `# Shevam Sonowanay — Systems, AI & 3D Web Architecture

1st-Year B.Tech Computer Engineering student at ADYPSOE, Pune ('30).
Focused on building software from first principles instead of template boilerplate.

## Core Engineering Pillars
- **Systems & Algorithms:** C++17 (STL), C, Data Structures, File Serialization
- **Applied AI & Voice:** Python 3, Google Gemini API, Edge-TTS Barge-In, PDF RAG
- **Interactive 3D Web:** React 19, Three.js / WebGL, Framer Motion, Lenis Physics`,
  },
};

const TECH_GROUPS = [
  {
    num: "001",
    title: "LANGUAGES & LOW-LEVEL",
    items: ["C++17 (STL)", "Python 3", "JavaScript (ES6+)", "C", "HTML5 / CSS3"],
  },
  {
    num: "002",
    title: "3D & FRONTEND MOTION",
    items: ["React 19", "Three.js / WebGL", "React Three Fiber", "Tailwind CSS", "Framer Motion"],
  },
  {
    num: "003",
    title: "AI & CLOUD INFRASTRUCTURE",
    items: ["Google Gemini API", "Edge-TTS Audio", "Firebase & Firestore", "GraphQL / REST", "Vercel Edge"],
  },
  {
    num: "004",
    title: "CS FUNDAMENTALS & WORKFLOW",
    items: ["Data Structures & Algorithms", "Multithreading", "Git & GitHub", "Linux / CLI", "System Design"],
  },
];

// ============================================================================
// 1. HEX / ASCII MATRIX SCRAMBLE TEXT ON HOVER & CLICK
// ============================================================================
function ScrambleText({ text }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);
  const chars = "0123456789ABCDEF/#*+";

  const triggerScramble = (targetText = text) => {
    clearInterval(timerRef.current);
    let iter = 0;
    timerRef.current = setInterval(() => {
      setDisplay(
        targetText
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < iter) return targetText[idx];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      iter += 0.7;
      if (iter >= targetText.length) {
        clearInterval(timerRef.current);
        setDisplay(targetText);
      }
    }, 20);
  };

  useEffect(() => {
    triggerScramble(text);
    return () => clearInterval(timerRef.current);
  }, [text]);

  return (
    <span onMouseEnter={() => triggerScramble(text)} onClick={() => triggerScramble(text)}>
      {display}
    </span>
  );
}

// ============================================================================
// 2. PIXELATED DITHERED SECTION WIPE DIVIDER
// ============================================================================
function PixelDitherTransition({ flip = false }) {
  const heights = [
    2, 5, 1, 7, 3, 6, 2, 8, 4, 2, 7, 5, 3, 8, 2, 6, 4, 7, 1, 5, 3, 6, 2, 4,
  ];
  return (
    <div
      className={`w-full overflow-hidden select-none pointer-events-none ${flip ? "bg-[#0D0D0D]" : "bg-[#F4F4F0]"
        }`}
    >
      <div
        className="grid h-8 sm:h-12 w-full"
        style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}
      >
        {heights.map((h, i) => (
          <div key={i} className="flex flex-col justify-end h-full">
            <div
              style={{ height: `${h * 11}%` }}
              className={flip ? "bg-[#F4F4F0] w-full" : "bg-[#0D0D0D] w-full"}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 3. LIVE PUNE IST CLOCK BADGE
// ============================================================================
function LiveIstBadge() {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeStr(formatted + " IST");
      } catch {
        setTimeStr("PUNE, IN");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-2.5 sm:px-3 py-1 font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-zinc-700">
      <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
      <span>PUNE · {timeStr || "IST"} · OPEN TO INTERNSHIPS</span>
    </div>
  );
}

// ============================================================================
// 4. HOVER + TAP ACTIVATED CONCENTRIC TYPOGRAPHY RINGS (Mobile/Tablet/Desktop)
// ============================================================================
function ConcentricTextRings({ isHovered, setIsHovered, label = "HOVER CORE", mobileLabel = "TAP CORE" }) {
  const rings = [
    {
      r: 235,
      size: 10.5,
      dur: "36s",
      reverse: false,
      text: "SHEVAM SONOWANAY • COMPUTER ENGINEERING '30 • FIRST PRINCIPLES ARCHITECTURE • ",
    },
    {
      r: 185,
      size: 10,
      dur: "28s",
      reverse: true,
      text: "C++17 STL • PYTHON MULTITHREADING • GEMINI AI AGENTS • WEBGL 3D SYSTEMS • ",
    },
    {
      r: 135,
      size: 9.5,
      dur: "22s",
      reverse: false,
      text: "ELEVATE 2027 • GITHUB 3D CITY • JARVIS VOICE OS • DSA VISUALIZER • ",
    },
    {
      r: 88,
      size: 8.5,
      dur: "16s",
      reverse: true,
      text: "09 SHIPPED REPOSITORIES • 60 FPS RENDERING • ADYPSOE PUNE • ",
    },
  ];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered((prev) => !prev)}
      className="group relative flex h-full w-full items-center justify-center cursor-pointer select-none overflow-hidden py-8 sm:py-0"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity duration-300"
        style={{
          backgroundImage: "radial-gradient(#a1a1aa 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div
        style={{
          transform: isHovered ? "scale(1.1)" : "scale(1)",
          transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
        }}
        className="w-[84%] max-w-[340px] sm:max-w-[440px] lg:max-w-[540px]"
      >
        <svg viewBox="-270 -270 540 540" className="w-full overflow-visible">
          <defs>
            {rings.map((ring, idx) => (
              <path
                key={idx}
                id={`ringPath-${label}-${idx}`}
                d={`M 0, 0 m -${ring.r}, 0 a ${ring.r},${ring.r} 0 1,1 ${ring.r * 2},0 a ${ring.r},${ring.r} 0 1,1 -${ring.r * 2},0`}
              />
            ))}
          </defs>

          {rings.map((ring, idx) => (
            <g
              key={idx}
              style={{
                animation: `${ring.reverse ? "spinCCW" : "spinCW"} ${ring.dur} linear infinite`,
                willChange: "transform",
              }}
            >
              <circle
                cx="0"
                cy="0"
                r={ring.r}
                fill="none"
                stroke={isHovered ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.08)"}
                strokeWidth="1"
              />
              <text
                fill={
                  isHovered
                    ? "#FFFFFF"
                    : idx === 0
                      ? "#F4F4F0"
                      : idx === 1
                        ? "#A1A1AA"
                        : "#71717A"
                }
                fontSize={ring.size}
                fontFamily="monospace"
                fontWeight="bold"
                letterSpacing="2.2"
              >
                <textPath href={`#ringPath-${label}-${idx}`}>{ring.text}</textPath>
              </text>
            </g>
          ))}

          <circle
            cx="0"
            cy="0"
            r="44"
            fill="#0D0D0D"
            stroke={isHovered ? "#FFFFFF" : "rgba(255,255,255,0.22)"}
            strokeWidth="1"
          />
        </svg>
      </div>

      <div
        style={{
          transform: isHovered ? "scale(0.95)" : "scale(1)",
          transition: "transform 0.25s ease",
        }}
        className="pointer-events-none absolute flex flex-col items-center justify-center text-center"
      >
        <span
          className={`border px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors duration-200 ${isHovered
            ? "border-white bg-white text-[#0D0D0D]"
            : "border-white/30 bg-[#0D0D0D]/90 text-white group-hover:border-white group-hover:bg-white group-hover:text-[#0D0D0D]"
            }`}
        >
          {isHovered ? (
            "CORE ENGAGED"
          ) : (
            <>
              <span className="sm:hidden">{mobileLabel}</span>
              <span className="hidden sm:inline">{label}</span>
            </>
          )}
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 5. TOUCH + MOUSE INTERACTIVE HALFTONE MATRIX CANVAS
// ============================================================================
function FastDotMatrixCanvas() {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999 });
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(wrapper);

    const render = (time) => {
      animId = requestAnimationFrame(render);
      if (!isVisibleRef.current) return;

      const t = time * 0.0016;
      const w = wrapper.clientWidth;
      const h = wrapper.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural blueprint grid
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      const gridStep = 36;
      for (let gx = 0; gx < w; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // 3D Isometric Wave Mesh + Crisp Retina Nodes
      const cols = 26;
      const rows = 18;
      const spacingX = w / (cols + 2);
      const spacingY = (h * 0.62) / rows;
      const offsetY = h * 0.22;

      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const baseX = (c + 1.5) * spacingX + (r - rows / 2) * 3.5;
          const distFromCenter = Math.hypot(c - cols / 2, r - rows / 2);
          const waveZ =
            Math.sin(distFromCenter * 0.48 - t * 2.4) * 16 +
            Math.cos(c * 0.35 + t) * 7;

          const mdx = baseX - pointerRef.current.x;
          const mdy = offsetY + r * spacingY - pointerRef.current.y;
          const mDist = Math.hypot(mdx, mdy);
          const lift = mDist < 120 ? (1 - mDist / 120) * -28 : 0;

          const py = offsetY + r * spacingY + waveZ + lift;
          if (c === 0) ctx.moveTo(baseX, py);
          else ctx.lineTo(baseX, py);
        }
        ctx.strokeStyle =
          r % 4 === 0 ? "rgba(52, 211, 153, 0.28)" : "rgba(244, 244, 240, 0.14)";
        ctx.lineWidth = r % 4 === 0 ? 1.25 : 0.85;
        ctx.stroke();
      }

      // Crisp Glowing Node Vertices
      for (let r = 0; r < rows; r += 2) {
        for (let c = 0; c < cols; c += 2) {
          const baseX = (c + 1.5) * spacingX + (r - rows / 2) * 3.5;
          const distFromCenter = Math.hypot(c - cols / 2, r - rows / 2);
          const waveZ =
            Math.sin(distFromCenter * 0.48 - t * 2.4) * 16 +
            Math.cos(c * 0.35 + t) * 7;

          const mdx = baseX - pointerRef.current.x;
          const mdy = offsetY + r * spacingY - pointerRef.current.y;
          const mDist = Math.hypot(mdx, mdy);
          const lift = mDist < 120 ? (1 - mDist / 120) * -28 : 0;
          const py = offsetY + r * spacingY + waveZ + lift;

          const isHot = mDist < 120;
          ctx.fillStyle = isHot
            ? "#34D399"
            : waveZ < -8
              ? "#FBBF24"
              : "rgba(255,255,255,0.75)";
          ctx.beginPath();
          ctx.arc(baseX, py, isHot ? 2.8 : 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const updatePointer = (clientX, clientY, target) => {
    const rect = target.getBoundingClientRect();
    pointerRef.current = { x: clientX - rect.left, y: clientY - rect.top };
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={(e) => updatePointer(e.clientX, e.clientY, e.currentTarget)}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
        }
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: -999, y: -999 };
      }}
      onTouchEnd={() => {
        pointerRef.current = { x: -999, y: -999 };
      }}
      className="relative h-[320px] sm:h-[400px] lg:h-[450px] w-full overflow-hidden rounded-2xl border border-zinc-700/90 bg-[#080808] shadow-2xl hover:border-white transition-colors duration-300"
    >
      <div className="pointer-events-none absolute top-3.5 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
        <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          RETINA 3D TOPOLOGY MESH
        </span>
        <span>60.0 FPS · TOUCH / CURSOR REACTIVE</span>
      </div>
      <canvas ref={canvasRef} className="h-full w-full block" />
      <div className="pointer-events-none absolute bottom-3.5 right-4 border border-zinc-700 bg-[#0D0D0D]/95 px-2.5 py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-300">
        DRAG OR HOVER TO PERTURB NODES
      </div>
    </div>
  );
}


// ============================================================================
// 6. ASCII DITHER CURTAIN SHOWCASE CARD (Mobile-Legible + Desktop Hover Decode)
// ============================================================================
function ShowcaseProjectCard({ proj, onSelect }) {
  const cardRef = useRef(null);
  const isLive = proj.liveUrl.includes("vercel.app");

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(proj)}
      className="showcase-card group relative cursor-pointer border border-zinc-800 bg-[#121212] flex flex-col justify-between overflow-hidden"
    >
      {/* Ultra-Crisp Vector Telemetry & Schematic Header */}
      <div className="relative h-28 sm:h-32 w-full overflow-hidden border-b border-zinc-800 bg-[#0A0A0A] px-6 flex items-center justify-between">
        <div
          className="pointer-events-none absolute inset-0 opacity-25 group-hover:opacity-45 transition-opacity duration-300"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative z-10 text-left">
          <div className="font-mono text-[10px] font-bold tracking-[0.22em] text-zinc-400 group-hover:text-white transition-colors">
            {proj.asciiTag}
          </div>
          <div className="mt-1.5 inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {proj.metric}
          </div>
        </div>

        {/* Crisp Animated SVG Telemetry Sparkline */}
        <svg
          viewBox="0 0 110 44"
          className="relative z-10 h-11 w-28 shrink-0 overflow-visible opacity-75 group-hover:opacity-100 transition-opacity"
        >
          <path
            d="M 2 34 L 22 26 L 42 30 L 64 14 L 86 18 L 108 4"
            fill="none"
            stroke="#34D399"
            strokeWidth="2"
          />
          <circle cx="64" cy="14" r="3" fill="#FBBF24" />
          <circle cx="108" cy="4" r="3.5" fill="#FFFFFF" />
        </svg>
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(244,244,240,0.09), transparent 70%)",
        }}
      />

      <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
            <span className="font-bold text-white">[{proj.num}]</span>
            <span className="rounded border border-zinc-700 bg-[#0D0D0D] px-2.5 py-0.5 text-zinc-200 group-hover:border-white transition-colors">
              {proj.category}
            </span>
          </div>

          <h3 className="mt-4 text-xl sm:text-3xl font-black tracking-tight text-white group-hover:translate-x-1 transition-transform duration-200">
            {proj.title}
          </h3>
          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-300">
            {proj.description}
          </p>
        </div>

        <div className="mt-6 sm:mt-7 pt-4 border-t border-zinc-800 group-hover:border-zinc-700 flex flex-wrap items-center justify-between gap-3 transition-colors">
          <div className="flex flex-wrap gap-1.5">
            {proj.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="border border-zinc-700 bg-[#0D0D0D] px-2.5 py-1 font-mono text-[10px] font-semibold text-zinc-200 group-hover:border-zinc-500 group-hover:text-white transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
          <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <span>{isLive ? "LIVE DEMO" : "ARCHITECTURE"}</span>
            <span className="inline-block transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-200">
              {isLive ? "↗" : "→"}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 7. DEVELOPER COMMAND PALETTE (Ctrl + K / Cmd + K)
// ============================================================================
function CommandPalette({ isOpen, onClose, onNavigate, onSelectProject, onCopyEmail }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const actions = [
    {
      group: "NAVIGATION",
      label: "Go to Top / Hero Stage",
      hint: "#hero",
      run: () => onNavigate("#hero"),
    },
    {
      group: "NAVIGATION",
      label: "Go to System Architecture & Matrix",
      hint: "#architecture",
      run: () => onNavigate("#architecture"),
    },
    {
      group: "NAVIGATION",
      label: "Go to Interactive Source Explorer (IDE)",
      hint: "#repo",
      run: () => onNavigate("#repo"),
    },
    {
      group: "NAVIGATION",
      label: "Go to Engineered Showcase (09 Builds)",
      hint: "#showcase",
      run: () => onNavigate("#showcase"),
    },
    {
      group: "NAVIGATION",
      label: "Go to Technical Arsenal & Outro Terminal",
      hint: "#arsenal",
      run: () => onNavigate("#arsenal"),
    },
    {
      group: "QUICK ACTIONS",
      label: "Copy Email Address (" + EMAIL_ADDRESS + ")",
      hint: "CLIPBOARD",
      run: () => onCopyEmail(),
    },
    {
      group: "QUICK ACTIONS",
      label: "Open GitHub Profile (@shevam-sonowanay)",
      hint: "EXTERNAL ↗",
      run: () => window.open(GITHUB_PROFILE, "_blank", "noreferrer"),
    },
    {
      group: "QUICK ACTIONS",
      label: "Open LinkedIn Profile",
      hint: "EXTERNAL ↗",
      run: () => window.open(LINKEDIN_PROFILE, "_blank", "noreferrer"),
    },
    ...PROJECTS.map((p) => ({
      group: "PROJECTS",
      label: `[${p.num}] ${p.title} — ${p.category}`,
      hint: "INSPECT",
      run: () => onSelectProject(p),
    })),
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-16 sm:pt-24 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-zinc-700 bg-[#0D0D0D] text-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3.5 font-mono text-base sm:text-xs">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filtered[0]) {
                    filtered[0].run();
                    onClose();
                  }
                }}
                placeholder="Type a project, section, or command..."
                className="w-full bg-transparent text-base sm:text-xs text-white placeholder-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="border border-zinc-700 px-2 py-0.5 text-[10px] text-zinc-400 hover:text-white"
              >
                ESC
              </button>
            </div>

            <div data-lenis-prevent className="max-h-72 sm:max-h-80 overflow-y-auto overscroll-contain p-2 font-mono text-xs">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      item.run();
                      onClose();
                    }}
                    className="group flex w-full items-center justify-between gap-2 px-3 py-3 sm:py-2.5 text-left hover:bg-white hover:text-[#0D0D0D] transition-colors"
                  >
                    <div className="truncate">
                      <span className="mr-2 text-[9px] uppercase tracking-widest text-zinc-500 group-hover:text-zinc-600">
                        {item.group}
                      </span>
                      <span className="font-bold">{item.label}</span>
                    </div>
                    <span className="shrink-0 flex items-center gap-1 text-[10px] text-zinc-400 group-hover:text-[#0D0D0D]">
                      {item.hint}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============================================================================
// PROCEDURAL WEB AUDIO ENGINE (Soft Ambient Music Loop + Tactile Hover/Click SFX)
// ============================================================================
class PortfolioAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.droneNodes = null;
    this.arpeggioTimer = null;
    this.lastHoverTime = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (val) {
      this.init();
      this.startAmbientMusic();
    } else {
      this.stopAmbientMusic();
    }
  }

  startAmbientMusic() {
    if (!this.ctx || this.arpeggioTimer) return;
    try {
      this.droneNodes = { active: true };

      // Lush, warm ambient chord progression (Fmaj9 -> Em7 -> Dm9 -> Cmaj9)
      const chords = [
        [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
        [164.81, 196.0, 246.94, 293.66, 392.0],  // Em7
        [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
        [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
      ];
      let chordIndex = 0;

      const playWarmChord = () => {
        if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
        const now = this.ctx.currentTime;
        const notes = chords[chordIndex % chords.length];
        chordIndex++;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(380, now);
        filter.frequency.linearRampToValueAtTime(620, now + 2.4);
        filter.frequency.linearRampToValueAtTime(340, now + 5.2);

        const chordGain = this.ctx.createGain();
        chordGain.gain.setValueAtTime(0.0001, now);
        chordGain.gain.exponentialRampToValueAtTime(0.028, now + 1.6);
        chordGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.4);

        filter.connect(chordGain);
        chordGain.connect(this.ctx.destination);

        notes.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          osc.detune.setValueAtTime((idx - 2) * 5, now); // Subtle analog chorus warmth
          osc.connect(filter);
          osc.start(now);
          osc.stop(now + 5.5);
        });
      };

      playWarmChord();
      this.arpeggioTimer = setInterval(playWarmChord, 4800);
    } catch { }
  }

  stopAmbientMusic() {
    if (this.arpeggioTimer) {
      clearInterval(this.arpeggioTimer);
      this.arpeggioTimer = null;
    }
    this.droneNodes = null;
  }

  playHoverTick() {
    if (!this.enabled || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverTime < 65) return;
    this.lastHoverTime = nowMs;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine"; // Soft, warm tap instead of harsh triangle buzz
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.022);

      gain.gain.setValueAtTime(0.014, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.026);
    } catch { }
  }

  playClickPulse() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(1040, now + 0.075);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } catch { }
  }

  playBootChord() {
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [261.63, 329.63, 392.0, 523.25].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.055);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.028, now + idx * 0.055 + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.9);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.95);
      });
    } catch { }
  }
}


const soundFX = new PortfolioAudioEngine();
// ============================================================================
// UNLIMITED-TIME BRUTALIST INTRO CURTAIN ("Welcome to my portfolio" / "Shevam Sonowanay")
// ============================================================================
function BrutalistIntroCurtain({ onComplete, onEnableAudio }) {
  const [percent, setPercent] = useState(0);
  const [splitting, setSplitting] = useState(false);
  const finishedRef = useRef(false);

  const launchPortfolio = (withSound) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (withSound) {
      onEnableAudio(true);
      soundFX.playBootChord();
    }
    setSplitting(true);
    setTimeout(() => onComplete(), 720);
  };

  useEffect(() => {
    const start = performance.now();
    const duration = 1400;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(100, Math.floor((elapsed / duration) * 100));
      setPercent(progress);
      if (progress < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKey = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        launchPortfolio(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden select-none">
      {/* Top Matte-Obsidian Curtain */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: splitting ? "-102%" : 0 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="relative flex-1 bg-[#0D0D0D] text-[#F4F4F0] px-5 sm:px-10 pt-6 sm:pt-8 flex flex-col justify-between border-b border-zinc-800"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage: "radial-gradient(#a1a1aa 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] sm:text-xs uppercase tracking-widest text-zinc-400">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            SHEVAM.DEV // SYSTEM READY
          </span>
          <button
            type="button"
            onClick={() => launchPortfolio(false)}
            className="border border-zinc-700 bg-zinc-900/80 px-3 py-1 text-[10px] font-bold text-zinc-300 hover:border-white hover:bg-white hover:text-[#0D0D0D] transition-colors"
          >
            ENTER SILENTLY ↗
          </button>
        </div>

        {/* Centerpiece Typography: "WELCOME TO MY PORTFOLIO" + "SHEVAM SONOWANAY" */}
        <div className="relative z-10 my-auto py-2 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-emerald-400"
          >
            WELCOME TO MY PORTFOLIO
          </motion.div>

          <div className="mt-2 sm:mt-3 overflow-hidden">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full font-black uppercase tracking-tighter leading-[0.88] text-[#F4F4F0]"
              style={{
                fontSize: "clamp(2.2rem, 9.2vw, 8.8rem)",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              SHEVAM SONOWANAY
            </motion.h1>

          </div>
        </div>
      </motion.div>

      {/* Bottom Daylight-Contrast Curtain */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: splitting ? "102%" : 0 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="relative flex-1 bg-[#F4F4F0] text-[#0D0D0D] px-5 sm:px-10 pb-6 sm:pb-8 pt-6 flex flex-col justify-between"
      >
        <div className="my-auto mx-auto flex flex-col items-center text-center max-w-lg space-y-4">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <svg
              viewBox="-50 -50 100 100"
              className="h-full w-full"
              style={{ animation: "spinCW 14s linear infinite" }}
            >
              <circle
                cx="0"
                cy="0"
                r="42"
                fill="none"
                stroke="#0D0D0D"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
            <span className="absolute border-2 border-[#0D0D0D] bg-[#0D0D0D] px-2.5 py-1 font-mono text-sm font-black text-[#F4F4F0]">
              SS
            </span>
          </div>

          <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-zinc-600">
            C++17 · PYTHON · REACT · THREE.JS · GEMINI AI · ADYPSOE PUNE &apos;30
          </p>

          <button
            type="button"
            onClick={() => launchPortfolio(true)}
            className="brutal-btn-dark bg-[#0D0D0D] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-white"
          >
            ENTER WITH SOUND &amp; SFX ↗
          </button>
        </div>

        {/* Bottom Live Progress Bar */}
        <div className="space-y-2">
          <div className="h-[3px] w-full bg-zinc-300 overflow-hidden">
            <div
              style={{ width: `${percent}%` }}
              className="h-full bg-[#0D0D0D] transition-all duration-75"
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-zinc-600">
            <span>{percent === 100 ? "SYSTEMS READY — CLICK TO ENTER" : "INITIALIZING 09 SYSTEMS..."}</span>
            <span className="text-[#0D0D0D]">{String(percent).padStart(3, "0")}%</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ============================================================================
// FULL-VIEWPORT REALISTIC ANATOMICAL NAMASTE CLOSING CURTAIN
// ============================================================================
function NamasteClosingCurtain({ onReplayIntro, onBackToTop }) {
  const finaleRef = useRef(null);
  const { scrollYProgress: rawFinale } = useScroll({
    target: finaleRef,
    offset: ["start end", "end end"],
  });
  const smoothFinale = useSpring(rawFinale, { stiffness: 90, damping: 24 });

  // Left & right full-screen obsidian doors sweep inward to close the website
  const leftDoorX = useTransform(smoothFinale, [0.1, 0.72], ["-100%", "0%"]);
  const rightDoorX = useTransform(smoothFinale, [0.1, 0.72], ["100%", "0%"]);

  // Hands tilt from open welcoming posture (-16deg / +16deg) to pressed palm-to-palm (0deg)
  const leftHandRotate = useTransform(smoothFinale, [0.55, 0.88], [-16, 0]);
  const rightHandRotate = useTransform(smoothFinale, [0.55, 0.88], [16, 0]);
  const handScale = useTransform(smoothFinale, [0.65, 0.95], [0.94, 1.05]);
  const auraOpacity = useTransform(smoothFinale, [0.72, 0.92], [0, 1]);

  // Final "THANK YOU" & Replay controls fade in once hands close together
  const closingTextOpacity = useTransform(smoothFinale, [0.76, 0.94], [0, 1]);
  const closingTextY = useTransform(smoothFinale, [0.76, 0.94], [24, 0]);

  return (
    <section ref={finaleRef} className="relative h-[230vh] bg-[#F4F4F0]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background Prompt Visible Just Before the Hands Sweep In */}
        <div className="text-center px-6 select-none">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-zinc-500">
            [ END OF TRANSMISSION ]
          </div>
          <div className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-[#0D0D0D]">
            Keep scrolling to close session...
          </div>
        </div>

        {/* Soft Warm Halo Behind Joined Hands */}
        <motion.div
          style={{ opacity: auraOpacity }}
          className="pointer-events-none absolute z-20 h-72 w-72 rounded-full bg-amber-300/15 blur-3xl"
        />

        {/* LEFT FULL-HEIGHT CURTAIN DOOR + REALISTIC LEFT HUMAN HAND */}
        <motion.div
          style={{ x: leftDoorX, willChange: "transform" }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[#0D0D0D] border-r border-zinc-800 flex items-center justify-end overflow-visible z-20"
        >
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: "radial-gradient(#a1a1aa 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          <motion.svg
            style={{
              rotate: leftHandRotate,
              scale: handScale,
              transformOrigin: "260px 360px",
            }}
            viewBox="0 0 260 440"
            className="h-[72vh] max-h-[580px] w-auto overflow-visible translate-x-[1px] drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)]"
            fill="none"
          >
            <defs>
              <linearGradient id="leftSkinGrad" x1="130" y1="80" x2="258" y2="290" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4D4D8" />
                <stop offset="45%" stopColor="#F4F4F0" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
              <linearGradient id="leftThumbGrad" x1="185" y1="190" x2="252" y2="290" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A1A1AA" />
                <stop offset="55%" stopColor="#E4E4E7" />
                <stop offset="100%" stopColor="#F4F4F0" />
              </linearGradient>
              <linearGradient id="leftSleeveGrad" x1="-30" y1="320" x2="210" y2="430" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#09090B" />
                <stop offset="100%" stopColor="#27272A" />
              </linearGradient>
            </defs>

            {/* Tailored Dark Sleeve & Crisp White Shirt Cuff */}
            <path
              d="M -60 445 L 128 308 L 214 346 L 78 445 Z"
              fill="url(#leftSleeveGrad)"
              stroke="#52525B"
              strokeWidth="1.6"
            />
            <path
              d="M 124 311 L 146 294 L 224 328 L 208 348 Z"
              fill="#F4F4F0"
              stroke="#0D0D0D"
              strokeWidth="1.8"
            />
            <circle cx="152" cy="316" r="3" fill="#0D0D0D" />

            {/* Anatomical Left Palm & Tapered Fingers */}
            <path
              d="M 146 294
                 C 134 260, 138 214, 156 168
                 L 192 76
                 C 196 64, 207 64, 209 76
                 L 196 146
                 L 217 48
                 C 221 36, 232 36, 233 50
                 L 223 142
                 L 239 38
                 C 242 26, 257 26, 258 40
                 L 258 282
                 C 258 308, 241 324, 224 328 Z"
              fill="url(#leftSkinGrad)"
              stroke="#0D0D0D"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Realistic Fingernails on Pinky, Ring & Middle Tips */}
            <path d="M 195 74 C 198 67, 205 67, 207 74 C 204 78, 198 78, 195 74 Z" fill="#FFFFFF" stroke="#71717A" strokeWidth="1" />
            <path d="M 220 46 C 223 39, 230 39, 232 46 C 229 50, 223 50, 220 46 Z" fill="#FFFFFF" stroke="#71717A" strokeWidth="1" />
            <path d="M 242 36 C 245 29, 253 29, 255 36 C 252 40, 245 40, 242 36 Z" fill="#FFFFFF" stroke="#71717A" strokeWidth="1" />

            {/* Sculpted Thumb & Thenar Muscle */}
            <path
              d="M 224 312
                 C 243 286, 250 240, 246 182
                 C 244 162, 231 158, 223 174
                 C 214 198, 206 234, 190 268"
              fill="url(#leftThumbGrad)"
              stroke="#0D0D0D"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Thumb Nail & Crease */}
            <path d="M 239 175 C 243 168, 246 174, 245 184 C 241 184, 238 180, 239 175 Z" fill="#FFFFFF" stroke="#71717A" strokeWidth="0.9" />
            <path d="M 227 214 L 238 216" stroke="#52525B" strokeWidth="1.3" strokeLinecap="round" />

            {/* Deep Finger Shadows & Anatomical Knuckle Folds */}
            <path d="M 196 146 L 175 218" stroke="#3F3F46" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 223 142 L 207 222" stroke="#3F3F46" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 185 114 L 198 117" stroke="#71717A" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M 178 142 L 191 145" stroke="#71717A" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M 213 96 L 226 98" stroke="#71717A" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M 209 128 L 222 130" stroke="#71717A" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M 237 84 L 251 86" stroke="#71717A" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M 235 118 L 249 120" stroke="#71717A" strokeWidth="1.2" strokeLinecap="round" />
          </motion.svg>
        </motion.div>

        {/* RIGHT FULL-HEIGHT CURTAIN DOOR + REALISTIC RIGHT HUMAN HAND */}
        <motion.div
          style={{ x: rightDoorX, willChange: "transform" }}
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#0D0D0D] border-l border-zinc-800 flex items-center justify-start overflow-visible z-20"
        >
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: "radial-gradient(#a1a1aa 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          <motion.svg
            style={{
              rotate: rightHandRotate,
              scale: handScale,
              transformOrigin: "0px 360px",
            }}
            viewBox="0 0 260 440"
            className="h-[72vh] max-h-[580px] w-auto overflow-visible -translate-x-[1px] drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)]"
            fill="none"
          >
            <defs>
              <linearGradient id="rightSkinGrad" x1="130" y1="80" x2="2" y2="290" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A1A1AA" />
                <stop offset="45%" stopColor="#D4D4D8" />
                <stop offset="100%" stopColor="#F4F4F0" />
              </linearGradient>
              <linearGradient id="rightThumbGrad" x1="75" y1="190" x2="8" y2="290" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#71717A" />
                <stop offset="55%" stopColor="#D4D4D8" />
                <stop offset="100%" stopColor="#E4E4E7" />
              </linearGradient>
              <linearGradient id="rightSleeveGrad" x1="290" y1="320" x2="50" y2="430" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#09090B" />
                <stop offset="100%" stopColor="#27272A" />
              </linearGradient>
            </defs>

            {/* Tailored Dark Sleeve & Crisp White Shirt Cuff */}
            <path
              d="M 320 445 L 132 308 L 46 346 L 182 445 Z"
              fill="url(#rightSleeveGrad)"
              stroke="#52525B"
              strokeWidth="1.6"
            />
            <path
              d="M 136 311 L 114 294 L 36 328 L 52 348 Z"
              fill="#E4E4E7"
              stroke="#0D0D0D"
              strokeWidth="1.8"
            />
            <circle cx="108" cy="316" r="3" fill="#0D0D0D" />

            {/* Anatomical Right Palm & Tapered Fingers */}
            <path
              d="M 114 294
                 C 126 260, 122 214, 104 168
                 L 68 76
                 C 64 64, 53 64, 51 76
                 L 64 146
                 L 43 48
                 C 39 36, 28 36, 27 50
                 L 37 142
                 L 21 38
                 C 18 26, 3 26, 2 40
                 L 2 282
                 C 2 308, 19 324, 36 328 Z"
              fill="url(#rightSkinGrad)"
              stroke="#0D0D0D"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Realistic Fingernails on Pinky, Ring & Middle Tips */}
            <path d="M 65 74 C 62 67, 55 67, 53 74 C 56 78, 62 78, 65 74 Z" fill="#F4F4F0" stroke="#71717A" strokeWidth="1" />
            <path d="M 40 46 C 37 39, 30 39, 28 46 C 31 50, 37 50, 40 46 Z" fill="#F4F4F0" stroke="#71717A" strokeWidth="1" />
            <path d="M 18 36 C 15 29, 7 29, 5 36 C 8 40, 15 40, 18 36 Z" fill="#F4F4F0" stroke="#71717A" strokeWidth="1" />

            {/* Sculpted Thumb & Thenar Muscle */}
            <path
              d="M 36 312
                 C 17 286, 10 240, 14 182
                 C 16 162, 29 158, 37 174
                 C 46 198, 54 234, 70 268"
              fill="url(#rightThumbGrad)"
              stroke="#0D0D0D"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Thumb Nail & Crease */}
            <path d="M 21 175 C 17 168, 14 174, 15 184 C 19 184, 22 180, 21 175 Z" fill="#F4F4F0" stroke="#71717A" strokeWidth="0.9" />
            <path d="M 33 214 L 22 216" stroke="#52525B" strokeWidth="1.3" strokeLinecap="round" />

            {/* Deep Finger Shadows & Anatomical Knuckle Folds */}
            <path d="M 64 146 L 85 218" stroke="#3F3F46" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 37 142 L 53 222" stroke="#3F3F46" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 75 114 L 62 117" stroke="#52525B" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M 82 142 L 69 145" stroke="#52525B" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M 47 96 L 34 98" stroke="#52525B" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M 51 128 L 38 130" stroke="#52525B" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M 23 84 L 9 86" stroke="#52525B" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M 25 118 L 11 120" stroke="#52525B" strokeWidth="1.2" strokeLinecap="round" />
          </motion.svg>
        </motion.div>

        {/* FINAL CENTER OVERLAY ONCE THE TWO HANDS PRESS TOGETHER */}
        <motion.div
          style={{ opacity: closingTextOpacity, y: closingTextY }}
          className="relative z-30 flex flex-col items-center justify-between h-full w-full px-5 py-10 text-center pointer-events-none"
        >
          <div className="border border-zinc-700 bg-[#0D0D0D]/90 px-4 py-1.5 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-emerald-400">
            धन्यवाद · NAMASTE · PUNE, INDIA
          </div>

          <div className="mt-auto w-full max-w-4xl border border-zinc-800 bg-[#0D0D0D]/95 p-6 sm:p-8 backdrop-blur-md pointer-events-auto shadow-2xl">
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
              Thank you for visiting my portfolio.
            </h2>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              SHEVAM SONOWANAY · B.TECH COMPUTER ENGINEERING &apos;30 · ADYPSOE PUNE
            </p>

            {/* Self-Drawing Calligraphic Signature */}
            <div className="mt-5 pt-4 border-t border-zinc-800/80 flex flex-col items-center">
              <svg
                viewBox="0 0 380 86"
                className="h-16 sm:h-20 w-auto overflow-visible"
                fill="none"
              >
                {/* Flowing Hand-Written "Shevam" Signature Stroke */}
                <motion.path
                  d="M 38 46 C 24 44, 18 28, 34 22 C 50 16, 56 36, 36 52 C 22 64, 14 58, 28 48 C 46 36, 62 18, 66 14 L 56 54 C 64 42, 74 36, 78 44 C 80 50, 88 52, 96 44 C 102 38, 96 34, 92 42 C 88 50, 98 54, 110 44 L 118 38 L 124 50 L 134 38 C 142 48, 152 50, 160 42 C 166 36, 158 34, 154 42 C 150 50, 162 52, 174 42 L 180 38 L 178 50 C 184 40, 192 38, 196 46 C 200 38, 208 38, 212 48 C 218 54, 232 48, 246 42"
                  stroke="#F4F4F0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0.15, opacity: 1 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Flowing "Sonowanay" Monogram & Underline Flourish */}
                <motion.path
                  d="M 262 34 C 252 32, 248 22, 260 18 C 272 14, 274 28, 260 38 C 250 45, 256 50, 272 44 C 284 40, 294 42, 304 44 C 316 46, 330 40, 344 36 M 68 68 C 148 58, 248 56, 336 62"
                  stroke="#34D399"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0.15, opacity: 1 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 1.35, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-500">
                SIGNED · SHEVAM SONOWANAY
              </span>
            </div>


          </div>
        </motion.div>
      </div>
    </section>
  );
}



export default function App() {
  const [heroRingsHovered, setHeroRingsHovered] = useState(false);
  const [outroRingsHovered, setOutroRingsHovered] = useState(false);
  const [activeFile, setActiveFile] = useState("shevam_core.cpp");
  const [editorText, setEditorText] = useState(REPO_FILES["shevam_core.cpp"].content);
  const [terminalLines, setTerminalLines] = useState([
    "$ " + REPO_FILES["shevam_core.cpp"].runCmd,
    REPO_FILES["shevam_core.cpp"].runLogs[3],
  ]);
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [copiedClone, setCopiedClone] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [audioOn, setAudioOn] = useState(false);

  const toggleAudio = (forceState) => {
    const next = typeof forceState === "boolean" ? forceState : !audioOn;
    setAudioOn(next);
    soundFX.setEnabled(next);
  };

  const lenisRef = useRef(null);

  // Global Ctrl+K / Cmd+K Shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Global Letter-Mobility Scramble + Click Sound on Every Button / Link
  useEffect(() => {
    const chars = "0123456789ABCDEF/#*+";
    const handleGlobalClick = (e) => {
      const btn = e.target.closest("button, a");
      if (!btn) return;

      soundFX.playClickPulse();

      if (btn.dataset.scrambling === "true") return;

      const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue && node.nodeValue.trim().length > 1) {
          textNodes.push({ node, original: node.nodeValue });
        }
      }
      if (textNodes.length === 0) return;

      btn.dataset.scrambling = "true";
      btn.style.transform = "translateY(1px)";
      setTimeout(() => {
        btn.style.transform = "";
      }, 140);

      let iter = 0;
      const maxLen = Math.max(...textNodes.map((t) => t.original.length));
      const interval = setInterval(() => {
        textNodes.forEach(({ node: tNode, original }) => {
          tNode.nodeValue = original
            .split("")
            .map((ch, idx) => {
              if (ch === " " || ch === "\n") return ch;
              if (idx < iter) return original[idx];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");
        });
        iter += 0.85;
        if (iter >= maxLen) {
          clearInterval(interval);
          textNodes.forEach(({ node: tNode, original }) => {
            tNode.nodeValue = original;
          });
          delete btn.dataset.scrambling;
        }
      }, 20);
    };

    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, []);

  // Global Tactile Hover Tick Sound Effect on Buttons, Links & Cards
  useEffect(() => {
    const handleGlobalHover = (e) => {
      const interactive = e.target.closest(
        "button, a, .showcase-card, .brutal-box-light"
      );
      if (interactive) {
        soundFX.playHoverTick();
      }
    };
    document.addEventListener("mouseover", handleGlobalHover, { passive: true });
    return () => document.removeEventListener("mouseover", handleGlobalHover);
  }, []);


  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);


  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const scrollToSelector = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    scrollToSelector(selector);
  };

  const handleSelectRepoFile = (fileName) => {
    setActiveFile(fileName);
    setEditorText(REPO_FILES[fileName].content);
    setTerminalLines([
      "$ " + REPO_FILES[fileName].runCmd,
      REPO_FILES[fileName].runLogs[REPO_FILES[fileName].runLogs.length - 1],
    ]);
  };

  const handleRunBuild = () => {
    if (isRunningCode) return;
    setIsRunningCode(true);
    const fileData = REPO_FILES[activeFile];
    setTerminalLines(["$ " + fileData.runCmd]);

    fileData.runLogs.forEach((log, idx) => {
      setTimeout(() => {
        setTerminalLines((prev) => [...prev, log]);
        if (idx === fileData.runLogs.length - 1) {
          setIsRunningCode(false);
        }
      }, (idx + 1) * 240);
    });
  };

  const tunnelRef = useRef(null);
  const { scrollYProgress: rawTunnel } = useScroll({
    target: tunnelRef,
    offset: ["start start", "end end"],
  });
  const smoothTunnel = useSpring(rawTunnel, { stiffness: 100, damping: 24 });

  const irisScale = useTransform(smoothTunnel, [0, 0.55], [0.22, 1.65]);
  const statContentOpacity = useTransform(smoothTunnel, [0.35, 0.6], [0, 1]);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyCloneCommand = (repoUrl) => {
    navigator.clipboard.writeText(`git clone ${repoUrl}.git`);
    setCopiedClone(true);
    setTimeout(() => setCopiedClone(false), 2000);
  };

  const filteredProjects =
    activeFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  const sprintRows = [
    { day: "PHASE 01", task: "C++17 · STL · ALGORITHMIC COMPLEXITY", badge: "O(log n)" },
    { day: "PHASE 02", task: "PYTHON 3 · GEMINI AI · MULTITHREADED VOICE", badge: "42 MS" },
    { day: "PHASE 03", task: "REACT 19 · THREE.JS · WEBGL SHADERS", badge: "60 FPS" },
    { day: "PHASE 04", task: "FIREBASE · GRAPHQL · VERCEL SERVERLESS", badge: "EDGE" },
    { day: "PHASE 05", task: "ELEVATE 2027 & GITHUB 3D CITY DEPLOYED", badge: "LIVE" },
  ];

  return (
    <div className="bg-[#F4F4F0] text-[#0D0D0D] font-sans selection:bg-[#0D0D0D] selection:text-[#F4F4F0] overflow-x-clip">
      {showIntro && (
        <BrutalistIntroCurtain
          onComplete={() => {
            window.scrollTo(0, 0);
            if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
            setShowIntro(false);
          }}
          onEnableAudio={(state) => toggleAudio(state)}
        />
      )}


      <style>{`
        @keyframes spinCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spinCCW { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }

        .brutal-btn-dark {
          transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
        }
        @media (hover: hover) {
          .brutal-btn-dark:hover {
            transform: translate(-3px, -3px);
            box-shadow: 4px 4px 0px #71717a;
          }
        }
        .brutal-btn-dark:active {
          transform: translate(0px, 0px);
          box-shadow: 0px 0px 0px #71717a;
        }

        .brutal-btn-outline {
          transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, color 0.2s ease;
        }
        @media (hover: hover) {
          .brutal-btn-outline:hover {
            transform: translate(-3px, -3px);
            box-shadow: 4px 4px 0px #0D0D0D;
            background-color: #ffffff;
          }
        }
        .brutal-btn-outline:active {
          transform: translate(0px, 0px);
          box-shadow: 0px 0px 0px #0D0D0D;
        }

        .showcase-card {
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
        }
        @media (hover: hover) {
          .showcase-card:hover {
            transform: translate(-4px, -4px);
            border-color: #F4F4F0;
            box-shadow: 6px 6px 0px #F4F4F0;
          }
        }

        .brutal-capsule-dark {
          transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s ease, color 0.18s ease;
        }
        @media (hover: hover) {
          .brutal-capsule-dark:hover {
            transform: translate(-2px, -2px);
            box-shadow: 3px 3px 0px #F4F4F0;
            border-color: #F4F4F0;
          }
        }

        .brutal-box-light {
          transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.22s ease;
        }
        @media (hover: hover) {
          .brutal-box-light:hover {
            transform: translate(-3px, -3px);
            border-color: #0D0D0D;
            box-shadow: 5px 5px 0px #0D0D0D;
          }
        }
      `}</style>

      {/* =====================================================================
          RESPONSIVE FLOATING ARCHITECTURAL DOCK NAVBAR + ⌘K + SFX TOGGLE
         ===================================================================== */}
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-40 flex justify-center px-2 sm:px-4 pointer-events-none">
        <div className="pointer-events-auto flex max-w-[96vw] flex-col items-center rounded-xl border border-zinc-700/90 bg-[#141414]/95 px-1.5 sm:px-2 py-1.5 text-white shadow-2xl">
          <div className="flex max-w-full items-center gap-0.5 sm:gap-1 overflow-x-auto font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, "#hero")}
              className="shrink-0 rounded-lg bg-white px-2.5 sm:px-3 py-1 text-[#0D0D0D] hover:bg-zinc-200 transition-colors"
            >
              SHEVAM.DEV
            </a>
            {[
              { label: "ARCH", fullLabel: "ARCHITECTURE", href: "#architecture" },
              { label: "REPO", fullLabel: "THE REPO", href: "#repo" },
              { label: "BUILDS", fullLabel: "SHOWCASE", href: "#showcase" },
              { label: "STACK", fullLabel: "ARSENAL", href: "#arsenal" },
            ].map((nav) => (
              <a
                key={nav.fullLabel}
                href={nav.href}
                onClick={(e) => scrollToSection(e, nav.href)}
                className="shrink-0 rounded-lg px-2 sm:px-3 py-1 text-zinc-300 hover:bg-white hover:text-[#0D0D0D] transition-all duration-150"
              >
                <span className="sm:hidden">{nav.label}</span>
                <span className="hidden sm:inline">
                  <ScrambleText text={nav.fullLabel} />
                </span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              title="Open Command Palette (Ctrl + K)"
              className="ml-0.5 shrink-0 flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2 sm:px-2.5 py-1 text-[10px] text-zinc-300 hover:border-white hover:bg-white hover:text-[#0D0D0D] transition-all"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>
            <button
              type="button"
              onClick={() => toggleAudio()}
              title="Toggle Ambient Music & Hover Sound Effects"
              className={`ml-0.5 shrink-0 rounded-lg border px-2 py-1 text-[10px] font-bold transition-all ${audioOn
                ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-white hover:text-white"
                }`}
            >
              {audioOn ? "SFX:ON" : "SFX:OFF"}
            </button>
          </div>
          <div className="hidden sm:block mt-1 w-full border-t border-zinc-800 pt-1 text-center font-mono text-[9px] uppercase tracking-widest text-zinc-400">
            B.TECH COMPUTER ENGINEERING &apos;30 · ADYPSOE PUNE · 09 SHIPPED BUILDS
          </div>
        </div>
      </header>

      {/* =====================================================================
          ACT 1: SPLIT-SCREEN BRUTALIST HERO
         ===================================================================== */}
      <section
        id="hero"
        className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 border-b border-zinc-300"
      >
        <div className="flex flex-col justify-between bg-[#F4F4F0] px-5 sm:px-12 lg:px-14 pt-24 sm:pt-32 pb-8 sm:pb-10">
          <div className="my-auto max-w-lg space-y-5 sm:space-y-6">
            <LiveIstBadge />

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#0D0D0D]"
            >
              The code engineers don&apos;t reinvent.
            </motion.h1>

            <p className="text-sm sm:text-base leading-relaxed text-zinc-600">
              C++17, Python, React, Three.js, and Gemini AI pipelines—architected from first
              principles with zero tutorial bloat. Explore 9 live repositories and interactive
              systems built during my first year at ADYPSOE Pune.
            </p>

            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#showcase"
                onClick={(e) => scrollToSection(e, "#showcase")}
                className="brutal-btn-dark text-center bg-[#0D0D0D] px-6 py-3.5 sm:py-3 font-mono text-xs font-bold uppercase tracking-widest text-white"
              >
                <ScrambleText text="EXPLORE 09 BUILDS" />
              </a>
              <a
                href="#repo"
                onClick={(e) => scrollToSection(e, "#repo")}
                className="brutal-btn-outline text-center border border-zinc-900 bg-transparent px-6 py-3.5 sm:py-3 font-mono text-xs font-bold uppercase tracking-widest text-[#0D0D0D]"
              >
                <ScrambleText text="INSPECT LIVE REPO" />
              </a>
            </div>
          </div>

          <div className="pt-8 sm:pt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            <span>↓ SCROLL TO DIVE IN</span>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hover:text-[#0D0D0D] transition-colors"
            >
              <span className="sm:hidden">TAP ⌘K FOR QUICK JUMP</span>
              <span className="hidden sm:inline">PRESS CTRL + K FOR QUICK JUMP</span>
            </button>
          </div>
        </div>

        <div className="relative min-h-[380px] sm:min-h-[480px] lg:min-h-screen bg-[#0D0D0D] text-white">
          <ConcentricTextRings
            isHovered={heroRingsHovered}
            setIsHovered={setHeroRingsHovered}
            label="HOVER CORE"
            mobileLabel="TAP CORE"
          />
        </div>
      </section>

      {/* =====================================================================
          ACT 2: IRIS TUNNEL ZOOM -> `~09` SHIPPED SYSTEMS SPRINT LEDGER
         ===================================================================== */}
      <section ref={tunnelRef} className="relative h-[145vh] sm:h-[200vh] bg-[#0D0D0D]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <motion.div
            style={{ scale: irisScale, willChange: "transform" }}
            className="pointer-events-none absolute h-[95vmax] w-[95vmax] rounded-full bg-[#F4F4F0]"
          />

          <motion.div
            style={{ opacity: statContentOpacity }}
            className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 sm:gap-12 px-5 sm:px-14 lg:grid-cols-12 text-[#0D0D0D]"
          >
            <div className="lg:col-span-5 space-y-3 sm:space-y-4">
              <p className="text-base sm:text-xl font-medium leading-snug text-zinc-800">
                Shipping real software beats passive tutorials every single time.
              </p>
              <p className="hidden sm:block text-xs sm:text-sm leading-relaxed text-zinc-500">
                From WebGL cyberpunk commit cities to multithreaded voice assistants, every build is
                engineered end-to-end and deployed live.
              </p>

              <div className="pt-2 sm:pt-6 text-6xl sm:text-9xl font-black tracking-tighter leading-none">
                ~09
              </div>
              <div className="border-t border-zinc-300 pt-2.5 sm:pt-3 flex justify-between font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                <span>SHIPPED REPOSITORIES</span>
                <span>01 YEAR B.TECH CE</span>
              </div>
            </div>

            <div className="lg:col-span-7 border border-zinc-300 bg-white shadow-xl">
              {sprintRows.map((row) => (
                <div
                  key={row.day}
                  className="group flex items-center justify-between gap-2 border-b border-zinc-200 px-3.5 sm:px-5 py-3 sm:py-4 font-mono text-[10px] sm:text-xs last:border-b-0 hover:bg-[#0D0D0D] hover:text-white transition-colors duration-150"
                >
                  <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                    <span className="shrink-0 font-bold text-zinc-400 group-hover:text-zinc-500 transition-colors">
                      {row.day}
                    </span>
                    <span className="font-bold truncate">{row.task}</span>
                  </div>
                  <span className="shrink-0 bg-[#0D0D0D] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[10px] font-bold text-white group-hover:bg-white group-hover:text-[#0D0D0D] transition-colors">
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <PixelDitherTransition flip={false} />

      {/* =====================================================================
          ACT 3: RETINA 3D TOPOLOGY MESH + NUMBERED ARCHITECTURE
         ===================================================================== */}
      <section
        id="architecture"
        className="bg-[#0D0D0D] text-white px-5 sm:px-14 py-20 sm:py-28"
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-10 sm:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-8 sm:space-y-10">
            <div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                Every system
                <br />
                engineered
                <br />
                cleanly.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                The architecture behind my work: structured data models, deterministic algorithms,
                resilient AI pipelines, and smooth 60 FPS visual interfaces.
              </p>
            </div>

            <div className="space-y-4 border-t border-zinc-800 pt-6 sm:pt-8">
              {[
                {
                  id: "001 / FIRST-PRINCIPLES CODE",
                  desc: "Algorithms, C++17 STL structures, and clean state logic written from scratch before adding external abstractions.",
                },
                {
                  id: "002 / MULTIMODAL AI PIPELINES",
                  desc: "Structured JSON reasoning, PDF lecture Q&A chunking, and interruptible Edge-TTS voice automation.",
                },
                {
                  id: "003 / HARDWARE-ACCELERATED 3D",
                  desc: "GPU-instanced Three.js geometries, custom procedural textures, and silky Lenis momentum physics.",
                },
              ].map((item) => (
                <div
                  key={item.id}
                  className="border-l-2 border-zinc-800 pl-4 py-2 hover:border-white hover:bg-white/[0.03] transition-all duration-200"
                >
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    {item.id}
                  </div>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <FastDotMatrixCanvas />
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 4: INTERACTIVE LIVE IDE + RUNNER
         ===================================================================== */}
      <section
        id="repo"
        className="bg-[#0D0D0D] text-white px-5 sm:px-14 py-20 sm:py-24 border-t border-zinc-800"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 sm:mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                THIS IS THE ACTUAL REPO.
              </div>
              <h2 className="mt-1 text-2xl sm:text-4xl font-bold tracking-tight">
                Interactive Source Explorer.
              </h2>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-zinc-400">
              EDIT CODE LIVE &amp; CLICK RUN BUILD
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#121212] shadow-2xl hover:border-zinc-600 transition-colors duration-300">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-[#181818] px-3 sm:px-4 py-2.5 font-mono text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-400" />
                <span className="ml-1.5 truncate text-zinc-300 font-bold text-[11px] sm:text-xs">
                  {activeFile}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline rounded bg-white/10 px-2 py-0.5 text-[10px] text-zinc-300">
                  {REPO_FILES[activeFile].lang}
                </span>
                <button
                  type="button"
                  onClick={handleRunBuild}
                  disabled={isRunningCode}
                  className="flex items-center gap-1.5 rounded bg-emerald-400 px-3 py-1.5 sm:py-1 text-[10px] font-bold uppercase text-zinc-950 hover:bg-white hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  <Play className="h-3 w-3" />
                  <span>{isRunningCode ? "RUNNING..." : "RUN BUILD"}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[360px] sm:min-h-[390px]">
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-zinc-800 bg-[#0f0f0f] p-3 sm:p-4 font-mono text-xs">
                <div className="mb-2 sm:mb-3 flex items-center gap-2 text-zinc-500 uppercase text-[10px] font-bold">
                  <Folder className="h-3.5 w-3.5" />
                  <span>SHEVAM-PORTFOLIO / SRC</span>
                </div>
                <div className="flex md:flex-col gap-1.5 overflow-x-auto pb-1 md:pb-0">
                  {Object.keys(REPO_FILES).map((fileName) => {
                    const isSelected = activeFile === fileName;
                    return (
                      <button
                        key={fileName}
                        type="button"
                        onClick={() => handleSelectRepoFile(fileName)}
                        className={`shrink-0 md:w-full flex items-center gap-2 rounded-lg px-3 py-2 text-left text-[11px] sm:text-xs transition-all duration-150 ${isSelected
                          ? "bg-white text-[#0D0D0D] font-bold md:translate-x-1"
                          : "text-zinc-400 hover:bg-white/10 hover:text-white md:hover:translate-x-1"
                          }`}
                      >
                        <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                        <span>{fileName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-8 flex flex-col justify-between bg-[#121212]">
                <textarea
                  value={editorText}
                  onChange={(e) => setEditorText(e.target.value)}
                  spellCheck={false}
                  className="h-56 sm:h-64 w-full flex-1 resize-none bg-transparent p-4 sm:p-5 font-mono text-base sm:text-sm leading-relaxed text-zinc-100 focus:outline-none"
                />

                <div className="border-t border-zinc-800 bg-[#0c0c0c] px-4 sm:px-5 py-3.5 font-mono text-[11px] sm:text-xs">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-zinc-500">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>TERMINAL OUTPUT</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectRepoFile(activeFile)}
                      className="flex items-center gap-1 rounded border border-transparent px-2 py-0.5 text-[10px] text-zinc-400 hover:border-zinc-700 hover:bg-white/5 hover:text-white transition-all"
                    >
                      <RotateCcw className="h-3 w-3" /> RESET
                    </button>
                  </div>
                  <div className="space-y-1 overflow-x-auto">
                    {terminalLines.map((line, i) => (
                      <div
                        key={i}
                        className={i === 0 ? "text-zinc-300" : "text-emerald-400"}
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 5: VECTOR TELEMETRY 2x2 ARCHITECTURAL SHOWCASE GRID
         ===================================================================== */}
      <section
        id="showcase"
        className="bg-[#0D0D0D] text-white px-5 sm:px-14 py-20 sm:py-24 border-t border-zinc-800"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                SHIPPED REPOSITORIES · 01 — 09
              </div>
              <h2 className="mt-1 text-3xl sm:text-5xl font-bold tracking-tight">
                Engineered Showcase.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {["ALL", "AI & SAAS", "3D & WEBGL", "SYSTEMS & PYTHON"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`brutal-capsule-dark px-3 sm:px-3.5 py-2 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider ${activeFilter === cat
                    ? "bg-white text-[#0D0D0D] border border-white"
                    : "border border-zinc-800 bg-[#131313] text-zinc-400 hover:text-white"
                    }`}
                >
                  <ScrambleText text={cat} />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {filteredProjects.map((proj) => (
              <ShowcaseProjectCard
                key={proj.id}
                proj={proj}
                onSelect={(p) => {
                  setCopiedClone(false);
                  setSelectedProject(p);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <PixelDitherTransition flip={true} />

      {/* =====================================================================
          ACT 6: TECHY VORTEX OUTRO + TECHNICAL ARSENAL & HEARTBEAT FOOTER
         ===================================================================== */}
      <section
        id="arsenal"
        className="bg-[#F4F4F0] text-[#0D0D0D] px-5 sm:px-14 pt-16 sm:pt-24 pb-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 sm:mb-20 grid grid-cols-1 items-center gap-6 sm:gap-8 border border-zinc-300 bg-[#0D0D0D] text-white lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-7 p-6 sm:p-12 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 border border-zinc-700 bg-zinc-900 px-3 py-1 font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                <Cpu className="h-3.5 w-3.5" />
                <span>SYSTEM STATUS: READY TO SHIP</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                One engineer.
                <br />
                Systems, AI &amp; 3D Web.
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 max-w-md">
                From C++17 data structures to real-time WebGL experiences and multithreaded
                Python AI agents—crafted with precision, curiosity, and clean architecture.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="brutal-capsule-dark flex items-center justify-center gap-2 bg-white px-5 py-3 font-mono text-xs font-bold text-[#0D0D0D]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? "COPIED: " + EMAIL_ADDRESS : EMAIL_ADDRESS}</span>
                </button>
                <a
                  href={GITHUB_PROFILE}
                  target="_blank"
                  rel="noreferrer"
                  className="brutal-capsule-dark text-center border border-zinc-700 px-5 py-3 font-mono text-xs font-bold uppercase text-white"
                >
                  <ScrambleText text="GITHUB ↗" />
                </a>
                <a
                  href={LINKEDIN_PROFILE}
                  target="_blank"
                  rel="noreferrer"
                  className="brutal-capsule-dark text-center border border-zinc-700 px-5 py-3 font-mono text-xs font-bold uppercase text-white"
                >
                  <ScrambleText text="LINKEDIN ↗" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 h-[280px] sm:h-[360px] border-t lg:border-t-0 lg:border-l border-zinc-800">
              <ConcentricTextRings
                isHovered={outroRingsHovered}
                setIsHovered={setOutroRingsHovered}
                label="CONNECT"
                mobileLabel="TAP RING"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 pb-16 sm:pb-20 border-b border-zinc-300">
            <div className="lg:col-span-4 space-y-4">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500">
                STACK &amp; EDUCATION
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                Technical
                <br />
                Arsenal.
              </h2>
              <div className="brutal-box-light border border-zinc-300 bg-white p-5">
                <div className="font-mono text-[10px] font-bold uppercase text-zinc-400">
                  DEGREE PROGRAM
                </div>
                <div className="mt-1 font-bold text-sm">
                  B.Tech Computer Engineering (&apos;30)
                </div>
                <div className="mt-0.5 text-xs text-zinc-600">
                  ADYPSOE, Pune · Maharashtra
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TECH_GROUPS.map((g) => (
                <div key={g.num} className="brutal-box-light border border-zinc-300 bg-white p-5 sm:p-6">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                    {g.num} / {g.title}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map((skill) => (
                      <span
                        key={skill}
                        className="bg-zinc-100 px-2.5 py-1 font-mono text-xs font-semibold text-zinc-800 hover:bg-[#0D0D0D] hover:text-white transition-colors duration-150 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>



        </div>
      </section>

      <NamasteClosingCurtain
        onReplayIntro={() => {
          scrollToSelector("#hero");
          setTimeout(() => setShowIntro(true), 450);
        }}
        onBackToTop={() => scrollToSelector("#hero")}
      />



      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={(selector) => scrollToSelector(selector)}
        onSelectProject={(proj) => {
          setCopiedClone(false);
          setSelectedProject(proj);
        }}
        onCopyEmail={copyEmail}
      />

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xs"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col justify-between border-l border-zinc-800 bg-[#0D0D0D] p-6 sm:p-8 text-white overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                    [{selectedProject.num}] · {selectedProject.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="border border-zinc-700 p-2 text-zinc-400 hover:border-white hover:bg-white hover:text-[#0D0D0D] transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h2 className="mt-6 text-2xl sm:text-3xl font-black tracking-tight">
                  {selectedProject.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-emerald-400">
                  {selectedProject.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                  {selectedProject.description}
                </p>

                <div className="mt-6 border border-zinc-800 bg-[#141414] p-5">
                  <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>System Architecture</span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {selectedProject.architecture}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border border-zinc-800 bg-[#141414] px-4 py-3 font-mono text-xs">
                  <span className="truncate text-zinc-300">
                    git clone {selectedProject.repoUrl}.git
                  </span>
                  <button
                    type="button"
                    onClick={() => copyCloneCommand(selectedProject.repoUrl)}
                    className="shrink-0 border border-zinc-700 px-2.5 py-1 text-[10px] font-bold uppercase text-white hover:bg-white hover:text-[#0D0D0D] transition-colors"
                  >
                    {copiedClone ? "COPIED" : "COPY"}
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-zinc-800 bg-[#141414] px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-zinc-800 pt-6">
                {selectedProject.liveUrl.includes("vercel.app") && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="brutal-capsule-dark flex flex-1 items-center justify-center gap-2 bg-white px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0D]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Launch Project</span>
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`brutal-capsule-dark flex items-center justify-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${selectedProject.liveUrl.includes("vercel.app")
                    ? "border border-zinc-700 text-white"
                    : "flex-1 bg-white text-[#0D0D0D]"
                    }`}
                >
                  <Code2 className="h-4 w-4" />
                  <span>
                    {selectedProject.liveUrl.includes("vercel.app")
                      ? "Source"
                      : "View Source Code"}
                  </span>
                </a>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
