import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Register = () => {
  const navigate = useNavigate();
  const { register: registerUser, loading } = useAuthStore();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);

  const userType = watch('userType');

  const onSubmit = async (data) => {
    const result = await registerUser(data);
    
    if (result.success) {
      toast.success('Account created successfully!');
      navigate('/');
    } else {
      toast.error(result.error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.h1 
            className="text-5xl font-poppins font-bold bg-gradient-neon bg-clip-text text-transparent mb-2"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            vibe connect
          </motion.h1>
          <motion.p 
            className="text-text-secondary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Join the entertainment community
          </motion.p>
        </div>

        <motion.div 
          className="card-dark p-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-poppins font-semibold mb-6">Create Account</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Full Name
              </label>
              <input
                type="text"
                {...register('name', { required: 'Name is required' })}
                className="input-dark w-full"
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-neon-pink text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Email
              </label>
              <input
                type="email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address'
                  }
                })}
                className="input-dark w-full"
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="text-neon-pink text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                  className="input-dark w-full pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p className="text-neon-pink text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                I am a
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className={`card-dark p-4 cursor-pointer border-2 transition-all ${
                  userType === 'user' ? 'border-neon-purple shadow-neon' : 'border-transparent'
                }`}>
                  <input
                    type="radio"
                    value="user"
                    {...register('userType', { required: 'Please select user type' })}
                    className="hidden"
                  />
                  <div className="text-center">
                    <p className="font-semibold">User</p>
                    <p className="text-xs text-text-muted mt-1">Looking for entertainment</p>
                  </div>
                </label>
                <label className={`card-dark p-4 cursor-pointer border-2 transition-all ${
                  userType === 'subject' ? 'border-neon-purple shadow-neon' : 'border-transparent'
                }`}>
                  <input
                    type="radio"
                    value="subject"
                    {...register('userType', { required: 'Please select user type' })}
                    className="hidden"
                  />
                  <div className="text-center">
                    <p className="font-semibold">Provider</p>
                    <p className="text-xs text-text-muted mt-1">Offer entertainment</p>
                  </div>
                </label>
              </div>
              {errors.userType && (
                <p className="text-neon-pink text-sm mt-1">{errors.userType.message}</p>
              )}
            </div>

            {userType === 'subject' && (
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Service Type
                </label>
                <select
                  {...register('subjectType', { required: 'Service type is required' })}
                  className="input-dark w-full"
                >
                  <option value="">Select service type</option>
                  <option value="dj">DJ</option>
                  <option value="wedding_hall">Wedding Hall</option>
                  <option value="dancer">Dancer</option>
                  <option value="club_bar">Club/Bar</option>
                </select>
                {errors.subjectType && (
                  <p className="text-neon-pink text-sm mt-1">{errors.subjectType.message}</p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gradient w-full py-3 rounded-xl font-semibold text-white disabled:opacity-50 mt-6"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-text-muted">
              Already have an account?{' '}
              <Link to="/login" className="text-neon-purple hover:text-neon-pink font-semibold">
                Login
              </Link>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Register;
