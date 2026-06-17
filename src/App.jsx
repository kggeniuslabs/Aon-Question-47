import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    interest: '',
    agree: false,
  });

  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState('');
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('subscribers');
    if (saved) {
      setSubscribers(JSON.parse(saved));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (status === 'error') {
      setStatus(null);
      setMessage('');
    }
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();

    setStatus(null);
    setMessage('');

    const fullName = formData.fullName.trim();
    const email = formData.email.trim().toLowerCase();
    const interest = formData.interest.trim();

    if (!fullName) {
      setStatus('error');
      setMessage('Please enter your name');
      return;
    }

    if (!email) {
      setStatus('error');
      setMessage('Email cannot be empty');
      return;
    }

    if (!validateEmail(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    if (!interest) {
      setStatus('error');
      setMessage('Please select an interest');
      return;
    }

    if (!formData.agree) {
      setStatus('error');
      setMessage('Please accept the terms to continue');
      return;
    }

    const alreadyExists = subscribers.some((item) => item.email === email);
    if (alreadyExists) {
      setStatus('error');
      setMessage('This email is already subscribed');
      return;
    }

    const newSubscriber = {
      fullName,
      email,
      interest,
      subscribedAt: new Date().toLocaleString(),
    };

    const updatedSubscribers = [...subscribers, newSubscriber];
    setSubscribers(updatedSubscribers);
    localStorage.setItem('subscribers', JSON.stringify(updatedSubscribers));

    setStatus('success');
    setMessage(`Thanks, ${fullName}! You’ve subscribed successfully.`);

    setFormData({
      fullName: '',
      email: '',
      interest: '',
      agree: false,
    });

    setTimeout(() => {
      setStatus(null);
      setMessage('');
    }, 4000);
  };

  return (
    <div className="page">
      <div className="subscription-card">
        <div className="badge">Newsletter</div>

        <div className="card-header">
          <h1>Stay in the loop</h1>
          <p>
            Get product updates, beginner-friendly tips, and useful resources
            straight to your inbox.
          </p>
        </div>

        <form onSubmit={handleSubscribe} className="subscription-form">
          <div className="form-field">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className={
                status === 'error'
                  ? 'input-error'
                  : status === 'success'
                  ? 'input-success'
                  : ''
              }
            />
            <small>We’ll only send relevant updates. No spam.</small>
          </div>

          <div className="form-field">
            <label htmlFor="interest">What are you interested in?</label>
            <select
              id="interest"
              name="interest"
              value={formData.interest}
              onChange={handleChange}
            >
              <option value="">Select an option</option>
              <option value="Web Development">Web Development</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="JavaScript Tips">JavaScript Tips</option>
              <option value="Career Updates">Career Updates</option>
            </select>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />
            <span>I agree to receive email updates and accept the privacy policy.</span>
          </label>

          <button type="submit" className="subscribe-btn">
            Subscribe now
          </button>

          {message && (
            <div className={`message-box ${status}`}>
              <span className="icon">{status === 'success' ? '✓' : '⚠'}</span>
              <span>{message}</span>
            </div>
          )}
        </form>

        {subscribers.length > 0 && (
          <div className="subscriber-preview">
            <h2>Recent subscribers</h2>
            <ul>
              {subscribers.slice(-3).reverse().map((item, index) => (
                <li key={index}>
                  <strong>{item.fullName}</strong> — {item.email}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;