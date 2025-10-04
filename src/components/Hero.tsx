import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaPrimary?: {
    text: string;
    link: string;
  };
  ctaSecondary?: {
    text: string;
    link: string;
  };
}

const Hero: React.FC<HeroProps> = ({ 
  title, 
  subtitle, 
  ctaPrimary, 
  ctaSecondary 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const particlesArrayRef = useRef<any[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasDimensions = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    setCanvasDimensions();

    class Particle {
      x: number;
      y: number;
      directionX: number;
      directionY: number;
      size: number;
      color: string;

      constructor(x: number, y: number, directionX: number, directionY: number, size: number, color: string) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        if (!canvas) return;
        if (this.x + this.size > canvas.width || this.x - this.size < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y + this.size > canvas.height || this.y - this.size < 0) {
          this.directionY = -this.directionY;
        }
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    const initParticles = () => {
      particlesArrayRef.current = [];
      if (!canvas) return;
      
      const isDarkTheme = document.documentElement.classList.contains('dark');
      let numParticles = (canvas.height * canvas.width) / (isDarkTheme ? 11000 : 13000);
      if (window.innerWidth < 768) numParticles /= 1.5;

      for (let i = 0; i < numParticles; i++) {
        let size = (Math.random() * 1.5) + 0.5;
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        let dX = (Math.random() * 0.2) - 0.1;
        let dY = (Math.random() * 0.2) - 0.1;
        let gray = isDarkTheme ? Math.random() * 100 + 155 : Math.random() * 100 + 50;
        let alpha = isDarkTheme ? Math.random() * 0.4 + 0.2 : Math.random() * 0.3 + 0.1;
        
        if (Math.random() < (isDarkTheme ? 0.12 : 0.07)) {
          gray = isDarkTheme ? Math.random() * 25 + 230 : Math.random() * 55 + 200;
          alpha = isDarkTheme ? Math.random() * 0.5 + 0.4 : Math.random() * 0.4 + 0.3;
        }
        
        particlesArrayRef.current.push(new Particle(x, y, dX, dY, size, `rgba(${gray},${gray},${gray},${alpha})`));
      }
    };

    const connectParticles = () => {
      if (!ctx || !canvas || !particlesArrayRef.current.length) return;
      
      const isDarkTheme = document.documentElement.classList.contains('dark');
      const lineBase = isDarkTheme ? '180,180,180' : '100,100,100';
      const connectDist = (canvas.width < 768) ? 70 : 110;
      const maxOpacity = isDarkTheme ? 0.45 : 0.35;

      for (let a = 0; a < particlesArrayRef.current.length; a++) {
        for (let b = a + 1; b < particlesArrayRef.current.length; b++) {
          const distance = Math.hypot(
            particlesArrayRef.current[a].x - particlesArrayRef.current[b].x, 
            particlesArrayRef.current[a].y - particlesArrayRef.current[b].y
          );
          
          if (distance < connectDist) {
            const opacity = Math.max(0, Math.min(1 - (distance / connectDist), maxOpacity));
            ctx.strokeStyle = `rgba(${lineBase}, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particlesArrayRef.current[a].x, particlesArrayRef.current[a].y);
            ctx.lineTo(particlesArrayRef.current[b].x, particlesArrayRef.current[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const animateParticles = () => {
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesArrayRef.current.forEach(particle => particle.update());
      connectParticles();
      
      animationRef.current = requestAnimationFrame(animateParticles);
    };

    initParticles();
    animateParticles();

    const handleResize = () => {
      setCanvasDimensions();
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToContent = () => {
    const contentSection = document.getElementById('about');
    if (contentSection) {
      contentSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      
      <div className="relative z-10 container mx-auto">
        <div className="text-left max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 orbitron-font animate-fadeIn" style={{ animationDelay: '0ms' }}>
            Unleashing India's Brightest Minds for Global Digital Impact
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 animate-fadeIn" style={{ animationDelay: '200ms' }}>
            From high-precision data entry to flawless web solutions, OutSkill India empowers emerging talent 
            to deliver world-class results to businesses across the globe.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fadeIn" style={{ animationDelay: '400ms' }}>
            {ctaPrimary && (
              <Link 
                to={ctaPrimary.link} 
                className="btn btn-solid hover:shadow-gold"
              >
                {ctaPrimary.text}
              </Link>
            )}
            
            {ctaSecondary && (
              <Link 
                to={ctaSecondary.link} 
                className="btn btn-outline hover:shadow-gold"
              >
                {ctaSecondary.text}
              </Link>
            )}
          </div>
        </div>
      </div>

      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer animate-bounce"
        onClick={scrollToContent}
      >
        <ChevronDown size={32} className="text-[var(--text-color)] opacity-50 hover:opacity-100 transition-opacity" />
      </div>
    </section>
  );
};

export default Hero;