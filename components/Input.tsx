import React from 'react';

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string };

export default function Input({ label, ...rest }: Props) {
  return (
    <label style={{ display: 'block', marginBottom: 12 }}>
      {label && <div style={{ marginBottom: 6 }}>{label}</div>}
      <input
        {...rest}
        style={{
          width: '100%',
          padding: '10px 12px',
          borderRadius: 8,
          border: '1px solid #ddd',
          boxSizing: 'border-box'
        }}
      />
    </label>
  );
}
