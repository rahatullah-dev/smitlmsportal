import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Mail, KeyRound, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Container from '../../components/common/ui/Container';
import { Card, CardBody, CardHeader } from '../../components/common/ui/Card';
import FormInput from '../../components/common/forms/FormInput';
import Button from '../../components/common/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';

export default function ForgotPassword() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [sentEmail, setSentEmail] = useState('');
  const { resetPassword } = useAuth();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    const result = await resetPassword(data.email);
    if (result.error) {
      toast.error(result.error);
    } else {
      setSentEmail(data.email);
      setIsSuccess(true);
      toast.success(`Password reset link sent to ${data.email}`);
    }
  };

  return (
    <Container size="narrow" className="py-12 flex items-center justify-center min-h-[85vh]">
      <Card className="w-full max-w-md shadow-elevated border-slate-200 dark:border-slate-800 rounded-3xl">
        <CardHeader className="text-center pb-2 pt-6">
          <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-secondary-400 flex items-center justify-center mx-auto mb-3 shadow-md border border-primary-200 dark:border-primary-800">
            <KeyRound className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
            Forgot Password
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Saylani Mass IT Training Program Portal
          </p>
        </CardHeader>

        <CardBody className="space-y-6 p-6 sm:p-8">
          {!isSuccess ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-center">
                Enter your registered email address below. We will send you an official password reset link via Firebase Authentication.
              </p>

              <FormInput
                label="Registered Email Address"
                name="email"
                type="email"
                icon={Mail}
                placeholder="your.email@domain.com"
                register={register}
                errors={errors}
                required
              />

              <Button
                type="submit"
                isLoading={isSubmitting}
                icon={KeyRound}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 shadow-md"
              >
                Send Password Reset Link
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Check Your Inbox</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Password recovery instructions have been sent to <span className="font-bold text-primary-600 dark:text-secondary-400">{sentEmail}</span>. Please check your inbox and follow the link to reset your password.
              </p>
              <Button
                onClick={() => setIsSuccess(false)}
                variant="outline"
                size="sm"
                className="w-full"
              >
                Resend Email
              </Button>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs">
            <Link to={ROUTES.LOGIN} className="inline-flex items-center gap-1.5 text-primary-600 dark:text-secondary-400 font-bold hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portal Sign In
            </Link>
          </div>
        </CardBody>
      </Card>
    </Container>
  );
}
