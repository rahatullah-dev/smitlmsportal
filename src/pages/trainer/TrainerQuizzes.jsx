import React, { useState, useEffect } from 'react';
import { Plus, FileText, BarChart3, CheckSquare } from 'lucide-react';
import Button from '../../components/common/ui/Button';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import QuizListTable from '../../components/trainer/QuizListTable';
import QuizFormModal from '../../components/trainer/QuizFormModal';
import QuizResultsModal from '../../components/trainer/QuizResultsModal';
import { trainerService } from '../../services/trainer.service';
import { useAuth } from '../../hooks/useAuth';

const TABS = [
  { id: 'manage', label: 'Manage Quizzes', icon: FileText },
  { id: 'results', label: 'Quiz Results', icon: BarChart3 },
];

export default function TrainerQuizzes() {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('manage');
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [isResultsModalOpen, setIsResultsModalOpen] = useState(false);
  const [selectedQuizForResults, setSelectedQuizForResults] = useState(null);

  useEffect(() => {
    loadQuizzes();
  }, [userProfile?.uid]);

  const loadQuizzes = async () => {
    setLoading(true);
    const res = await trainerService.getQuizzes(userProfile?.uid);
    setQuizzes(res.data || []);
    setLoading(false);
  };

  const handleCreateQuiz = () => {
    setSelectedQuiz(null);
    setIsFormModalOpen(true);
  };

  const handleEditQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setIsFormModalOpen(true);
  };

  const handleDeleteQuiz = async (quizId) => {
    if (!confirm('Are you sure you want to delete this quiz? This action cannot be undone.')) {
      return;
    }
    await trainerService.deleteQuiz(quizId);
    setQuizzes((prev) => prev.filter((q) => q.id !== quizId));
  };

  const handlePublishQuiz = async (quizId) => {
    await trainerService.publishQuiz(quizId);
    setQuizzes((prev) =>
      prev.map((q) => (q.id === quizId ? { ...q, status: 'Published' } : q))
    );
  };

  const handleQuizSaved = async (quizData) => {
    if (selectedQuiz) {
      // Update existing quiz
      await trainerService.updateQuiz(selectedQuiz.id, quizData, userProfile?.uid);
      setQuizzes((prev) =>
        prev.map((q) => (q.id === selectedQuiz.id ? { ...selectedQuiz, ...quizData } : q))
      );
    } else {
      // Create new quiz
      const res = await trainerService.createQuiz(quizData, userProfile?.uid);
      if (res.data) {
        setQuizzes((prev) => [{ id: `quiz_${Date.now()}`, ...quizData }, ...prev]);
      }
    }
    setIsFormModalOpen(false);
    setSelectedQuiz(null);
  };

  const handleViewResults = (quiz) => {
    setSelectedQuizForResults(quiz);
    setIsResultsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Quiz & Assessment Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Create multiple-choice quizzes, assign marks, set timers, publish assessments, and view student performance statistics.
          </p>
        </div>

        {activeTab === 'manage' && (
          <Button variant="primary" size="md" icon={Plus} onClick={handleCreateQuiz}>
            Create New Quiz
          </Button>
        )}
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-white dark:bg-slate-900 text-smit-600 dark:text-smit-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* MANAGE QUIZZES TAB */}
      {activeTab === 'manage' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          {loading ? (
            <SkeletonLoader count={3} />
          ) : quizzes.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title="No quizzes created yet"
              description="Create your first quiz assessment to evaluate student knowledge."
              action={
                <Button variant="primary" size="sm" icon={Plus} onClick={handleCreateQuiz}>
                  Create First Quiz
                </Button>
              }
            />
          ) : (
            <QuizListTable
              quizzes={quizzes}
              onEdit={handleEditQuiz}
              onDelete={handleDeleteQuiz}
              onPublish={handlePublishQuiz}
              onViewResults={handleViewResults}
            />
          )}
        </div>
      )}

      {/* QUIZ RESULTS TAB */}
      {activeTab === 'results' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          {loading ? (
            <SkeletonLoader count={3} />
          ) : (
            <div className="space-y-4">
              {quizzes
                .filter((q) => q.status === 'Published')
                .map((quiz) => (
                  <div
                    key={quiz.id}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-smit-500 dark:hover:border-smit-500 transition-all cursor-pointer"
                    onClick={() => handleViewResults(quiz)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-smit-600 dark:text-smit-400 uppercase tracking-wider">
                          {quiz.batchCode} • {quiz.courseName}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                          {quiz.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {quiz.totalQuestions} Questions • {quiz.totalMarks} Marks • {quiz.durationMinutes} Minutes
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        View Results
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {/* Quiz Form Modal */}
      {isFormModalOpen && (
        <QuizFormModal
          isOpen={isFormModalOpen}
          onClose={() => {
            setIsFormModalOpen(false);
            setSelectedQuiz(null);
          }}
          quiz={selectedQuiz}
          onSave={handleQuizSaved}
        />
      )}

      {/* Quiz Results Modal */}
      {isResultsModalOpen && selectedQuizForResults && (
        <QuizResultsModal
          isOpen={isResultsModalOpen}
          onClose={() => {
            setIsResultsModalOpen(false);
            setSelectedQuizForResults(null);
          }}
          quiz={selectedQuizForResults}
        />
      )}
    </div>
  );
}
