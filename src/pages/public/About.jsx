import React from 'react';
import Container from '../../components/common/ui/Container';
import PageHeader from '../../components/common/ui/PageHeader';
import SectionTitle from '../../components/common/ui/SectionTitle';
import StatsBar from '../../components/public/StatsBar';
import CTASection from '../../components/public/CTASection';
import { Target, Heart, Shield, Award, CheckCircle2, Sparkles, Compass, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="py-10 space-y-16">
      <Container>
        <PageHeader
          title="About Saylani Mass IT Training (SMIT)"
          subtitle="Empowering hundreds of thousands of young Pakistanis with high-value free IT education."
          breadcrumbs={['Home', 'About Us']}
        />

        {/* Institute Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center my-10">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-950/60 text-primary-700 dark:text-secondary-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Established by Saylani Welfare Trust
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100 leading-tight">
              A Mission to Create 1 Million Skilled Software Engineers
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Saylani Welfare International Trust established the Saylani Mass IT Training (SMIT) program with a clear vision: to alleviate poverty by equipping youth with high-income technology skills.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Under the guidance of visionary leadership, SMIT has expanded from a single computer lab into a national network of 18+ campuses across Pakistan. We offer completely free training in Full-Stack Web Development, Artificial Intelligence, DevOps, Mobile Apps, Cyber Security, and Graphic Design.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                <div className="text-2xl font-black text-primary-600 dark:text-secondary-400">18+</div>
                <div className="text-xs text-slate-500 font-medium">Physical Campuses</div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                <div className="text-2xl font-black text-accent-500">100,000+</div>
                <div className="text-xs text-slate-500 font-medium">Graduates & Freelancers</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-primary-900 to-primary-800 text-white space-y-3 shadow-lg">
              <Compass className="w-8 h-8 text-accent-400" />
              <h3 className="text-xl font-bold">Our Vision</h3>
              <p className="text-xs text-white/80 leading-relaxed">
                To position Pakistan as a leading global technology hub by producing world-class software developers, AI developers, and tech entrepreneurs capable of bringing foreign exchange into the country.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-secondary-600 to-primary-900 text-white space-y-3 shadow-lg">
              <Target className="w-8 h-8 text-accent-400" />
              <h3 className="text-xl font-bold">Our Mission</h3>
              <p className="text-xs text-white/80 leading-relaxed">
                To provide free, accessible, and high-quality IT education to youth regardless of socio-economic background, backed by hands-on lab projects, mentorship, and career placement services.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="my-16">
          <SectionTitle
            title="Our Core Values"
            subtitle="The fundamental principles that guide our educational institution."
            badge="Institutional Values"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 my-8">
            {[
              { title: 'Inclusivity', desc: '100% free education open to everyone based on merit and passion.' },
              { title: 'Excellence', desc: 'Curriculum built according to global Silicon Valley standards.' },
              { title: 'Innovation', desc: 'Teaching cutting-edge Agentic AI, MERN, and Cloud technology.' },
              { title: 'Empowerment', desc: 'Turning students into self-reliant IT freelancers and salaried engineers.' },
            ].map((value, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-card space-y-2 text-center">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-secondary-400 flex items-center justify-center mx-auto font-black text-sm">
                  {idx + 1}
                </div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base">{value.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones & Timeline */}
        <div className="my-16">
          <SectionTitle
            title="Milestones & Achievements"
            subtitle="A decade of continuous innovation and educational growth across Pakistan."
            badge="Journey Timeline"
            centered
          />

          <div className="max-w-3xl mx-auto space-y-6 my-8">
            {[
              { year: '2013', title: 'Program Foundation', desc: 'Launched the first Web Development batch in Karachi.' },
              { year: '2017', title: 'Multi-City Expansion', desc: 'Expanded physical labs to Lahore, Faisalabad, and Hyderabad.' },
              { year: '2021', title: 'AI & Data Science Wing', desc: 'Introduced Deep Learning, Python Data Science, and Mobile App tracks.' },
              { year: '2025', title: '100K+ Graduates Milestone', desc: 'Crossed 100,000 certified graduates working in tech firms and freelancing worldwide.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                <span className="px-3 py-1 rounded-xl bg-primary-600 text-white font-extrabold text-xs shrink-0">
                  {item.year}
                </span>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Component */}
        <StatsBar />

        {/* Call to Action */}
        <div className="pt-10">
          <CTASection />
        </div>
      </Container>
    </div>
  );
}
