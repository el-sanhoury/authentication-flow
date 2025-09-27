import React, { useState } from 'react';
import Layout from '../components/Layout';
import Input from '../components/Input';
import { api } from '../lib/api';
import { useRouter } from 'next/router';
import { AxiosError } from 'axios';

export default function VerifyPage() {
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    setLoading(true);
    try {
      const form = new FormData();
      form.append('code', code);
      await api.post('/auth/verify-email', form);
      setMsg('Account verified. Redirecting…');
      setTimeout(() => router.push('/dashboard'), 800);
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      setMsg(err.response?.data?.message || err.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setMsg('');
    setLoading(true);
    try {
      await api.post('/auth/verify-email/resend-code');
      setMsg('Verification code resent');
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      setMsg(err.response?.data?.message || 'Resend failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <h2 style={{ marginBottom: 6 }}>Verify Account</h2>
      <p style={{ marginBottom: 20 }}>
        Enter the verification code (testing: <strong>123456</strong>).
      </p>
      <form onSubmit={submit}>
        <Input
          label="Verification Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        {msg && <div style={{ marginBottom: 8 }}>{msg}</div>}
        <button
          type="submit"
          disabled={loading}
          style={{ width: '100%', padding: 12, borderRadius: 8 }}
        >
          {loading ? 'Verifying…' : 'Verify'}
        </button>
      </form>
      <div style={{ marginTop: 12, textAlign: 'center' }}>
        <button
          onClick={resend}
          style={{ background: 'none', border: 'none', color: '#08f' }}
        >
          Resend code
        </button>
      </div>
    </Layout>
  );
}
