import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const navigate = useNavigate();
  const API_URL = import.meta.env.DEV
    ? 'http://localhost:4002'
    : 'https://aichatbot-mern-jptb.onrender.com';

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice('');
    try {
      await axios.post(`${API_URL}/auth/register`, { name, email, password });
      navigate('/login', { state: { notice: 'Account created. Please sign in.' } });
    } catch (error) {
      setNotice(error.response?.data?.error ?? 'Could not create account. Please check the backend connection.');
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="signup-title">
        <div className="auth-brand" aria-label="AI Chatbot">
          <span className="auth-brand-icon" aria-hidden="true">AI</span>
          <span>AI Chatbot</span>
        </div>

        <div className="auth-heading">
          <h1 id="signup-title">Create your account</h1>
          <p>Join the conversation and meet your AI assistant.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="signup-name">Your name</label>
            <input
              id="signup-name"
              name="name"
              type="text"
              placeholder=" enter name"
              autoComplete="name"
              required
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
                onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={8}
              required
                onChange={(e) => setPassword(e.target.value)}        
                />
            <span className="auth-hint">Use at least 8 characters.</span>
          </div>

          <button className="auth-submit" type="submit">Create account</button>
          {notice && <p className="auth-notice" role="status">{notice}</p>}
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}

export default Signup;
