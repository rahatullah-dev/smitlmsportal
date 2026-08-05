import React, { useState, useEffect } from 'react';
import { CheckSquare, Clock } from 'lucide-react';
import QuizCard from '../../components/student/common/QuizCard';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import QuizAttemptModal from '../../components/student/QuizAttemptModal';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';

export default function StudentQuizzes() {
  const { userProfile } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  useEffect(() => {
    async function loadQuizzes() {
      setLoading(true);
      const res = await studentService.getQuizzes(userProfile?.uid);
      setQuizzes(res.data || []);
      setLoading(false);
    }
    loadQuizzes();
  }, [userProfile?.uid]);

  const handleQuizCompleted = async (quizId, score, total) => {
    await studentService.submitQuizResult(quizId, score, total);
    setQuizzes((prev) =>
      prev.map((q) => (q.id === quizId ? { ...q, status: 'Completed', obtainedScore: score } : q))
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Course Quizzes & Assessments
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Test your knowledge with timed quizzes, multiple choice questions, and instant automated grading.
        </p>
      </div>

      {loading ? (
        <SkeletonLoader count={2} />
      ) : quizzes.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No quizzes scheduled"
          description="Check back later for newly announced module assessments."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz.id}
              quiz={quiz}
              onAttempt={(q) => setSelectedQuiz(q)}
            />
          ))}
        </div>
      )}

      {selectedQuiz && (
        <QuizAttemptModal
          isOpen={!!selectedQuiz}
          onClose={() => setSelectedQuiz(null)}
          quiz={selectedQuiz}
          onQuizCompleted={handleQuizCompleted}
        />
      )}
    </div>
  );
}
