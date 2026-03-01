'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Music, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { apiClient } from '@/app/lib/api-client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      router.push('/');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      setLoading(true);
      const response = await apiClient.login(email, password);
      const { token } = response.data.data;

      // Save token
      localStorage.setItem('token', token);
      apiClient.setToken(token);

      // Redirect to home
      router.push('/');
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          'Login failed. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmail('demo@example.com');
    setPassword('demo123');
    // Trigger login with demo credentials
    setTimeout(async () => {
      try {
        setLoading(true);
        const response = await apiClient.login('demo@example.com', 'demo123');
        const { token } = response.data.data;
        localStorage.setItem('token', token);
        apiClient.setToken(token);
        router.push('/');
      } catch (err) {
        setError('Demo login failed. Please sign up first.');
      } finally {
        setLoading(false);
      }
    }, 100);
  };

  if (isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cerulean-dark via-cerulean-dark to-cerulean-dark/80 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-cerulean mb-4">
            <Music className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Cerulean</h1>
          <p className="text-cerulean-accent">Music Streaming Platform</p>
        </div>

        {/* Form */}
        <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-cerulean-accent/20 p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Welcome Back</h2>

          {error && (
            <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200 text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cerulean-accent/60" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-2 bg-white/10 border border-cerulean-accent/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-cerulean-accent focus:ring-2 focus:ring-cerulean-accent/20 transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cerulean-accent/60" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2 bg-white/10 border border-cerulean-accent/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-cerulean-accent focus:ring-2 focus:ring-cerulean-accent/20 transition-all duration-200"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 px-4 bg-gradient-cerulean text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cerulean-accent/40 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Signup Link */}
          <p className="text-center text-white/60 mt-6">
            Don&apos;t have an account?{' '}
            <a
              href="/signup"
              className="text-cerulean-accent hover:text-cerulean-highlight transition-colors font-medium"
            >
              Sign Up
            </a>
          </p>

          {/* Demo Button */}
          <div className="mt-6 pt-6 border-t border-cerulean-accent/20">
            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full py-2 px-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : 'Try Demo'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
