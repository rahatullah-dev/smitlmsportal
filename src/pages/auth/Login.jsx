import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Lock, Mail, GraduationCap, ShieldCheck, UserCheck, ArrowRight, Eye, EyeOff, KeyRound, AlertCircle } from 'lucide-react';
import Container from '../../components/common/ui/Container';
import { Card, CardBody, CardHeader } from '../../components/common/ui/Card';
import FormInput from '../../components/common/forms/FormInput';
import Button from '../../components/common/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../constants/roles';
import { ROUTES } from '../../constants/routes';

export default function Login() {
  const [selectedRole, setSelectedRole] = useState(ROLES.STUDENT);
  const [showPassword, setShowPassword] = useState(false);
  const [authErrorMessage, setAuthErrorMessage] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const getPresetEmail = (role) => {
    switch (role) {
      case ROLES.ADMIN:
      case ROLES.SUPER_ADMIN:
        return 'admin@smit.org';
      case ROLES.TRAINER:
        return 'trainer@smit.org';
      default:
        return 'student@smit.org';
    }
  };

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      email: 'student@smit.org',
      password: 'Password123!',
    },
  });

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setValue('email', getPresetEmail(role));
    setAuthErrorMessage(null);
  };

  const onSubmit = async (data) => {
    setAuthErrorMessage(null);
    const result = await login(data.email, data.password, selectedRole);

    if (!result.success) {
      setAuthErrorMessage(result.error);
      toast.error(result.error);
      return;
    }

    const userRole = result.profile?.role || selectedRole;
    toast.success(`Welcome back! Logged in as ${userRole.toUpperCase()}`);

    // Redirect based on role resolved from Firestore
    const destination = location.state?.from?.pathname || (
      userRole === ROLES.SUPER_ADMIN || userRole === ROLES.ADMIN
        ? ROUTES.ADMIN_DASHBOARD
        : userRole === ROLES.TRAINER
        ? ROUTES.TRAINER_DASHBOARD
        : ROUTES.STUDENT_DASHBOARD
    );

    navigate(destination, { replace: true });
  };

  return (
    <Container size="narrow" className="py-12 flex items-center justify-center min-h-[85vh]">
      <Card className="w-full max-w-md shadow-elevated border-slate-200 dark:border-slate-800 rounded-3xl">
        <CardHeader className="text-center pb-2 pt-6">
          <Link to={ROUTES.HOME} className="inline-flex items-center gap-2 group mb-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600 to-secondary-500 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              S
            </div>
          </Link>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
            SMIT Portal Sign In
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Saylani Mass IT Training Program Student & Staff Portal
          </p>
        </CardHeader>

        <CardBody className="space-y-6 p-6 sm:p-8">
          {/* Role Tab Selection */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => handleRoleSelect(ROLES.STUDENT)}
              className={`py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                selectedRole === ROLES.STUDENT
                  ? 'bg-white dark:bg-slate-700 text-primary-600 dark:text-secondary-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-4 h-4" /> Student
            </button>
            <button
              type="button"
              onClick={() => handleRoleSelect(ROLES.TRAINER)}
              className={`py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                selectedRole === ROLES.TRAINER
                  ? 'bg-white dark:bg-slate-700 text-primary-600 dark:text-secondary-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <UserCheck className="w-4 h-4" /> Trainer
            </button>
            <button
              type="button"
              onClick={() => handleRoleSelect(ROLES.ADMIN)}
              className={`py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                selectedRole === ROLES.ADMIN || selectedRole === ROLES.SUPER_ADMIN
                  ? 'bg-white dark:bg-slate-700 text-primary-600 dark:text-secondary-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> Admin
            </button>
          </div>

          {/* Auth Error Banner */}
          {authErrorMessage && (
            <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authErrorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormInput
              label="Registered Email Address"
              name="email"
              type="email"
              icon={Mail}
              placeholder={`${selectedRole}@smit.org`}
              register={register}
              errors={errors}
              required
            />

            <div className="relative">
              <FormInput
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                icon={Lock}
                placeholder="••••••••"
                register={register}
                errors={errors}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400 font-medium">
                <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" defaultChecked />
                Remember Session
              </label>
              <Link
                to={ROUTES.FORGOT_PASSWORD}
                className="text-primary-600 dark:text-secondary-400 hover:underline font-bold"
              >
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              isLoading={isSubmitting}
              icon={ArrowRight}
              iconPosition="right"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 shadow-md"
            >
              Sign In to {selectedRole.toUpperCase()} Portal
            </Button>
          </form>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500">
            <Link to={ROUTES.HOME} className="text-primary-600 dark:text-secondary-400 hover:underline font-bold">
              ← Return to Main Website
            </Link>
          </div>
        </CardBody>
      </Card>
    </Container>
  );
}
