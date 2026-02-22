"use client";

import { useEffect, useState, useCallback, useRef } from "react";

// Rose/Flower SVG Component
const Rose = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    <defs>
      <linearGradient id="roseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#dc143c" />
        <stop offset="50%" stopColor="#c41e3a" />
        <stop offset="100%" stopColor="#800020" />
      </linearGradient>
    </defs>
    {/* Rose petals */}
    <ellipse cx="50" cy="35" rx="12" ry="20" fill="url(#roseGradient)" transform="rotate(-30 50 50)" />
    <ellipse cx="50" cy="35" rx="12" ry="20" fill="url(#roseGradient)" transform="rotate(30 50 50)" />
    <ellipse cx="50" cy="35" rx="12" ry="20" fill="url(#roseGradient)" transform="rotate(-60 50 50)" />
    <ellipse cx="50" cy="35" rx="12" ry="20" fill="url(#roseGradient)" transform="rotate(60 50 50)" />
    <ellipse cx="50" cy="35" rx="10" ry="18" fill="#ff6b9d" transform="rotate(-15 50 50)" />
    <ellipse cx="50" cy="35" rx="10" ry="18" fill="#ff6b9d" transform="rotate(15 50 50)" />
    <circle cx="50" cy="40" r="8" fill="#dc143c" />
    {/* Stem */}
    <path d="M50 55 Q48 70 50 90" stroke="#228B22" strokeWidth="3" fill="none" />
    <path d="M50 65 Q40 60 35 55" stroke="#228B22" strokeWidth="2" fill="none" />
    <ellipse cx="33" cy="54" rx="5" ry="8" fill="#2d5a27" transform="rotate(-30 33 54)" />
  </svg>
);

// Heart component
const Heart = ({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

// Falling petals component
const FallingPetals = () => {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 5,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <>
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        />
      ))}
    </>
  );
};

// Sparkle trail component - follows mouse with sparkles
const SparkleTrail = () => {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);
  const sparkleId = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const newSparkle = {
        id: sparkleId.current++,
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 10 + 5,
      };
      setSparkles(prev => [...prev.slice(-15), newSparkle]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSparkles(prev => prev.slice(1));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {sparkles.map((sparkle, index) => (
        <div
          key={sparkle.id}
          className="fixed pointer-events-none z-50"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            transform: 'translate(-50%, -50%)',
            opacity: (index + 1) / sparkles.length,
          }}
        >
          <span 
            className="text-[#ffd700] animate-ping"
            style={{ fontSize: sparkle.size }}
          >
            ✨
          </span>
        </div>
      ))}
    </>
  );
};

