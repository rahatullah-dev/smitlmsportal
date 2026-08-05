import React, { useState, useEffect } from 'react';
import { Award, Download, FileText, CheckCircle, TrophyIcon } from 'lucide-react';
import ResultCard from '../../components/student/common/ResultCard';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import Button from '../../components/common/ui/Button';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';

export default function StudentResults() {
  const { userProfile } = useAuth();
  const [results, setResults] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [activeTab, setActiveTab] = useState('courses');

  useEffect(() => {
    async function loadResults() {
      setLoading(true);
      const res = await studentService.getResults(userProfile?.uid);
      const quizRes = await studentService.getQuizzes(userProfile?.uid);
      setResults(res.data || []);
      setQuizResults(
        (quizRes.data || []).filter((q) => q.status === 'Completed' && q.obtainedScore !== null)
      );
      setLoading(false);
    }
    loadResults();
  }, [userProfile?.uid]);

  const filteredResults = results.filter(
    (r) => selectedSemester === 'all' || r.semester.toLowerCase() === selectedSemester.toLowerCase()
  );

  const totalObtained = filteredResults.reduce((acc, curr) => acc + curr.marks, 0);
  const totalMax = filteredResults.reduce((acc, curr) => acc + curr.maxMarks, 0);
  const overallPercentage = totalMax > 0 ? ((totalObtained / totalMax) * 100).toFixed(1) : '0.0';

  if (loading) {
    return <SkeletonLoader count={4} />;
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Academic Transcripts & Results
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Review term grades, quiz scores, percentage achievements, and semester breakdowns.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={() => alert('Downloading official transcript PDF...')}>
          <Download className="w-4 h-4 mr-1.5" />
          Download Transcript (PDF)
        </Button>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('courses')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeTab === 'courses'
              ? 'bg-white dark:bg-slate-900 text-smit-600 dark:text-smit-400 shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          Course Results
        </button>
        <button
          onClick={() => setActiveTab('quizzes')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeTab === 'quizzes'
              ? 'bg-white dark:bg-slate-900 text-smit-600 dark:text-smit-400 shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          <TrophyIcon className="w-4 h-4" />
          Quiz Results
        </button>
      </div>

      {/* COURSE RESULTS TAB */}
      {activeTab === 'courses' && (
        <>
          {/* Summary Scorecard */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-wrap items-center justify-around gap-6 text-center">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Cumulative GPA / %</p>
              <p className="text-3xl font-extrabold text-smit-600 dark:text-smit-400 mt-1">{overallPercentage}%</p>
            </div>
            <div className="w-px h-10 bg-slate-200 dark:bg-slate-800 hidden sm:block" />
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Marks Obtained</p>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{totalObtained} / {totalMax}</p>
            </div>
            <div className="w-px h-10 bg-slate-200 dark:bg-slate-800 hidden sm:block" />
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Passed Subjects</p>
              <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{filteredResults.length}</p>
            </div>
          </div>

          {/* Results List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                Subject-wise Marks Breakdown
              </h3>

              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value="all">All Semesters</option>
                <option value="semester 1">Semester 1</option>
                <option value="semester 2">Semester 2</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredResults.map((result) => (
                <ResultCard key={result.id} result={result} />
              ))}
            </div>
          </div>
        </>
      )}

      {/* QUIZ RESULTS TAB */}
      {activeTab === 'quizzes' && (
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            Completed Quiz Assessments
          </h3>

          {quizResults.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center">
              <CheckCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-500">No completed quizzes yet</p>
              <p className="text-xs text-slate-400 mt-1">Quiz scores will appear here after completion.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quizResults.map((quiz) => {
                const percentage = ((quiz.obtainedScore / quiz.totalMarks) * 100).toFixed(1);
                const isPassed = percentage >= 60;

                return (
                  <div
                    key={quiz.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <span className="text-[11px] font-bold text-smit-600 dark:text-smit-400 uppercase tracking-wider">
                          {quiz.courseName}
                        </span>
                        <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                          {quiz.title}
                        </h4>
                      </div>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                          isPassed
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        {isPassed ? 'Passed' : 'Failed'}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                      <div className="text-center">
                        <p className="text-[10px] uppercase font-bold text-slate-400">Score</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                          {quiz.obtainedScore}/{quiz.totalMarks}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] uppercase font-bold text-slate-400">Percentage</p>
                        <p className={`text-sm font-bold mt-0.5 ${
                          isPassed
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}>
                          {percentage}%
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] uppercase font-bold text-slate-400">Questions</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                          {quiz.totalQuestions}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
