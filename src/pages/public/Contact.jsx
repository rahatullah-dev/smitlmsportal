import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Container from '../../components/common/ui/Container';
import PageHeader from '../../components/common/ui/PageHeader';
import FormInput from '../../components/common/forms/FormInput';
import FormTextArea from '../../components/common/forms/FormTextArea';
import FormSelect from '../../components/common/forms/FormSelect';
import Button from '../../components/common/ui/Button';
import { Mail, Phone, MapPin, Send, Clock, Building, MessageSquare, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [selectedCampus, setSelectedCampus] = useState('Karachi - Bahadurabad Headquarters');
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    toast.success(`Thank you ${data.fullName}! Your inquiry message for ${selectedCampus} has been dispatched to SMIT Administration.`);
    reset();
  };

  return (
    <div className="py-10 space-y-12">
      <Container>
        <PageHeader
          title="Contact SMIT Administration & Support"
          subtitle="Have questions regarding admissions, lab access, entry test schedules, or corporate hiring?"
          breadcrumbs={['Home', 'Contact']}
        />

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-8">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-secondary-400 flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">Headquarters</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Bahadurabad Chowrangi, Karachi, Sindh, Pakistan
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-secondary-400 flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">Email Inquiries</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              support@saylani.org<br />admissions@saylani.org
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-accent-400 flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">Official Helpline</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              +92 (21) 111-729-526<br />UAN Toll Free
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">Working Hours</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Mon - Sat: 09:00 AM - 08:00 PM<br />Sunday: Closed
            </p>
          </div>
        </div>

        {/* Contact Form & Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 my-10">
          {/* Form */}
          <div className="lg:col-span-2 p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-card space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">Send an Official Inquiry</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Fill out the form below and our administration support team will reply within 24 business hours.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  label="Full Name"
                  name="fullName"
                  placeholder="e.g. Rahat Ullah"
                  register={register}
                  errors={errors}
                  required
                />
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="rahatullah.dev@gmail.com"
                  register={register}
                  errors={errors}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  label="Phone / WhatsApp"
                  name="phone"
                  placeholder="0300-1234567"
                  register={register}
                  errors={errors}
                  required
                />
                <FormSelect
                  label="Target Campus"
                  name="campus"
                  register={register}
                  errors={errors}
                  options={[
                    { label: 'Peshawar - Hayatabad', value: 'Peshawar - Hayatabad' },
                    { label: 'Karachi - Bahadurabad HQ', value: 'Karachi - Bahadurabad' },
                    { label: 'Karachi - Gulshan-e-Iqbal', value: 'Karachi - Gulshan' },
                    { label: 'Lahore - Johar Town', value: 'Lahore - Johar Town' },
                    { label: 'Faisalabad - Peoples Colony', value: 'Faisalabad' },
                    { label: 'Islamabad - Blue Area', value: 'Islamabad' },
                  ]}
                />
              </div>

              <FormInput
                label="Inquiry Topic / Subject"
                name="subject"
                placeholder="e.g. Entry Test Admit Card Query"
                register={register}
                errors={errors}
                required
              />

              <FormTextArea
                label="Message Details"
                name="message"
                placeholder="Write your detailed inquiry here..."
                rows={4}
                register={register}
                errors={errors}
                required
              />

              <Button type="submit" isLoading={isSubmitting} icon={Send} className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-3">
                Send Inquiry Message
              </Button>
            </form>
          </div>

          {/* Interactive Map Placeholder */}
          <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-6 border border-slate-800 flex flex-col justify-between shadow-xl">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-secondary-300 text-xs font-bold border border-white/10">
                <Building className="w-3.5 h-3.5" /> Physical Campus Locations
              </span>
              <h3 className="text-xl font-bold">Visit SMIT Campuses</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Visit our physical administrative counters during open lab hours for document verification and admit card issuance.
              </p>
            </div>

            {/* Styled Map Illustration */}
            <div className="relative h-56 rounded-2xl bg-slate-800/80 border border-slate-700/80 overflow-hidden flex items-center justify-center p-4">
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `radial-gradient(circle, #00BFA5 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }}
              />
              <div className="text-center space-y-2 relative z-10">
                <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center mx-auto shadow-glow-primary animate-bounce-slow">
                  <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-sm text-white">SMIT Headquarters Karachi</h4>
                <p className="text-[11px] text-secondary-400 font-semibold">Coordinates: 24.8824° N, 67.0694° E</p>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-400 text-center">
              Available in Karachi • Lahore • Islamabad • Faisalabad • Hyderabad
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
