import { useState } from 'react';
import { useLogin } from '../api/auth.queries';
import { useNavigate } from 'react-router-dom';

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending, isError, error } = useLogin();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) return;

    try {
      await mutateAsync({ email, password });
      navigate('/', { replace: true });
    } catch {
      // handled by react-query
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-[380px] bg-white p-6 rounded-lg shadow"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Sign In</h2>

      <input
        type="email"
        placeholder="Email"
        className="w-full border p-2 mb-3 rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border p-2 mb-3 rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {isError && (
        <p className="text-red-500 text-sm mb-2">
          {(error as Error)?.message || 'Login failed'}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-black text-white p-2 rounded hover:bg-gray-800 transition"
      >
        {isPending ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
};