import { useState, useEffect, useRef } from 'react';
import Eigth from '../public/eigth.jpg'

function App() {
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set(prev).add(entry.target.id));
        }
      });
    }, observerOptions);

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <HeroSection />
      <LoveMeterSection isVisible={visibleSections.has('love-meter')} />
      <PhotoMemoriesSection isVisible={visibleSections.has('memories')} />
      <LoveMessageSection isVisible={visibleSections.has('love-message')} />
      <SurpriseSection
        isVisible={visibleSections.has('surprise')}
        surpriseRevealed={surpriseRevealed}
        onReveal={() => setSurpriseRevealed(true)}
      />
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero-section" id="hero">
      <div className="animated-background">
  <div className="floating-heart heart-1">❤️</div>
  <div className="floating-heart heart-2">💕</div>
  <div className="floating-heart heart-3">💖</div>
  <div className="floating-heart heart-4">💗</div>
  <div className="floating-heart heart-5">❤️</div>
  <div className="floating-heart heart-6">💓</div>
  <div className="floating-heart heart-7">💞</div>
  <div className="floating-heart heart-8">💘</div>
  <div className="floating-heart heart-9">💝</div>
  <div className="floating-heart heart-10">💖</div>
</div>


      <div className="hero-content">
  <div className="hero-row">
  {/* Left Column: Text */}
  <div className="hero-left">
    <h1 className="hero-title">
      <span className="title-line">Happy Birthday,</span>
      <span className="title-name">Tapasvi</span>
      <span className="title-heart">❤️</span>
    </h1>
    <p className="hero-subtitle">Today is all about celebrating you, my love</p>
  </div>

  {/* Right Column: Photo */}
  <div className="hero-right">
    <img src={Eigth} alt="Tapasvi" />
  </div>
</div>


  <div className="scroll-indicator">
    <span>Scroll to see your gift</span>
    <div className="scroll-arrow">↓</div>
  </div>
</div>

    </section>
  );
}

function LoveMeterSection() {
  const [loveValue, setLoveValue] = useState(0);
  const [shakeWarning, setShakeWarning] = useState(false);
  const [startAnimation, setStartAnimation] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const maxLove = 120;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartAnimation(true); // start animation when section is visible
            observer.disconnect(); // stop observing once started
          }
        });
      },
      { threshold: 0.5 } // trigger when 50% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!startAnimation) return;

    let current = 0;
    const interval = setInterval(() => {
      if (current >= maxLove) {
        clearInterval(interval);
        setShakeWarning(true);
      } else {
        current += 1;
        setLoveValue(current);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [startAnimation]);

  return (
    <section className="love-meter-section" id="love-meter" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Measuring Our Love ❤️</h2>
        <p className="section-subtitle">Watch how our love grows 💖</p>

        <div className="meter-wrapper">
          <div
            className={`meter-bar ${loveValue > 100 ? 'over' : ''}`}
            style={{ width: `${Math.min(loveValue, maxLove)}%` }}
          >
            <span className="meter-value">{loveValue}</span>
          </div>
        </div>

        {loveValue >= 120 && (
          <p className={`overflow-warning ${shakeWarning ? 'shake' : ''}`}>
            ⚠️ Warning: Too much love to handle ❤️
          </p>
        )}
      </div>
    </section>
  );
}


function PhotoMemoriesSection({ isVisible }: { isVisible: boolean }) {
  return (
    <section className={`photo-section ${isVisible ? 'visible' : ''}`} id="memories">
      <div className="container">
        <h2 className="section-title">Our Beautiful Moments</h2>
        <p className="section-subtitle">Every memory with you is precious</p>

        <div className="photo-grid">
          <PhotoCard
            delay={0}
            caption="The day we met"
            imageComment="Add your favorite photo of Tapasvi here"
          />
          <PhotoCard
            delay={0.2}
            caption="Your beautiful smile"
            imageComment="Add a photo of Tapasvi smiling"
          />
          <PhotoCard
            delay={0.4}
            caption="Adventures together"
            imageComment="Add a photo from your adventures"
          />
          <PhotoCard
            delay={0.6}
            caption="Forever my favorite"
            imageComment="Add your most cherished photo"
          />
        </div>
      </div>
    </section>
  );
}

function PhotoCard({ delay, caption, imageComment }: { delay: number; caption: string; imageComment: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <div
      ref={cardRef}
      className="photo-card"
      style={{ animationDelay: `${delay}s` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="photo-placeholder">
        <div className="placeholder-icon">📷</div>
        <p className="placeholder-text">{imageComment}</p>
      </div>
      <div className="photo-caption">{caption}</div>
      <div className="card-shine"></div>
    </div>
  );
}

function LoveMessageSection({ isVisible }: { isVisible: boolean }) {
  return (
    <section className={`love-section ${isVisible ? 'visible' : ''}`} id="love-message">
      <div className="container">
        <div className="love-card">
          <div className="love-content">
            <h2 className="love-title">To My Dearest Tapasvi</h2>

            <div className="love-messages">
              <p className="love-message message-1">
                On this special day, I want you to know how incredibly blessed I feel
                to have you in my life. You bring light to my darkest days and joy
                to every moment we share together.
              </p>

              <p className="love-message message-2">
                Your smile is my favorite sight, your laugh is my favorite sound,
                and your happiness is my life's purpose. Every day with you is a
                gift I cherish deeply.
              </p>

              <p className="love-message message-3">
                Happy Birthday, my love! May this year bring you all the happiness,
                success, and beautiful moments you truly deserve. I promise to be
                by your side through it all, celebrating every victory and supporting
                you through every challenge.
              </p>

              <div className="signature">
                With all my love, always ❤️
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SurpriseSection({
  isVisible,
  surpriseRevealed,
  onReveal
}: {
  isVisible: boolean;
  surpriseRevealed: boolean;
  onReveal: () => void;
}) {
  const heartRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    if (surpriseRevealed || isAnimating) return;

    setIsAnimating(true);

    setTimeout(() => {
      onReveal();
      setIsAnimating(false);
    }, 600);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heartRef.current || surpriseRevealed) return;

    const heart = heartRef.current;
    const rect = heart.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    heart.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.1)`;
  };

  const handleMouseLeave = () => {
    if (!heartRef.current || surpriseRevealed) return;
    heartRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  };

  return (
    <section className={`surprise-section ${isVisible ? 'visible' : ''}`} id="surprise">
      <div className="container">
        <h2 className="section-title">One More Thing...</h2>

        <div className="surprise-container">
          {!surpriseRevealed ? (
            <div
              ref={heartRef}
              className={`surprise-heart ${isAnimating ? 'animating' : ''}`}
              onClick={handleClick}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="heart-icon">❤️</div>
              <p className="heart-text">Click me!</p>
            </div>
          ) : (
            <div className="surprise-message">
              <div className="surprise-confetti">
                <span>🎉</span>
                <span>✨</span>
                <span>💖</span>
                <span>🎊</span>
                <span>💕</span>
                <span>⭐</span>
              </div>

              <h3 className="surprise-title">You Are My Everything!</h3>

              <p className="surprise-text">
                Tapasvi, you make every day brighter just by being you.
                Thank you for being the most amazing person I know.
                Here's to many more birthdays, adventures, and beautiful
                moments together. I love you more than words can express!
              </p>

              <div className="surprise-hearts">
                <span>❤️</span>
                <span>💕</span>
                <span>💖</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>Made with Lots of Love ❤️ for Tapasvi's Special Day</p>
      <p className="footer-date">{new Date().getFullYear()}</p>
    </footer>
  );
}

export default App;
