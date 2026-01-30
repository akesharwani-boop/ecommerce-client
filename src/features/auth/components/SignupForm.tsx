import { useState } from 'react';
import { useSignup } from '../api/auth.queries';
import { useNavigate } from 'react-router-dom';

export const SignupForm = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending, isError, error } = useSignup();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name || !email || !password) return;

    try {
      await mutateAsync({
        name,
        email,
        password,
        avatar: 'https://api.lorem.space/image/face?w=640&h=480',
      });

      // after successful signup → login page
      navigate('/login', { replace: true });
    } catch {
      // error handled by react-query state
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-[380px] bg-white p-6 rounded-lg shadow"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

      <input
        placeholder="Name"
        className="w-full border p-2 mb-3 rounded"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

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
          {(error as Error)?.message || 'Signup failed'}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-black text-white p-2 rounded hover:bg-gray-800 transition"
      >
        {isPending ? 'Creating account...' : 'Sign Up'}
      </button>

      <p className="text-sm text-center mt-4">
        Already have an account?{' '}
        <span
          onClick={() => navigate('/login')}
          className="text-blue-500 cursor-pointer"
        >
          Sign In
        </span>
      </p>
    </form>
  );
};