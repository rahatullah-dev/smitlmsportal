import React, { useState } from 'react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';
import { Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function QuizAttemptModal({ isOpen, onClose, quiz, onQuizCompleted }) {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [scoreResult, setScoreResult] = useState(null);

  if (!quiz || !quiz.questions || quiz.questions.length === 0) return null;

  const currentQ = quiz.questions[currentQIndex];

  const handleSelectOption = (optIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQIndex]: optIndex,
    });
  };

  const handleNext = () => {
    if (currentQIndex < quiz.questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex(currentQIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answer) {
        score += Math.round(quiz.totalMarks / quiz.questions.length);
      }
    });

    setScoreResult({ score, total: quiz.totalMarks });
    setIsSubmitted(true);
    if (onQuizCompleted) {
      onQuizCompleted(quiz.id, score, quiz.totalMarks);
    }
  };

  const resetModal = () => {
    setCurrentQIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setScoreResult(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={resetModal} title={`Quiz: ${quiz.title}`}>
      {isSubmitted ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              Quiz Completed Successfully!
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Your score: <span className="font-extrabold text-smit-600 dark:text-smit-400">{scoreResult?.score}</span> / {scoreResult?.total} Marks
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={resetModal}>
            Close & Return
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Header Progress */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-300">
              Question {currentQIndex + 1} of {quiz.questions.length}
            </span>
            <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
              <Clock className="w-3.5 h-3.5" />
              <span>{quiz.durationMinutes} Minutes</span>
            </div>
          </div>

          {/* Question Text */}
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {currentQIndex + 1}. {currentQ.question}
            </h4>

            {/* Options */}
            <div className="mt-4 space-y-2">
              {currentQ.options.map((optText, optIdx) => {
                const isSelected = selectedAnswers[currentQIndex] === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full p-3 rounded-xl text-xs font-medium text-left transition-all border ${
                      isSelected
                        ? 'bg-smit-500 text-white border-smit-500 shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-bold mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                    {optText}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrev}
              disabled={currentQIndex === 0}
            >
              Previous
            </Button>

            {currentQIndex === quiz.questions.length - 1 ? (
              <Button variant="primary" size="sm" onClick={handleSubmitQuiz}>
                Finish & Submit Quiz
              </Button>
            ) : (
              <Button variant="primary" size="sm" onClick={handleNext}>
                Next Question
              </Button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
