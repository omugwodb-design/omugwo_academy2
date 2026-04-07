import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, CheckCircle, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

export const CompleteAccount: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const email = searchParams.get('email') || '';
  const name = searchParams.get('name') || '';
  const enrollmentId = searchParams.get('enrollmentId') || '';
  const courseId = searchParams.get('courseId') || '';
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password || password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // 1. Create auth user with the email and password
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            role: 'student',
          },
        },
      });
      
      if (authError) {
        // Handle specific error cases
        if (authError.message?.includes('already registered')) {
          toast.error('An account with this email already exists. Please log in instead.');
          navigate(`/login?next=/checkout/${courseId}`);
          return;
        }
        throw authError;
      }
      
      if (authData.user) {
        // 2. The auth trigger creates the public.users record automatically
        // Now update the enrollment to link to the new user
        await supabase
          .from('enrollments')
          .update({ 
            user_id: authData.user.id,
            metadata: null // Clear guest metadata
          })
          .eq('id', enrollmentId);
        
        // 3. Update the lead status
        await supabase
          .from('leads')
          .update({ status: 'converted' })
          .eq('email', email);
        
        setIsComplete(true);
        toast.success('Account created successfully!');
        
        // 4. Redirect to success page after a short delay
        setTimeout(() => {
          navigate(
            `/checkout/success?courseId=${encodeURIComponent(courseId)}&ref=FREE_ORDER&refId=${encodeURIComponent(enrollmentId)}&newAccount=true`
          );
        }, 2000);
      }
    } catch (error: any) {
      console.error('Error completing account:', error);
      
      // Handle specific error cases
      if (error.message?.includes('already registered')) {
        toast.error('An account with this email already exists. Please log in instead.');
      } else {
        toast.error(error.message || 'Failed to create account');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-green-100 dark:bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Account Created!</h1>
          <p className="text-gray-600 dark:text-gray-400">Redirecting you to your course...</p>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">Omugwo Academy</span>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2">
              Complete Your Account
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Set a password to access your course
            </p>
          </motion.div>
        </div>
        
        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-gray-200/50 dark:border-gray-800/50 shadow-xl">
            {/* User Info */}
            <div className="mb-6 p-4 bg-primary-50 dark:bg-primary-500/10 rounded-xl border border-primary-100 dark:border-primary-500/20">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Creating account for:</p>
              <p className="font-semibold text-gray-900 dark:text-white">{name || 'Guest User'}</p>
              <p className="text-sm text-primary-600 dark:text-primary-400">{email}</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    leftIcon={<Lock className="w-4 h-4" />}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Confirm Password
                </label>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  leftIcon={<Lock className="w-4 h-4" />}
                />
              </div>
              
              <div className="text-xs text-gray-500 dark:text-gray-400">
                <p>Password must be at least 8 characters.</p>
              </div>
              
              <Button
                type="submit"
                className="w-full"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Create Account & Continue
              </Button>
            </form>
            
            {/* Already have account */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <Link
                  to={`/login?next=/checkout/${courseId}`}
                  className="text-primary-600 dark:text-primary-400 font-semibold hover:underline"
                >
                  Log in
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>
        
        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-gray-500 dark:text-gray-400">
            By creating an account, you'll be able to access your course anytime, track your progress, and receive follow-up emails.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
