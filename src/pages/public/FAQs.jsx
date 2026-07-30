import React, { useState } from 'react';
import Container from '../../components/common/ui/Container';
import PageHeader from '../../components/common/ui/PageHeader';
import FAQAccordion from '../../components/public/FAQAccordion';
import { mockFaqs, FAQ_CATEGORIES } from '../../data/mockFaqs';
import { Search, HelpCircle, MessageSquare, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import Button from '../../components/common/ui/Button';

export default function FAQs() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = mockFaqs.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-10 space-y-12">
      <Container>
        <PageHeader
          title="Frequently Asked Questions"
          subtitle="Find answers to all your questions regarding SMIT admissions, courses, labs, and certification."
          breadcrumbs={['Home', 'FAQs']}
        >
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your question here..."
              className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>
        </PageHeader>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 my-6">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion Component */}
        <div className="max-w-4xl mx-auto my-8">
          {filteredFaqs.length > 0 ? (
            <FAQAccordion items={filteredFaqs} defaultOpenIndex={0} />
          ) : (
            <div className="text-center py-16 p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
              <HelpCircle className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">No matching questions found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching with different keywords or contact our administration helpdesk directly.
              </p>
            </div>
          )}
        </div>

        {/* Still Have Questions CTA */}
        <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-primary-900 via-primary-800 to-secondary-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-extrabold flex items-center justify-center md:justify-start gap-2">
              <MessageSquare className="w-5 h-5 text-accent-400" />
              Still have unanswered questions?
            </h3>
            <p className="text-xs text-white/80 max-w-lg">
              Our student support counselors are available Monday through Saturday to assist you with registration and entry tests.
            </p>
          </div>
          <Link to={ROUTES.CONTACT}>
            <Button className="bg-accent-500 hover:bg-accent-600 text-slate-900 font-bold px-6 py-3 shrink-0">
              Contact Student Support
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
