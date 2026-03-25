import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Mail, Lock, User, UserCheck, UserCog } from 'lucide-react';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleSelect = (role) => {
    setFormData({ ...formData, role });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await register(formData);
    setLoading(false);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <GraduationCap size={32} />
          </div>
          <h2 className="auth-title">Create your account</h2>
          <p className="auth-subtitle">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full name</label>
            <div className="input-wrapper">
              <span className="input-icon"><User size={20} /></span>
              <input
                type="text"
                name="name"
                className="auth-input"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Email address</label>
            <div className="input-wrapper">
              <span className="input-icon"><Mail size={20} /></span>
              <input
                type="email"
                name="email"
                className="auth-input"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <span className="input-icon"><Lock size={20} /></span>
              <input
                type="password"
                name="password"
                className="auth-input"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="input-group">
            <label>I am a</label>
            <div className="role-toggle">
              <button
                type="button"
                className={`role-btn ${formData.role === 'student' ? 'active' : ''}`}
                onClick={() => handleRoleSelect('student')}
              >
                <UserCheck size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                Student
              </button>
              <button
                type="button"
                className={`role-btn ${formData.role === 'instructor' ? 'active' : ''}`}
                onClick={() => handleRoleSelect('instructor')}
              >
                <UserCog size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                Instructor
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? <div className="spinner"></div> : 'Sign up'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;