// Chase the heart game component
const ChaseHeartGame = () => {
  const [heartPos, setHeartPos] = useState({ x: 50, y: 50 });
  const [caught, setCaught] = useState(false);
  const [showKiss, setShowKiss] = useState(false);
  const [catchCount, setCatchCount] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const moveHeart = useCallback((mouseX: number, mouseY: number) => {
    if (caught) return;
    
    const heartElement = document.getElementById('chase-heart');
    if (!heartElement) return;
    
    const rect = heartElement.getBoundingClientRect();
    const heartCenterX = rect.left + rect.width / 2;
    const heartCenterY = rect.top + rect.height / 2;
    
    const distance = Math.sqrt(
      Math.pow(mouseX - heartCenterX, 2) + Math.pow(mouseY - heartCenterY, 2)
    );
    
    // If mouse is close, run away!
    if (distance < 150) {
      const angle = Math.atan2(heartCenterY - mouseY, heartCenterX - mouseX);
      const newX = Math.max(10, Math.min(90, heartPos.x + Math.cos(angle) * 15));
      const newY = Math.max(10, Math.min(90, heartPos.y + Math.sin(angle) * 15));
      setHeartPos({ x: newX, y: newY });
    }
  }, [heartPos, caught]);

  const handleCatch = () => {
    if (!caught) {
      setCaught(true);
      setShowKiss(true);
      setCatchCount(prev => prev + 1);
      
      // Reset after showing kiss
      setTimeout(() => {
        setShowKiss(false);
        setCaught(false);
        setHeartPos({ 
          x: 20 + Math.random() * 60, 
          y: 20 + Math.random() * 60 
        });
      }, 2000);
    }
  };

  useEffect(() => {
    if (!gameStarted) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      moveHeart(e.clientX, e.clientY);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [moveHeart, gameStarted]);

  if (!gameStarted) {
    return (
      <div className="rounded-2xl p-6 border border-[#dc143c]/20 text-center mt-6">
        <h3 className="text-[#ff6b9d] text-xl mb-3">💕 Catch My Heart! 💕</h3>
        <p className="text-[#fff5f5]/70 text-sm mb-4">Chase the heart with your mouse and click to catch it for a kiss!</p>
        <button 
          onClick={() => setGameStarted(true)}
          className="px-6 py-3 bg-gradient-to-r from-[#dc143c] to-[#ff6b9d] rounded-full text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-[#dc143c]/30"
        >
          Start Playing! 💖
        </button>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl p-4 border border-[#dc143c]/20 h-48 overflow-hidden mt-6">
      <div className="absolute top-2 left-4 text-[#ffd700] text-sm">
        Kisses caught: {catchCount} 💋
      </div>
      <div className="absolute top-2 right-4 text-[#ff6b9d] text-xs">
        {caught ? "💖 Got it!" : "Chase me!"}
      </div>
      
      {/* The runaway heart */}
      <div
        id="chase-heart"
        onClick={handleCatch}
        className={`absolute cursor-pointer transition-all duration-200 ${caught ? 'scale-150' : 'hover:scale-110'}`}
        style={{
          left: `${heartPos.x}%`,
          top: `${heartPos.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <Heart className={`w-12 h-12 ${caught ? 'text-[#ffd700]' : 'text-[#dc143c]'} drop-shadow-lg`} />
        {!caught && (
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-[#fff5f5]/60 whitespace-nowrap">
            Catch me! 🏃‍♀️
          </span>
        )}
      </div>

      {/* Kiss explosion */}
      {showKiss && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-6xl animate-bounce">😘💋💕</div>
          <div className="absolute text-2xl animate-ping">💖</div>
          {[...Array(8)].map((_, i) => (
            <span
              key={i}
              className="absolute text-2xl animate-ping"
              style={{
                left: `${30 + Math.random() * 40}%`,
                top: `${30 + Math.random() * 40}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            >
              💋
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// Confetti explosion component
const Confetti = () => {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    color: string;
    rotation: number;
    scale: number;
  }>>([]);

  useEffect(() => {
    const colors = ['#dc143c', '#ff6b9d', '#ffd700', '#fff5f5', '#800020', '#ff1493'];
    const newParticles = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 1,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-confetti"
          style={{
            left: `${particle.x}%`,
            top: `-5%`,
            width: '10px',
            height: '10px',
            backgroundColor: particle.color,
            transform: `rotate(${particle.rotation}deg) scale(${particle.scale})`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
};

// Countdown to midnight (birthday ending)
const BirthdayCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
      const diff = endOfDay.getTime() - now.getTime();
      
      if (diff > 0) {
        setTimeLeft({
          hours: Math.floor(diff / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      } else if (!isExpired) {
        setIsExpired(true);
        setShowConfetti(true);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        
        // Hide confetti after 5 seconds
        setTimeout(() => setShowConfetti(false), 5000);
      }
    };
    
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [isExpired]);

  // Show the "forever love" message when countdown ends
  if (isExpired) {
    return (
      <>
        {showConfetti && <Confetti />}
        <div className="text-center py-4 animate-fade-in">
          <div className="relative">
            <div className="text-4xl mb-3 animate-bounce">🎉✨💖✨🎉</div>
            <p className="text-[#ffd700] text-xl font-bold mb-2">
              The birthday magic never ends!
            </p>
            <p className="text-[#ff6b9d] text-base">
              Because my love for you is infinite, maomao! 💕
            </p>
            <p className="text-[#fff5f5]/70 text-sm mt-3 italic">
              Every day with you feels like a celebration 🌹
            </p>
            <div className="flex justify-center gap-2 mt-4">
              {['💖', '🌹', '💕', '🌹', '💖'].map((emoji, i) => (
                <span 
                  key={i} 
                  className="text-2xl animate-float"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="text-center text-[#fff5f5]/70 text-sm">
      <p className="text-[#ffd700] mb-1">⏰ Birthday magic remaining:</p>
      <div className="flex justify-center gap-4">
        <div className="bg-[#dc143c]/20 px-3 py-1 rounded">
          <span className="text-[#ff6b9d] font-bold">{timeLeft.hours}</span>
          <span className="text-xs ml-1">hrs</span>
        </div>
        <div className="bg-[#dc143c]/20 px-3 py-1 rounded">
          <span className="text-[#ff6b9d] font-bold">{timeLeft.minutes}</span>
          <span className="text-xs ml-1">min</span>
        </div>
        <div className="bg-[#dc143c]/20 px-3 py-1 rounded">
          <span className="text-[#ff6b9d] font-bold">{timeLeft.seconds}</span>
          <span className="text-xs ml-1">sec</span>
        </div>
      </div>
      <p className="text-[#fff5f5]/40 text-xs mt-2">
        (But don&apos;t worry... the love continues forever! 💕)
      </p>
    </div>
  );
};

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden flower-bg">
      <FallingPetals />
      <SparkleTrail />
      
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16">
        {/* Decorative roses */}
        <div className="absolute top-10 left-10 opacity-20">
          <Rose className="w-24 h-24 animate-float" />
        </div>
        <div className="absolute top-20 right-16 opacity-20" style={{ animationDelay: "1s" }}>
          <Rose className="w-20 h-20 animate-float" />
        </div>
        <div className="absolute bottom-20 left-20 opacity-20" style={{ animationDelay: "2s" }}>
          <Rose className="w-16 h-16 animate-float" />
        </div>
        <div className="absolute bottom-32 right-10 opacity-20" style={{ animationDelay: "1.5s" }}>
          <Rose className="w-22 h-22 animate-float" />
        </div>

        {/* Main content */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Main birthday card */}
          <div 
            className={`relative bg-gradient-to-br from-[#2d0a0a]/90 to-[#1a0505]/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-[#dc143c]/30 animate-pulse-glow transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
          >
            {/* Top rose decoration */}
            <div className="flex justify-center -mt-20 mb-6">
              <Rose className="w-32 h-32 drop-shadow-2xl" />
            </div>

            {/* Birthday message */}
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center gap-2 text-[#ff6b9d]">
                <Heart className="w-6 h-6 animate-pulse" />
                <span className="text-lg font-light tracking-widest uppercase">Happy Birthday</span>
                <Heart className="w-6 h-6 animate-pulse" />
              </div>

              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-[#ff6b9d] via-[#dc143c] to-[#ff6b9d] bg-clip-text text-transparent drop-shadow-lg">
                maomao
              </h1>

              <div className="flex items-center justify-center gap-3">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#dc143c]" />
                <span className="text-[#ffd700] text-xl">✨ February 22, 2026 ✨</span>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#dc143c]" />
              </div>

              <p className="text-xl md:text-2xl text-[#fff5f5]/90 leading-relaxed max-w-lg mx-auto">
                On this special day, may all your dreams bloom like the most beautiful red roses 🌹
              </p>

              <BirthdayCountdown />

              {/* Hearts row */}
              <div className="flex justify-center gap-4 pt-4">
                {[...Array(5)].map((_, i) => (
                  <Heart 
                    key={i} 
                    className="w-8 h-8 text-[#dc143c] animate-float"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>

              {/* Chase heart game - inside main card */}
              <ChaseHeartGame />
            </div>
          </div>

          {/* Bottom message */}
          <div className="text-center py-8">
            <p className="text-[#ffd700] text-lg tracking-wider">
              🌹 With all my love, forever and always 🌹
            </p>
            <p className="text-[#ff6b9d]/60 text-sm mt-2">
              Move your mouse to see the magic sparkles ✨
            </p>
          </div>
        </div>

        {/* Floating roses at bottom */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-around opacity-10">
          {[...Array(5)].map((_, i) => (
            <Rose key={i} className="w-16 h-16" />
          ))}
        </div>
      </main>
    </div>
  );
}
