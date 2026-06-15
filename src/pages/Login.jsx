import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '../components';
import { useAuth } from '../context';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-earth-100 flex items-center justify-center px-6 py-12">
      <Card className="max-w-md w-full" accent elevated>
        <div className="text-center mb-8">
          <h1 className="text-h1 text-primary-700 mb-2">HourHero</h1>
          <p className="text-body text-neutral-500">Welcome back! Log in to track your impact.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Email Address"
            type="email"
            id="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <Input
            label="Password"
            type="password"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          {error && (
            <div className="p-3 bg-error/10 border border-error/20 rounded-button text-caption text-error text-center">
              {error}
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full" 
            loading={loading}
          >
            {loading ? 'Logging in...' : 'Log In'}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-body-sm text-neutral-500">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary-500 font-medium hover:underline">
              Sign up for free
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Login;
