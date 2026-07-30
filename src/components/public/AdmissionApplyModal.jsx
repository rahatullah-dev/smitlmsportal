import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Send, GraduationCap, Building2, User, Mail, Phone } from 'lucide-react';
import Modal from '../common/ui/Modal';
import FormInput from '../common/forms/FormInput';
import FormSelect from '../common/forms/FormSelect';
import Button from '../common/ui/Button';

export default function AdmissionApplyModal({ isOpen, onClose, defaultCourseTitle = '' }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    defaultValues: {
      course: defaultCourseTitle || 'Certified Web & Mobile App Development',
      campus: 'Karachi - Bahadurabad Campus',
      shift: 'Morning Shift (09:00 AM - 11:00 AM)'
    }
  });

  const onSubmit = (data) => {
    toast.success(`Application submitted! Registration ID: SMIT-${Math.floor(100000 + Math.random() * 900000)}.`);
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="SMIT Free Admission Registration Form" maxWidth="max-w-xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Complete your online registration for Saylani Mass IT Training (SMIT) Batch 2025. Admissions are 100% free of tuition.
        </p>

        <FormInput
          label="Full Candidate Name"
          name="fullName"
          placeholder="e.g. Muhammad Hamza"
          register={register}
          errors={errors}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label="CNIC / B-Form Number"
            name="cnic"
            placeholder="42101-XXXXXXX-X"
            register={register}
            errors={errors}
            required
          />
          <FormInput
            label="Mobile Number"
            name="phone"
            type="tel"
            placeholder="0300-1234567"
            register={register}
            errors={errors}
            required
          />
        </div>

        <FormInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="candidate@gmail.com"
          register={register}
          errors={errors}
          required
        />

        <FormSelect
          label="Selected Program Track"
          name="course"
          register={register}
          errors={errors}
          options={[
            { label: 'Certified Web & Mobile App Development (1 Year)', value: 'Certified Web & Mobile App Development' },
            { label: 'Artificial Intelligence & Agentic AI (6 Months)', value: 'Artificial Intelligence & Agentic AI' },
            { label: 'Cyber Security & Ethical Hacking (6 Months)', value: 'Cyber Security & Ethical Hacking' },
            { label: 'Cloud Native & DevOps Engineering (6 Months)', value: 'Cloud Native & DevOps Engineering' },
            { label: 'Graphic Design, UI/UX & Product Design (6 Months)', value: 'Graphic Design, UI/UX & Product Design' },
            { label: 'Python Programming & Data Analytics (4 Months)', value: 'Python Programming & Data Analytics' },
          ]}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormSelect
            label="Campus Location"
            name="campus"
            register={register}
            errors={errors}
            options={[
              { label: 'Karachi - Bahadurabad Headquarters', value: 'Karachi - Bahadurabad' },
              { label: 'Karachi - Gulshan-e-Iqbal Campus', value: 'Karachi - Gulshan' },
              { label: 'Lahore - Johar Town Campus', value: 'Lahore - Johar Town' },
              { label: 'Faisalabad - Peoples Colony Campus', value: 'Faisalabad Campus' },
              { label: 'Islamabad - Blue Area Campus', value: 'Islamabad Campus' },
              { label: 'Hyderabad - Latifabad Campus', value: 'Hyderabad Campus' },
            ]}
          />
          <FormSelect
            label="Preferred Timing Slot"
            name="shift"
            register={register}
            errors={errors}
            options={[
              { label: 'Morning Shift (09:00 AM - 11:00 AM)', value: 'Morning' },
              { label: 'Afternoon Shift (02:00 PM - 04:00 PM)', value: 'Afternoon' },
              { label: 'Evening Shift (06:00 PM - 08:00 PM)', value: 'Evening' },
              { label: 'Weekend Special (Sat & Sun)', value: 'Weekend' },
            ]}
          />
        </div>

        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} icon={Send} className="bg-primary-600 hover:bg-primary-700 text-white">
            Submit Free Admission Form
          </Button>
        </div>
      </form>
    </Modal>
  );
}
