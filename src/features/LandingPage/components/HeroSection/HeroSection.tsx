import { useState, useEffect } from 'react';
import { Button } from '../../../../components/Button/Button';
import { joinWaitlist, track } from '../../../../utils/marketing';
import './HeroSection.css';

const WAITLIST_KEY = 'wheelium_waitlist';
const WAITLIST_START = new Date('2025-10-06T00:00:00Z').getTime(); // 103 days before Jan 17, 2026
const SIGNUP_INTERVAL = 12 * 60 * 60 * 1000; // 12 hours

function getQueuePosition(): number {
  return Math.floor((Date.now() - WAITLIST_START) / SIGNUP_INTERVAL) + 1;
}

type WaitlistData = {
  email: string;
  queuePosition: number;
};

const HeroSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [queuePosition, setQueuePosition] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(WAITLIST_KEY);
    if (saved) {
      const data: WaitlistData = JSON.parse(saved);
      setQueuePosition(data.queuePosition);
      setSubmitted(true);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(false);

    const ok = await joinWaitlist(email);
    if (!ok) {
      setError(true);
      setSubmitting(false);
      return;
    }

    const position = getQueuePosition();
    const data: WaitlistData = { email, queuePosition: position };
    localStorage.setItem(WAITLIST_KEY, JSON.stringify(data));
    setQueuePosition(position);
    setSubmitted(true);
    setSubmitting(false);
    track('waitlist_joined');
  };

  return (
    <section className="hero-section">
      <div className="hero-pill">Introducing Wheelium</div>
      <h1 className="hero-title">
        From Wheel Strategy to <span className="hero-title-italic">Wheel System.</span>
      </h1>
      <p className="hero-subtitle">
        Backtest your rules, track what works, and never miss an entry or exit.
      </p>

      <div className="waitlist-container">
        <form className={`waitlist-form ${submitted ? 'fade-out' : ''}`} onSubmit={handleSubmit}>
          <input
            type="email"
            className="waitlist-input"
            placeholder="Your Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={submitting}
          />
          <Button type="submit" disabled={submitting}>Get Early Access</Button>
        </form>

        {!submitted && (
          <div className="waitlist-helper">
            {error && (
              <p className="waitlist-error" role="alert">
                Something went wrong. Please try again.
              </p>
            )}
            <p className="waitlist-consent">Get Early Access: join the Wheelium waitlist.</p>
          </div>
        )}

        {submitted && (
          <div className="success-message fade-in">
            <p className="success-title">You're on the list!</p>
            <p className="success-detail">
              You're currently #{queuePosition.toLocaleString()} in line. Stay tuned for ways to get access sooner.
            </p>
          </div>
        )}
      </div>

      <div className="hero-divider"></div>
    </section>
  );
};

export default HeroSection;
