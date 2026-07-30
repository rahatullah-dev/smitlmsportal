import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Compass, Search, BookOpen, GraduationCap, Phone } from 'lucide-react';
import Container from '../components/common/ui/Container';
import Button from '../components/common/ui/Button';
import { ROUTES } from '../constants/routes';

export default function NotFound() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`${ROUTES.COURSES}?search=${encodeURIComponent(search)}`);
    }
  };

  return (
    <Container size="narrow" className="min-h-[85vh] flex flex-col items-center justify-center text-center py-16">
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-3xl bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-secondary-400 flex items-center justify-center shadow-lg border border-primary-200 dark:border-primary-800">
          <Compass className="w-12 h-12 animate-spin-slow" />
        </div>
        <span className="absolute -top-2 -right-2 px-3 py-1 rounded-full bg-accent-500 text-slate-900 font-black text-xs shadow-xs">
          404 Error
        </span>
      </div>

      <span className="px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-xs tracking-wider uppercase mb-3 border border-slate-200 dark:border-slate-700">
        Page Not Found
      </span>

      <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
        Lost in the SMIT Academy Portal?
      </h1>

      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mt-3 mb-8 leading-relaxed">
        The web page or route you are attempting to access does not exist or has been relocated within the SMIT portal.
      </p>

      {/* Quick Search Helper */}
      <form onSubmit={handleSearchSubmit} className="w-full max-w-md relative mb-8">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search programs (e.g. Web Dev, AI, Cyber Security)..."
          className="w-full pl-9 pr-24 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:ring-2 focus:ring-primary-500 outline-none"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-primary-600 text-white font-bold text-xs rounded-lg hover:bg-primary-700 transition-colors"
        >
          Search
        </button>
      </form>

      {/* Quick Navigation Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link to={ROUTES.HOME}>
          <Button icon={Home} className="bg-primary-600 hover:bg-primary-700 text-white font-bold">
            Return to Homepage
          </Button>
        </Link>
        <Link to={ROUTES.COURSES}>
          <Button variant="outline" icon={BookOpen}>
            Browse Courses
          </Button>
        </Link>
        <Link to={ROUTES.CONTACT}>
          <Button variant="ghost" icon={Phone}>
            Contact Support
          </Button>
        </Link>
      </div>
    </Container>
  );
}
