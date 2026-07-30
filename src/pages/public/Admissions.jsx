import React, { useState } from 'react';
import Container from '../../components/common/ui/Container';
import PageHeader from '../../components/common/ui/PageHeader';
import SectionTitle from '../../components/common/ui/SectionTitle';
import Button from '../../components/common/ui/Button';
import AdmissionApplyModal from '../../components/public/AdmissionApplyModal';
import FAQAccordion from '../../components/public/FAQAccordion';
import { mockFaqs } from '../../data/mockFaqs';
import {
  FileText,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Download,
  AlertCircle,
  FileCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function Admissions() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  return (
    <div className="py-10 space-y-16">
      <Container>
        <PageHeader
          title="SMIT Admission Guidelines & Online Registration"
          subtitle="Simple 4-step process to secure your free seat in Saylani Mass IT Training batches."
          breadcrumbs={['Home', 'Admissions']}
        >
          <Button
            onClick={() => setIsApplyModalOpen(true)}
            icon={GraduationCap}
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 shrink-0 shadow-lg"
          >
            Apply for Free Admission Now
          </Button>
        </PageHeader>

        {/* Timeline Banner */}
        <div className="my-10">
          <SectionTitle
            title="Step-by-Step Admission Process"
            subtitle="Follow these simple steps from application submission to lab orientation."
            badge="Admission Roadmap"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 my-8">
            {[
              { step: '01', title: 'Online Form Submission', desc: 'Fill out candidate details, select preferred campus and course track.' },
              { step: '02', title: 'Admit Card Download', desc: 'Download your roll number slip with entry test venue date and time.' },
              { step: '03', title: 'Entrance Test', desc: 'Appear for the basic analytical logic & English comprehension test.' },
              { step: '04', title: 'Batch Allocation', desc: 'Merit list published and lab orientation schedule assigned.' },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-card space-y-3 relative">
                <span className="w-10 h-10 rounded-2xl bg-primary-600 text-white font-black flex items-center justify-center text-sm shadow-md">
                  {item.step}
                </span>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">{item.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Eligibility & Documents Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-12">
          {/* Eligibility Section */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-card space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-secondary-400 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Eligibility Criteria</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <span><strong>Education:</strong> Minimum Matriculation (Matric) or Intermediate for advanced tracks.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <span><strong>Age Limit:</strong> Candidates aged 16 to 35 years old.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <span><strong>Computer Literacy:</strong> Basic familiarity with operating computers and web browsing.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <span><strong>Time Commitment:</strong> Ability to attend 2 to 3 physical lab classes per week.</span>
              </li>
            </ul>
          </div>

          {/* Required Documents Section */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-card space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-accent-400 flex items-center justify-center">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Required Documents Checklist</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                <span>Original & Copy of CNIC / B-Form</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                <span>Father's / Guardian's CNIC Copy</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                <span>Latest Academic Marksheet / Degree Copy</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                <span>Two recent passport-size photographs</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Admission FAQs */}
        <div className="my-12">
          <SectionTitle
            title="Admission FAQs"
            subtitle="Common inquiries about entrance exams, merit lists, and lab timings."
            badge="Helpful Info"
            centered
          />
          <div className="max-w-3xl mx-auto my-6">
            <FAQAccordion items={mockFaqs.filter(f => f.category === 'Admissions' || f.category === 'General')} defaultOpenIndex={0} />
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-primary-900 via-primary-800 to-secondary-900 text-white text-center space-y-4 shadow-xl">
          <h3 className="text-2xl font-black">Ready to Take Your First Step?</h3>
          <p className="text-xs sm:text-sm text-white/80 max-w-lg mx-auto">
            Registration for Batch 2025 is currently open. Seats are filled strictly on entrance test merit.
          </p>
          <Button
            onClick={() => setIsApplyModalOpen(true)}
            icon={GraduationCap}
            className="bg-accent-500 hover:bg-accent-600 text-slate-900 font-bold px-8 py-3.5"
          >
            Fill Out Online Registration Form
          </Button>
        </div>
      </Container>

      <AdmissionApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
      />
    </div>
  );
}
