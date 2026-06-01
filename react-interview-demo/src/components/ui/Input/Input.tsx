import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = ({ label, ...props }: InputProps) => {
  return (
    <div style={{ marginBottom: 'var(--space-16)', width: '100%' }}>
      {label && <label style={{ display: 'block', marginBottom: 'var(--space-8)', fontWeight: 800, textTransform: 'uppercase' }}>{label}</label>}
      <input
        className="neo-input"
        {...props}
      />
    </div>
  );
};
