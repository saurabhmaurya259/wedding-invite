import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { MapPin, पंचांग, Copy, Check, Phone, MessageCircle, Bell } from 'lucide-react';
import { weddingDetails } from './data/weddingDetails';

const BASE_URL = weddingDetails.assets.baseUrl;

// ============================================================================
// 1. 3D INTERACTIVE CARD WRAPPER
// ============================================================================
function Card3D({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 20 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    x.set((clientX - rect.left) / rect.width - 0.5);
    y.set((clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      onTouchMove={handleMove}
      onTouchEnd={resetTilt}
      initial={{ opacity: 0, y: 30, scale: 0.96, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ============================================================================
// 2. FLOATING GOLDEN PETALS / SPARKLES CANVAS
// ============================================================================
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3.2 + 1.2,
      speedY: Math.random() * 0.55 + 0.25,
      speedX: (Math.random() - 0.5) * 0.45,
      alpha: Math.random() * 0.65 + 0.3,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y > canvas.height) p.y = -10;
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = '#ffdf73';
        ctx.shadowColor = '#d4af37';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none z-15" />;
}

// ============================================================================
// 3. FEATURE 2: GOLD CONFETTI & MARIGOLD PETAL BURST ON DATE SCRATCH
// ============================================================================
function ConfettiBurst({ active }) {
  if (!active) return null;
  const particles = Array.from({ length: 45 });
  return (
    <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden flex items-center justify-center">
      {particles.map((_, i) => {
        // Random values are intentional here: each confetti burst should scatter differently.
        // eslint-disable-next-line react-hooks/purity
        const angle = Math.random() * Math.PI * 2;
        // eslint-disable-next-line react-hooks/purity
        const distance = Math.random() * 180 + 50;
        const color = ['#d4af37', '#ff6b6b', '#ffdf73', '#e65c00', '#fff'][i % 5];
        return (
          <motion.div
            key={i}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance - 40,
              scale: [0, 1.2, 0.8],
              opacity: [1, 1, 0],
              // eslint-disable-next-line react-hooks/purity
              rotate: Math.random() * 360,
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ backgroundColor: color }}
            className="absolute w-3 h-3 rounded-full"
          />
        );
      })}
    </div>
  );
}

// ============================================================================
// 4. LARGER, EASY-TO-SCRATCH 3D HEART COMPONENT
// ============================================================================
function ScratchHeart({ label, value, onReveal }) {
  const canvasRef = useRef(null);
  const [isScratching, setIsScratching] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const scratchCountRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.save();

    ctx.beginPath();
    ctx.moveTo(w / 2, h * 0.26);
    ctx.bezierCurveTo(w / 2, h * 0.18, w * 0.38, h * 0.06, w * 0.22, h * 0.06);
    ctx.bezierCurveTo(w * 0.02, h * 0.06, w * 0.02, h * 0.38, w * 0.02, h * 0.38);
    ctx.bezierCurveTo(w * 0.02, h * 0.58, w * 0.24, h * 0.77, w / 2, h * 0.94);
    ctx.bezierCurveTo(w * 0.76, h * 0.77, w * 0.98, h * 0.58, w * 0.98, h * 0.38);
    ctx.bezierCurveTo(w * 0.98, h * 0.38, w * 0.98, h * 0.06, w * 0.78, h * 0.06);
    ctx.bezierCurveTo(w * 0.62, h * 0.06, w / 2, h * 0.18, w / 2, h * 0.26);
    ctx.closePath();
    ctx.clip();

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c59b27');
    grad.addColorStop(0.5, '#fff1be');
    grad.addColorStop(1, '#9b7012');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#5a1807';
    ctx.font = 'bold 13px "Playfair Display", serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH', w / 2, h * 0.42);
    ctx.font = 'bold 11px "Playfair Display", serif';
    ctx.fillText(label.toUpperCase(), w / 2, h * 0.56);

    ctx.restore();
  }, [label]);

  const triggerReveal = () => {
    if (!isRevealed) {
      setIsRevealed(true);
      if (onReveal) onReveal();
    }
  };

  const scratch = (e) => {
    if (!isScratching || isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 38, 0, Math.PI * 2);
    ctx.fill();

    scratchCountRef.current += 1;
    if (scratchCountRef.current > 10) {
      triggerReveal();
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.07 }}
      className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 flex flex-col items-center justify-center select-none drop-shadow-[0_12px_20px_rgba(90,24,7,0.22)]"
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full">
        <path
          d="M60 31.2 C60 21.6, 45.6 7.2, 26.4 7.2 C2.4 7.2, 2.4 45.6, 2.4 45.6 C2.4 69.6, 28.8 92.4, 60 112.8 C91.2 92.4, 117.6 69.6, 117.6 45.6 C117.6 45.6, 117.6 7.2, 93.6 7.2 C74.4 7.2, 60 21.6, 60 31.2 Z"
          fill="#fffdf9"
          stroke="#d4af37"
          strokeWidth="3.5"
        />
      </svg>

      <div className="relative z-0 flex flex-col items-center justify-center -mt-2">
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-amber-800 font-bold">{label}</span>
        <span className="text-2xl sm:text-4xl font-bold text-[#5a1807] leading-tight mt-0.5">{value}</span>
      </div>

      <canvas
        ref={canvasRef}
        width={160}
        height={160}
        onClick={triggerReveal}
        className={`absolute inset-0 w-full h-full cursor-pointer z-10 touch-none transition-opacity duration-500 ${
          isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        onMouseDown={() => setIsScratching(true)}
        onMouseUp={() => setIsScratching(false)}
        onMouseLeave={() => setIsScratching(false)}
        onMouseMove={scratch}
        onTouchStart={(e) => {
          setIsScratching(true);
          scratch(e);
        }}
        onTouchEnd={() => setIsScratching(false)}
        onTouchMove={scratch}
      />
    </motion.div>
  );
}

// ============================================================================
// 5. MAIN APPLICATION
// ============================================================================
export default function App() {
  const { brideName, groomName, dateLabel, hashtag } = weddingDetails.couple;
  const { day: weddingDay, month: weddingMonth, year: weddingYear, countdownTarget } = weddingDetails.date;
  const { name: venueName, address: venueAddress, mapLink: venueMapLink } = weddingDetails.venue;
  const displayHashtag = hashtag.startsWith('#') ? hashtag : `#${hashtag}`;
  // Feature 1: Royal Curtain Gate State (defaults to false so guest sees gate first)
  const [isOpen, setIsOpen] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openCalendarId, setOpenपंचांगId] = useState(null);
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  const [showConfetti, setShowConfetti] = useState(false);

  // RSVP State
  const [rsvpName, setRsvpName] = useState('');
  const [countryCode, setCountryCode] = useState(weddingDetails.rsvp.defaultCountryCode);
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [attendingEvents, setAttendingEvents] = useState(weddingDetails.rsvp.defaultAttendingEvents);
  const [teamSide, setTeamSide] = useState('');
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const audioRef = useRef(null);
  const { scrollY } = useScroll();

  // Gentle scroll depth for the composed portrait hero artwork.
  const heroImageY = useTransform(scrollY, [0, 900], [0, 38]);
  const heroImageScale = useTransform(scrollY, [0, 900], [1.015, 1.075]);
  const titleY = useTransform(scrollY, [0, 500], [0, 55]);

  // Feature 1: Handle Opening the Invitation Gate & Auto-playing Audio
  const handleOpenInvitation = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((e) => console.log("Audio autoplay prevented:", e));
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Feature 3: Interactive Temple Bell Chime Audio Synthesizer on Tap
  const playBellChime = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime); // High A note bell chime
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 1.5);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    } catch {
      console.log("AudioContext not supported");
    }
  };

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const toggleEventPill = (eventName) => {
    setAttendingEvents((prev) =>
      prev.includes(eventName) ? prev.filter((item) => item !== eventName) : [...prev, eventName]
    );
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (!rsvpName.trim() || !rsvpPhone.trim()) return;
    setRsvpSubmitted(true);
    setTimeout(() => setRsvpSubmitted(false), 4000);
  };

  const downloadIcs = (ev) => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      `PRODID:-//${brideName} Weds ${groomName}//Wedding Invitation//EN`,
      'BEGIN:VEVENT',
      `SUMMARY:${ev.title} - ${brideName} & ${groomName}`,
      `DTSTART:${ev.icsStart}`,
      `DTEND:${ev.icsEnd}`,
      `LOCATION:${ev.venue}, ${ev.address}`,
      'DESCRIPTION:We look forward to celebrating with you!',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ev.title}-${brideName}-${groomName}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const target = new Date(countdownTarget).getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff <= 0) {
        clearInterval(interval);
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({
        days: String(d).padStart(2, '0'),
        hours: String(h).padStart(2, '0'),
        minutes: String(m).padStart(2, '0'),
        seconds: String(s).padStart(2, '0'),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [countdownTarget]);

  const copyHashtag = () => {
    navigator.clipboard.writeText(displayHashtag);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const events = weddingDetails.events;

  return (
    <div className="min-h-screen w-full overflow-x-hidden font-serif bg-[#fdf5ea] text-[#4a0d0d] relative">
      <audio
        ref={audioRef}
        loop
        preload="auto"
        src={weddingDetails.assets.backgroundMusic}
      />

      {/* ========================================================= */}
      {/* FEATURE 1: 3D ROYAL CURTAIN GATE / ENVELOPE OPENING       */}
      {/* ========================================================= */}
      <AnimatePresence>
        {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-transparent flex flex-col items-center justify-center p-6 text-center overflow-hidden"
        >
          {/* Ornate Royal Background Frame */}
          <div className="absolute inset-4 sm:inset-8 border-2 border-[#d4af37]/60 rounded-3xl pointer-events-none flex items-center justify-center">
            <div className="absolute inset-2 border border-[#d4af37]/30 rounded-2xl" />
          </div>

          {/* Split velvet curtains reveal the invitation underneath. */}
          <motion.div
            aria-hidden="true"
            initial={{ x: 0 }}
            exit={{ x: "-102%" }}
            transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 z-0 w-1/2 border-r border-[#d4af37]/50 bg-[linear-gradient(90deg,#2b0505_0%,#641414_78%,#4a0d0d_100%)] shadow-[12px_0_35px_rgba(20,0,0,0.28)]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ x: 0 }}
            exit={{ x: "102%" }}
            transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 z-0 w-1/2 border-l border-[#d4af37]/50 bg-[linear-gradient(270deg,#2b0505_0%,#641414_78%,#4a0d0d_100%)] shadow-[-12px_0_35px_rgba(20,0,0,0.28)]"
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative z-10 flex flex-col items-center max-w-md mx-auto"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold mb-3">
              आप सपरिवार सादर आमंत्रित हैं
            </span>

            <h2 className="font-script text-6xl sm:text-7xl md:text-8xl text-[#fffdf9] drop-shadow-md my-2">
              {brideName}
            </h2>
            <span className="font-serif italic text-3xl text-[#d4af37] my-1">&amp;</span>
            <h2 className="font-script text-6xl sm:text-7xl md:text-8xl text-[#fffdf9] drop-shadow-md my-2">
              {groomName}
            </h2>

            <p className="text-xs sm:text-sm text-amber-100/80 italic font-serif mt-4 mb-8">
              निमंत्रण खोलने और मंगलमय संगीत सुनने के लिए नीचे स्पर्श करें
            </p>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenInvitation}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c59b27] text-[#4a0d0d] font-bold text-sm sm:text-base uppercase tracking-widest shadow-[0_10px_30px_rgba(212,175,55,0.4)] cursor-pointer"
            >
              निमंत्रण खोलें ✨
            </motion.button>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Equalizer Button */}
      <button
        onClick={toggleAudio}
        aria-label="विवाह संगीत चालू या बंद करें"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#6b2d14] hover:bg-[#52210e] text-white shadow-2xl flex items-center justify-center gap-[3px] cursor-pointer transition-transform active:scale-95"
      >
        {[0, 0.2, 0.4, 0.15].map((delay, idx) => (
          <span
            key={idx}
            className="w-[2.5px] bg-white rounded-full transition-all"
            style={{
              height: isPlaying ? '16px' : idx % 2 === 0 ? '8px' : '13px',
              animation: isPlaying ? `soundBar 0.8s ease-in-out ${delay}s infinite` : 'none',
            }}
          />
        ))}
      </button>

      {/* ========================================================= */}
      {/* SECTION 1: CINEMATIC TEMPLE GARDEN HERO                    */}
      {/* ========================================================= */}
      <section
        aria-label="विवाह निमंत्रण"
        className="relative isolate h-[100svh] min-h-[680px] max-h-[1040px] w-full overflow-hidden flex items-start justify-center bg-[#f6e5ca]"
      >
        <motion.picture
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpen ? 1 : 0 }}
          style={{ y: heroImageY, scale: heroImageScale }}
          transition={{ duration: 1.8, delay: 0.25, ease: "easeOut" }}
          className="absolute inset-0 z-[1] h-full w-full pointer-events-none"
        >
          <source media="(min-width: 1024px)" srcSet="/wedding-art/hero-temple-desktop.webp" />
          <img
            src="/wedding-art/hero-temple.webp"
            alt="फूलों से सजे उपवन में मंदिर की ओर बढ़ते वर-वधू"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </motion.picture>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-[2] h-[42%] bg-gradient-to-b from-[#fff4df]/35 via-[#fff4df]/10 to-transparent pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 24 }}
          transition={{ duration: 1.1, delay: 0.85, ease: "easeOut" }}
          style={{ y: titleY }}
          className="absolute top-[12%] sm:top-[13%] md:top-[6%] z-20 w-full px-4 text-center select-none pointer-events-none"
        >
          <p className="mb-2 text-[9px] sm:text-xs uppercase tracking-[0.28em] font-semibold text-[#8b4b22] drop-shadow-sm">
            अपने परिवारों के साथ
          </p>
          <h1 className="flex flex-col items-center font-script text-[#6d171d] drop-shadow-[0_2px_10px_rgba(255,247,230,0.85)] leading-[0.88]">
            <span className="text-6xl sm:text-7xl md:text-6xl lg:text-7xl">{brideName}</span>
            <span className="my-1 font-serif text-2xl sm:text-3xl md:text-3xl text-[#b88428]">&amp;</span>
            <span className="text-6xl sm:text-7xl md:text-6xl lg:text-7xl">{groomName}</span>
          </h1>
          <p className="mt-3 text-[9px] sm:text-xs uppercase tracking-[0.24em] text-[#87542d] font-semibold">
            {dateLabel}
          </p>
        </motion.div>

        <button
          type="button"
          onClick={playBellChime}
          aria-label="मंदिर की घंटी बजाएँ"
          title="मंदिर की घंटी बजाएँ"
          className="absolute right-4 top-4 z-30 grid h-10 w-10 place-items-center rounded-full border border-[#d7ae62]/70 bg-[#fff8e8]/80 text-[#8b4b22] shadow-lg backdrop-blur-sm transition hover:scale-105"
        >
          <Bell size={18} />
        </button>

        <ParticleCanvas />

        <motion.div
          animate={{ y: [0, 7, 0], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-5 z-30 rounded-full border border-[#b9853d]/50 bg-[#fff7e8]/70 px-4 py-2 text-[9px] uppercase tracking-[0.22em] text-[#7d452a] backdrop-blur-sm"
        >
          आगे देखने के लिए नीचे जाएँ
        </motion.div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: 3D INVITATION DETAILS CARD                     */}
      {/* ========================================================= */}
      <section
        aria-label="निमंत्रण का विवरण"
        className="relative w-full py-14 sm:py-20 px-4 flex flex-col items-center justify-center text-center overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none bg-[#f8e8d0]">
          <img
            src="/wedding-art/invitation-garden.webp"
            draggable="false"
            className="h-full w-full object-cover object-center"
            alt=""
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#fff8ec]/10 via-transparent to-[#f8e8d0]/20" />
        </div>

        <Card3D className="relative z-10 w-full max-w-xl mx-auto">
          <div className="bg-white/88 backdrop-blur-md p-6 sm:p-10 rounded-3xl border-2 border-[#d4af37]/50 shadow-[0_20px_50px_rgba(74,13,13,0.18)] flex flex-col items-center preserve-3d">
            <picture className="mb-4 animate-float-3d">
              <source media="(min-width:1024px)" srcSet={`${BASE_URL}/decorations/ganpati-icon-desktop.webp`} />
              <img src={`${BASE_URL}/decorations/ganpati-icon-mobile.webp`} draggable="false" className="w-20 sm:w-26 mx-auto drop-shadow-lg" alt="श्री गणेश" />
            </picture>

            <p lang="hi" className="font-sanskrit text-sm sm:text-lg text-[#801b1b] font-semibold leading-relaxed mb-5">
              {weddingDetails.invitation.openingMantra}<br />
              {weddingDetails.invitation.sanskritMantra}
            </p>

            <div className="space-y-1.5 sm:space-y-2.5 text-[#4a0d0d]">
              <p className="text-lg sm:text-2xl font-bold">
                {weddingDetails.family.brideParents}
              </p>
              <p className="text-xs sm:text-sm italic text-amber-900 max-w-md mx-auto py-1">
                {weddingDetails.invitation.blessing}
              </p>
              <p className="text-xs sm:text-sm italic text-amber-900 max-w-md mx-auto pb-2">
                {weddingDetails.invitation.familyBlessing}
              </p>
              <p className="text-xs sm:text-sm italic text-amber-900 max-w-md mx-auto pb-2">
                {weddingDetails.invitation.request}
              </p>
              <p className="font-script text-5xl sm:text-6xl text-[#801b1b] py-0.5 drop-shadow-sm">{brideName}</p>
              <p className="font-serif italic text-xl text-[#c59b27]">एवं</p>
              <p className="font-script text-5xl sm:text-6xl text-[#801b1b] py-0.5 drop-shadow-sm">{groomName}</p>
              <p className="text-xs sm:text-sm italic text-amber-900 pt-1">सुपुत्र</p>
              <p className="text-lg sm:text-2xl font-bold">
                {weddingDetails.family.groomParents}
              </p>
              <p className="text-xs sm:text-sm italic text-amber-900 pt-1">
                पौत्र: {weddingDetails.family.groomGrandparents}
              </p>
            </div>
          </div>
        </Card3D>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: MEET THE COUPLE & CONFETTI SCRATCH HEARTS      */}
      {/* ========================================================= */}
      <section
        aria-label="वर-वधू का परिचय"
        className="relative w-full py-14 sm:py-20 px-4 flex flex-col items-center justify-center text-center overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#fff8e9_0%,#f8e9d2_55%,#f4e0c2_100%)]" />

        <img
          src={`${BASE_URL}/decorations/mandala.webp`}
          draggable="false"
          className="absolute -left-24 sm:-left-32 top-6 w-56 sm:w-88 opacity-25 animate-spin-slow pointer-events-none"
          alt=""
        />
        <img
          src={`${BASE_URL}/decorations/mandala.webp`}
          draggable="false"
          className="absolute -right-24 sm:-right-32 bottom-6 w-56 sm:w-88 opacity-25 animate-spin-slow pointer-events-none"
          alt=""
        />

        <Card3D className="relative z-10 w-full max-w-2xl mx-auto mb-8">
          <div className="bg-white/88 backdrop-blur-md p-6 sm:p-10 rounded-3xl border-2 border-[#d4af37]/50 shadow-[0_20px_50px_rgba(74,13,13,0.16)] relative">
            <ConfettiBurst active={showConfetti} />
            <p className="font-script text-4xl sm:text-6xl text-[#801b1b] mb-1">एक यादगार तिथि</p>
            <p className="text-[11px] sm:text-xs uppercase tracking-widest text-amber-800 mb-5">
              विवाह की तिथि जानने के लिए प्रत्येक हृदय को खुरचें या स्पर्श करें
            </p>

            <div
              aria-label="विवाह की तिथि जानने के लिए प्रत्येक हृदय को खुरचें"
              role="group"
              className="flex flex-row items-center justify-center gap-3 sm:gap-8 my-4"
            >
              <ScratchHeart label="दिन" value={weddingDay} onReveal={triggerConfetti} />
              <ScratchHeart label="माह" value={weddingMonth} onReveal={triggerConfetti} />
              <ScratchHeart label="वर्ष" value={weddingYear} onReveal={triggerConfetti} />
            </div>

            <p className="text-xs sm:text-base text-[#4a0d0d] leading-relaxed mt-4">
              इस शुभ तिथि को अपने कैलेंडर में अंकित कर लें। आपके आगमन से हमारा उत्सव और भी मंगलमय होगा।
            </p>
          </div>
        </Card3D>

        <div className="relative z-10 mt-5 flex w-full flex-col items-center gap-5 lg:flex-row lg:items-center lg:justify-center lg:gap-8 lg:px-8">
        <Card3D className="relative z-10 w-full max-w-xl mx-auto lg:w-[36%] lg:max-w-[420px] lg:mx-0">
          <div className="bg-white/88 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-[#d4af37]/50 shadow-xl">
            <h2 className="mb-2 leading-tight">
              <span className="text-base sm:text-xl italic block text-amber-900">मिलिए</span>
              <span className="font-script text-4xl sm:text-6xl text-[#801b1b]">वर एवं वधू</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4a0d0d] leading-relaxed">
              आइए, हमारे नए जीवन की शुरुआत के इस पावन अवसर पर शामिल होकर अपनी शुभकामनाओं से इसे यादगार बनाइए।
            </p>
          </div>
        </Card3D>

        <motion.div
          initial={{ opacity: 0, y: 42, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 1.05, ease: "easeOut" }}
          className="relative z-10 mt-5 w-full max-w-4xl overflow-hidden rounded-[28px] shadow-[0_22px_55px_rgba(88,34,18,0.18)] lg:mt-0 lg:flex-1 lg:max-w-[760px]"
        >
          <picture>
            <source media="(min-width: 1024px)" srcSet="/wedding-art/mandap-stage-desktop.webp" />
            <img
              src="/wedding-art/mandap-stage.webp"
              alt="A flower-covered wedding mandap with red velvet drapes and a ceremonial sofa"
              loading="lazy"
              className="block h-auto w-full object-cover"
            />
          </picture>
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#5b2018]/15 to-transparent pointer-events-none" />
        </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: ALL 3 CELEBRATIONS IN A SINGLE HORIZONTAL ROW  */}
      {/* ========================================================= */}
      <section aria-label="मांगलिक कार्यक्रम" className="relative w-full py-14 sm:py-20 px-2 sm:px-6 overflow-hidden">
        <picture className="absolute inset-0 w-full h-full pointer-events-none">
          <source media="(min-width:1024px)" srcSet={`${BASE_URL}/backgrounds/timeline-paper-mobile.webp`} />
          <img src={`${BASE_URL}/backgrounds/timeline-paper-mobile.webp`} draggable="false" className="w-full h-full object-cover opacity-95" alt="" />
        </picture>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-script text-5xl sm:text-6xl text-[#801b1b] mb-1">मांगलिक कार्यक्रम</h2>
            <p className="text-xs sm:text-base italic text-amber-900 mb-8 sm:mb-12">
              इन मंगलमय तिथियों पर आपका सपरिवार स्वागत है।
            </p>
            <p className="text-sm sm:text-base font-semibold text-[#801b1b] mb-6">
              {weddingDetails.invitation.marriageRitual}
            </p>
          </motion.div>

          <ol className="grid grid-cols-3 gap-2 sm:gap-5 md:gap-7 items-stretch">
            {events.map((ev) => (
              <li key={ev.id} className="flex">
                <Card3D className="w-full flex">
                  <div className="w-full bg-white/90 backdrop-blur-md p-2.5 sm:p-5 md:p-6 rounded-2xl sm:rounded-3xl border-2 border-[#d4af37]/50 shadow-[0_14px_34px_rgba(74,13,13,0.14)] flex flex-col items-center justify-between text-center">
                    <div className="relative w-24 h-24 sm:w-36 sm:h-36 md:w-40 md:h-40 flex flex-col items-center justify-center mb-2 sm:mb-3 animate-float-3d">
                      <img
                        src={`${BASE_URL}/events/event-card-frame.webp`}
                        draggable="false"
                        className="absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-md"
                        alt=""
                      />
                      <div className="relative z-10 flex flex-col items-center text-center px-1 sm:px-4">
                        <span className="text-[7px] sm:text-[11px] uppercase tracking-wider text-amber-900 font-bold">
                          {ev.date}
                        </span>
                        <h3 className="font-script text-xl sm:text-4xl md:text-5xl text-[#801b1b] my-0.5 leading-none">
                          {ev.title}
                        </h3>
                        {ev.time && <span className="text-[8px] sm:text-xs font-bold text-[#4a0d0d]">{ev.time}</span>}
                      </div>
                    </div>

                    {ev.description && (
                      <p className="text-[9px] sm:text-xs text-[#4a0d0d] leading-relaxed px-1 my-2">
                        {ev.description}
                      </p>
                    )}
                    <img
                      src={`${BASE_URL}/events/timeline-lotus-motif.webp`}
                      draggable="false"
                      className="w-6 sm:w-10 my-1 sm:my-2 opacity-85"
                      alt=""
                    />

                    {(ev.venue || ev.address) && (
                      <div className="flex flex-col items-center space-y-1 my-1">
                        {ev.venue && <span className="text-xs sm:text-lg md:text-xl font-bold text-[#801b1b] leading-tight">{ev.venue}</span>}
                        {ev.address && <span className="text-[9px] sm:text-xs text-[#4a0d0d] leading-snug line-clamp-3 sm:line-clamp-none">{ev.address}</span>}
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-2 sm:pt-4 w-full">
                      {ev.mapLink && (
                        <a
                          href={ev.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#801b1b] text-white text-[9px] sm:text-xs uppercase tracking-wider font-semibold hover:bg-[#5e1212] transition shadow-sm"
                        >
                          <MapPin size={11} />
                          <span>दिशा-निर्देश</span>
                        </a>
                      )}

                      {ev.gcal && ev.outlook && ev.icsStart && ev.icsEnd && (
                        <div className="relative w-full sm:w-auto">
                          <button
                            onClick={() => setOpenपंचांगId(openCalendarId === ev.id ? null : ev.id)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#801b1b] text-[#801b1b] text-[9px] sm:text-xs uppercase tracking-wider font-semibold hover:bg-[#801b1b] hover:text-white transition cursor-pointer"
                          >
                            <Calendar size={11} />
                            <span>कैलेंडर</span>
                          </button>
  
                          {openCalendarId === ev.id && (
                            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 w-36 sm:w-44 bg-white rounded-xl shadow-2xl border border-[#d4af37]/50 py-1.5 z-40 text-left text-[10px] sm:text-xs font-semibold">
                              <a
                                href={ev.gcal}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block px-3 py-1.5 hover:bg-amber-50 text-[#4a0d0d]"
                              >
                                Google पंचांग
                              </a>
                              <a
                                href={ev.outlook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block px-3 py-1.5 hover:bg-amber-50 text-[#4a0d0d]"
                              >
                                Outlook पंचांग
                              </a>
                              <button
                                onClick={() => downloadIcs(ev)}
                                className="w-full text-left block px-3 py-1.5 hover:bg-amber-50 text-[#4a0d0d] cursor-pointer"
                              >
                                ऐप्पल / आईकैल
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Card3D>
              </li>
            ))}
          </ol>

          <picture className="block mt-8 sm:mt-12">
            <source media="(min-width:1024px)" srcSet={`${BASE_URL}/decorations/lotus-ornament-desktop.webp`} />
            <img src={`${BASE_URL}/decorations/lotus-ornament-mobile.webp`} draggable="false" className="w-36 sm:w-52 mx-auto" alt="" />
          </picture>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: WEDDING HASHTAG                                */}
      {/* ========================================================= */}
      <section
        aria-label="विवाह हैशटैग"
        className="py-10 sm:py-12 px-4 bg-[#fdf6e9] border-y border-[#d4af37]/30 text-center flex flex-col items-center"
      >
        <h2 className="font-script text-4xl sm:text-5xl text-[#801b1b] mb-2">हमारा विवाह हैशटैग</h2>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={copyHashtag}
          className="group inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white border-2 border-[#d4af37] shadow-md cursor-pointer"
        >
          <span className="text-lg sm:text-2xl font-bold tracking-wide text-[#4a0d0d]">
            {displayHashtag}
          </span>
          {copied ? (
            <Check size={18} className="text-green-700" />
          ) : (
            <Copy size={18} className="text-[#c59b27]" />
          )}
        </motion.button>
        <p className="text-[10px] sm:text-xs uppercase tracking-widest text-amber-900 mt-2">
          {copied ? 'हैशटैग कॉपी हो गया!' : 'कॉपी करने के लिए स्पर्श करें और अपनी तस्वीरों के साथ साझा करें।'}
        </p>
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: RSVP / ENQUIRY SECTION                         */}
      {/* ========================================================= */}
      <section
        aria-label="वैवाहिक स्थल एवं अतिथि पुष्टि"
        className="relative w-full py-14 sm:py-20 px-4 bg-[#fdf1e2] overflow-hidden flex flex-col items-center justify-center gap-3 sm:gap-5 md:flex-row md:items-stretch md:gap-6 md:px-8"
      >
        {[
          'top-8 left-[8%]',
          'top-1/3 left-[15%]',
          'bottom-12 left-[10%]',
          'top-12 right-[10%]',
          'top-1/2 right-[8%]',
          'bottom-10 right-[15%]',
        ].map((pos, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`absolute ${pos} text-[#f3cfc6] text-xl sm:text-2xl select-none pointer-events-none animate-float-3d`}
            style={{ animationDelay: `${i * 0.6}s` }}
          >
            ✿
          </span>
        ))}

        <Card3D className="relative z-10 w-full max-w-lg mx-auto my-4 md:my-0 md:w-[36%] md:max-w-[410px] md:mx-0">
          <div className="h-full bg-white/88 backdrop-blur-md p-6 sm:p-8 rounded-3xl border-2 border-[#d4af37]/50 shadow-xl">
            <h2 className="font-script text-4xl sm:text-5xl text-[#801b1b] mb-2">
              वैवाहिक स्थल
            </h2>
            <h3 className="text-xl sm:text-2xl font-bold text-[#4a0d0d]">{venueName}</h3>
            <p className="text-xs sm:text-sm text-[#4a0d0d] my-2 leading-relaxed">
              {venueAddress}
            </p>
            <a
              href={venueMapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 px-6 py-2.5 rounded-full bg-[#801b1b] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#5e1212] transition shadow-md"
            >
              <MapPin size={14} />
              <span>स्थान का मार्ग देखें</span>
            </a>
            <div className="mt-4 border-t border-amber-900/15 pt-3 text-left">
              <p className="text-sm font-bold text-[#801b1b]">बारात प्रस्थान</p>
              <p className="text-xs text-[#4a0d0d] mt-1">{weddingDetails.baraat.date} · {weddingDetails.baraat.time}</p>
              <p className="text-xs text-[#4a0d0d] mt-1">{weddingDetails.baraat.departure}</p>
              <p className="text-xs text-[#4a0d0d] mt-1">{weddingDetails.baraat.description}</p>
              <p className="text-xs text-[#4a0d0d] mt-1">गंतव्य: {weddingDetails.baraat.destination}</p>
              <p className="text-xs font-semibold text-[#4a0d0d] mt-2">स्वागताकांक्षी</p>
              {weddingDetails.welcome.hosts.map((host) => <p key={host} className="text-xs text-[#4a0d0d]">{host}</p>)}
              <p className="text-xs font-semibold text-[#4a0d0d] mt-2">दर्शनाभिलाषी</p>
              {weddingDetails.welcome.viewers.map((person) => <p key={person} className="text-xs text-[#4a0d0d]">{person}</p>)}
            </div>
          </div>
        </Card3D>

        <Card3D className="relative z-10 w-full max-w-[540px] md:flex-1 md:max-w-[680px]">
          <div className="bg-white rounded-[28px] shadow-[0_18px_50px_rgba(107,45,20,0.12)] p-6 sm:p-9 text-left font-sans border border-[#f3cfc6]/40">
            <h2 className="text-xl sm:text-[26px] font-bold text-[#4a1515] text-center mb-5 font-serif">
              कृपया अपनी उपस्थिति की पुष्टि करें
            </h2>

            <form onSubmit={handleRsvpSubmit} className="space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#4a1515] mb-1">
                  आपका नाम <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="अपना नाम लिखें"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  className="w-full h-11 px-4 rounded-full border border-stone-300 focus:border-[#8b3103] focus:outline-none text-sm text-stone-800"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#4a1515] mb-1">
                  मोबाइल नंबर <span className="text-red-600">*</span>
                </label>
                <div className="flex flex-row gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="h-11 px-3 rounded-full border border-stone-300 bg-white text-xs sm:text-sm text-stone-700 focus:border-[#8b3103] focus:outline-none w-28 sm:w-34 shrink-0"
                  >
                    {weddingDetails.rsvp.countryCodes.map((code) => (
                      <option key={code} value={code}>{code}</option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    required
                    placeholder={weddingDetails.rsvp.phonePlaceholder}
                    value={rsvpPhone}
                    onChange={(e) => setRsvpPhone(e.target.value)}
                    className="w-full h-11 px-4 rounded-full border border-stone-300 focus:border-[#8b3103] focus:outline-none text-sm text-stone-800 placeholder:text-stone-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#4a1515] mb-1.5">
                  आप किन मांगलिक कार्यक्रमों में सम्मिलित होंगे?
                </label>
                <div className="flex flex-row flex-wrap gap-2">
                  {weddingDetails.events.map(({ title: evName }) => {
                    const active = attendingEvents.includes(evName);
                    return (
                      <button
                        type="button"
                        key={evName}
                        onClick={() => toggleEventPill(evName)}
                        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm border transition cursor-pointer ${
                          active
                            ? 'bg-[#8b3103] text-white border-[#8b3103] font-medium shadow-sm'
                            : 'bg-white text-stone-700 border-stone-300 hover:border-[#8b3103]'
                        }`}
                      >
                        {evName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#4a1515] mb-1.5">
                  आप किस पक्ष से हैं?
                </label>
                <div className="flex flex-row flex-wrap gap-2">
                  {weddingDetails.rsvp.teamOptions.map((team) => {
                    const active = teamSide === team;
                    return (
                      <button
                        type="button"
                        key={team}
                        onClick={() => setTeamSide(team)}
                        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm border transition cursor-pointer ${
                          active
                            ? 'bg-[#8b3103] text-white border-[#8b3103] font-medium shadow-sm'
                            : 'bg-white text-stone-700 border-stone-300 hover:border-[#8b3103]'
                        }`}
                      >
                        {team}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#4a1515] mb-1">
                  अपना शुभकामना संदेश लिखें
                </label>
                <textarea
                  rows={3}
                  placeholder="अपनी शुभकामना, कोई प्यारी याद या स्नेहिल संदेश लिखें..."
                  value={rsvpNote}
                  onChange={(e) => setRsvpNote(e.target.value)}
                  className="w-full p-3.5 rounded-2xl border border-stone-300 focus:border-[#8b3103] focus:outline-none text-sm text-stone-800 placeholder:text-stone-400 resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#8b3103] hover:bg-[#6e2602] text-white font-semibold text-sm sm:text-base shadow-md transition cursor-pointer"
              >
                {rsvpSubmitted ? 'धन्यवाद! आपकी शुभकामनाएँ मिल गईं ❤' : 'शुभकामनाएँ भेजें'}
              </button>
            </form>

            <hr className="my-5 border-amber-900/15" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm sm:text-base font-bold text-[#4a1515]">{weddingDetails.contact.name}</p>
                <p className="text-xs text-stone-500">{weddingDetails.contact.relationship}</p>
              </div>
              <div className="flex flex-col gap-1 text-right">
                {weddingDetails.contact.phoneNumbers.map((number) => (
                  <a
                    key={number}
                    href={`tel:${number}`}
                    aria-label={`संपर्क करें ${number}`}
                    className="text-xs text-[#801b1b] hover:underline whitespace-nowrap"
                  >
                    <Phone size={12} className="inline mr-1" />{number}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Card3D>
      </section>

      {/* ========================================================= */}
      {/* SECTION 7: COUNTDOWN & FOOTER                             */}
      {/* ========================================================= */}
      <section
        aria-label="विवाह दिवस की उलटी गिनती"
        className="relative w-full min-h-[760px] lg:min-h-[820px] py-14 sm:py-20 px-4 flex flex-col items-center justify-between text-center overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none bg-[#f8e9d2]">
          <picture>
            <source media="(min-width: 1024px)" srcSet="/wedding-art/elephant-countdown-desktop.webp" />
            <img
              src="/wedding-art/elephant-countdown.webp"
              draggable="false"
              className="absolute inset-x-0 bottom-0 h-[58%] w-full object-cover object-center sm:h-[64%] lg:h-[78%]"
              alt=""
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[#fff7e8] via-[#fff7e8]/50 to-transparent" />
        </div>

        {/* Feature 4: 3D Flip Countdown Cards */}
        <Card3D className="relative z-10 w-full max-w-2xl mx-auto my-4">
          <div className="bg-white/88 backdrop-blur-md p-6 sm:p-10 rounded-3xl border-2 border-[#d4af37]/50 shadow-2xl flex flex-col items-center">
            <div className="flex items-center justify-center gap-4 mb-2">
              <img src={`${BASE_URL}/decorations/ornament-burst-mobile.webp`} draggable="false" className="w-16 sm:w-24 opacity-80" alt="" />
              <img src={`${BASE_URL}/decorations/ornament-burst-mobile.webp`} draggable="false" className="w-16 sm:w-24 opacity-80 scale-x-[-1]" alt="" />
            </div>

            <h2 className="font-script text-4xl sm:text-5xl text-[#801b1b] mb-1">
              विवाह दिवस तक की उलटी गिनती
            </h2>
            <p className="text-xs sm:text-sm text-[#4a0d0d] max-w-md mb-4">
              इस मंगलमय अवसर पर आपका स्वागत करने के लिए दोनों परिवार उत्सुक हैं।
            </p>
            <img src={`${BASE_URL}/decorations/divider-mobile.webp`} draggable="false" className="w-36 sm:w-44 mb-5" alt="" />

            <div role="timer" className="grid grid-cols-4 gap-2 sm:gap-4 w-full max-w-md perspective-1000">
              {[
                { value: timeLeft.days, label: 'दिन' },
                { value: timeLeft.hours, label: 'घंटे' },
                { value: timeLeft.minutes, label: 'मिनट' },
                { value: timeLeft.seconds, label: 'सेकंड' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  animate={{ rotateX: [0, 15, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, repeatDelay: item.label === 'सेकंड' ? 0.2 : 5 }}
                  className="bg-[#fffdf9] border-2 border-[#d4af37] rounded-2xl p-2 sm:p-3.5 shadow-inner flex flex-col items-center preserve-3d"
                >
                  <span className="text-xl sm:text-3xl font-bold text-[#801b1b]">{item.value}</span>
                  <span className="text-[9px] sm:text-xs uppercase tracking-widest text-amber-900 mt-0.5">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </Card3D>

        {/* Footer */}
        <footer className="relative z-10 mt-8 bg-white/85 backdrop-blur-sm px-6 py-3 rounded-full border border-[#d4af37]/40 flex items-center gap-4 text-xs text-[#4a0d0d] shadow-sm">
          <p>
            <a href="https://axiomforgeco.org/" target="_blank" rel="noopener noreferrer" className="hover:underline">
              निर्माण: सौरभ मौर्य · AxiomForgeCo
            </a>
          </p>
          <div className="flex items-center gap-2 border-l border-amber-900/20 pl-3">
            <a
              aria-label="सौरभ का इंस्टाग्राम"
              href="https://www.instagram.com/m.saurabh__/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#801b1b] hover:scale-110 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
          </div>
        </footer>
      </section>
    </div>
  );
}