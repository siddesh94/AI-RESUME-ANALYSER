import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { registerUser } from '../api/auth.api';
import toast from "react-hot-toast";
import { useNavigate } from 'react-router-dom';

interface RegisterProps {
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const Register: React.FC<RegisterProps> = ({ loading, setLoading }) => {
    const [form, setForm] = useState({ name: '', email: '', password: '' })
    const navigate = useNavigate();


    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            setLoading(true);
            const data = await registerUser({
                name: form.name,
                email: form.email,
                password: form.password,
                age: 18
            });
            toast.success("Register successful");
            // Redirect to login page or home page
            navigate('/login');

            localStorage.setItem("token", data.token);
            console.log("Register success");
        } catch (err: any) {

            const message = err.response?.data?.message || err.message || "Register failed";
            toast.error(message);
            console.error(err);

        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 p-6">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                {/* Hero / Illustration side */}
                <div className="relative hidden md:flex flex-col items-start justify-center p-8 rounded-2xl bg-gradient-to-br from-slate-900/60 via-slate-800/40 to-transparent shadow-2xl overflow-hidden">
                    <div className="absolute -left-20 -top-20 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl animate-blob" />
                    <div className="absolute -right-10 -bottom-10 w-56 h-56 rounded-full bg-indigo-500/10 blur-2xl animate-blob animation-delay-2000" />

                    <h2 className="text-4xl font-semibold text-neutral-50 mb-2">Join the community</h2>
                    <p className="text-neutral-300 text-left max-w-sm">Create your account to get personalized AI resume insights, tailored recommendations and exclusive features.</p>

                    <ul className="mt-6 space-y-3 text-left text-sm text-neutral-300">
                        <li>• Premium, secure storage</li>
                        <li>• Fast AI feedback</li>
                        <li>• Beautiful analytics dashboard</li>
                    </ul>
                </div>

                {/* Form Card */}
                <div className="bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-semibold text-white">Create an account</h1>
                            <p className="text-sm text-neutral-300">Start your premium experience</p>
                        </div>
                        <div className="px-3 py-1 rounded-md text-amber-50 bg-gradient-to-r from-amber-500 to-amber-400 text-sm font-medium">Premium</div>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="relative">
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                                placeholder="Full name"
                            />
                            <label className="absolute left-4 top-2 text-xs text-neutral-300 pointer-events-none">Full name</label>
                        </div>

                        <div className="relative">
                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                                placeholder="Email address"
                            />
                            <label className="absolute left-4 top-2 text-xs text-neutral-300 pointer-events-none">Email address</label>
                        </div>

                        <div className="relative">
                            <input
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                                placeholder="Password"
                            />
                            <label className="absolute left-4 top-2 text-xs text-neutral-300 pointer-events-none">Password</label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 shadow-lg transform hover:-translate-y-0.5 transition disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                        <div className="text-center text-sm text-neutral-400">Already have an account? <Link to="/login" className="text-amber-300 font-medium">Sign in</Link></div>
                    </form>

                    <div className="mt-6 text-xs text-neutral-500">By creating an account you agree to our terms and privacy policy.</div>
                </div>
            </div>

            <style>{`
        .animate-blob{ animation: blob 8s infinite; }
        .animation-delay-2000{ animation-delay: 2s; }
        @keyframes blob{
          0%{ transform: translateY(0px) scale(1); }
          33%{ transform: translateY(-12px) scale(1.05); }
          66%{ transform: translateY(8px) scale(0.95); }
          100%{ transform: translateY(0px) scale(1); }
        }
      `}</style>
        </div>
    )
}

export default Register
