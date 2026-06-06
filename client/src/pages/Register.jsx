import React from 'react'
import { Link } from 'react-router-dom'
import { SignUp } from '@clerk/react'

const s = {
  formButtonPrimary: {
    background: 'linear-gradient(135deg, #FF6B35, #e55a2b)',
    borderRadius: 12,
    padding: '14px 20px',
    fontSize: 16,
    fontWeight: 700,
    height: 50,
    boxShadow: '0 4px 16px rgba(255, 107, 53, 0.3)',
    transition: 'all 0.2s',
  },
  formFieldInput: {
    borderRadius: 12,
    padding: '12px 16px',
    fontSize: 15,
    border: '2px solid #e0e0e0',
    background: '#fafafa',
    transition: 'all 0.2s',
  },
  socialButtonsBlockButton: {
    borderRadius: 12,
    border: '2px solid #e0e0e0',
    height: 48,
    padding: '11px 16px',
    fontWeight: 600,
    fontSize: 14,
    background: 'white',
    transition: 'all 0.2s',
  },
  socialButtonsBlockButtonText: {
    color: '#444',
    fontWeight: 600,
  },
  formFieldLabel: {
    fontSize: 14,
    fontWeight: 600,
    color: '#444',
    marginBottom: 4,
  },
  dividerText: {
    color: '#999',
    fontSize: 13,
    fontWeight: 500,
    padding: '0 12px',
  },
  dividerLine: {
    background: '#e0e0e0',
  },
  alert: {
    borderRadius: 10,
    padding: '12px 14px',
    fontSize: 13,
  },
  headerTitle: { display: 'none' },
  headerSubtitle: { display: 'none' },
  footer: { display: 'none' },
  socialButtonsBlockButtonArrow: { display: 'none' },
}

export default function Register() {
  return (
    <div className="auth-page">
      <div className="auth-bg-shapes">
        <div className="auth-shape auth-shape-1"></div>
        <div className="auth-shape auth-shape-2"></div>
        <div className="auth-shape auth-shape-3"></div>
      </div>
      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-logo">
            <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
              <rect width="64" height="64" rx="14" fill="white"/>
              <circle cx="32" cy="32" r="20" fill="none" stroke="#FF6B35" strokeWidth="3.5"/>
              <polygon points="44,20 36,36 20,44 28,28" fill="#FF6B35" opacity="0.95"/>
              <polygon points="44,20 36,36 32,32" fill="#FF6B35" opacity="0.6"/>
            </svg>
          </div>
          <h1 className="auth-brand-name">TravelGo</h1>
        </div>
        <div className="auth-card">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join TravelGo and explore East Africa</p>
          <SignUp
            signInUrl="/login"
            appearance={{
              variables: {
                colorPrimary: '#FF6B35',
                colorForeground: '#333',
                colorMutedForeground: '#999',
                colorBackground: 'transparent',
                colorInputBackground: '#fafafa',
                colorInputForeground: '#333',
                colorBorder: '#e0e0e0',
                colorDanger: '#dc3545',
                colorSuccess: '#28a745',
                borderRadius: '12px',
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                spacing: '1rem',
              },
              elements: {
                ...s,
                formButtonPrimary: {
                  ...s.formButtonPrimary,
                  ':hover': {
                    background: 'linear-gradient(135deg, #e55a2b, #d94d1f)',
                    transform: 'translateY(-1px)',
                    boxShadow: '0 6px 20px rgba(255, 107, 53, 0.4)',
                  },
                },
                formFieldInput: {
                  ...s.formFieldInput,
                  ':focus': {
                    borderColor: '#FF6B35',
                    background: 'white',
                    boxShadow: '0 0 0 3px rgba(255, 107, 53, 0.1)',
                  },
                },
                socialButtonsBlockButton: {
                  ...s.socialButtonsBlockButton,
                  ':hover': {
                    borderColor: '#FF6B35',
                    background: '#fff8f5',
                    boxShadow: '0 2px 8px rgba(255, 107, 53, 0.1)',
                  },
                },
              },
            }}
          />
          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}