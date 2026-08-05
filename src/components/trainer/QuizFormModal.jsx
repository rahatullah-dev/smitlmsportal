import React, { useState, useEffect } from 'react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';
import { Plus, Trash2, Save } from 'lucide-react';

export default function QuizFormModal({ isOpen, onClose, quiz, onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    courseName: 'Full Stack MERN Architecture',
    batchCode: 'B-11-MERN-AM',
    durationMinutes: 20,
    totalMarks: 50,
    passingMarks: 30,
    dueDate: '',
    questions: [
      { id: 1, question: '', options: ['', '', '', ''], answer: 0, marks: 0 },
    ],
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (quiz) {
      setFormData({
        title: quiz.title || '',
        courseName: quiz.courseName || 'Full Stack MERN Architecture',
        batchCode: quiz.batchCode || 'B-11-MERN-AM',
        durationMinutes: quiz.durationMinutes || 20,
        totalMarks: quiz.totalMarks || 50,
        passingMarks: quiz.passingMarks || 30,
        dueDate: quiz.dueDate ? quiz.dueDate.split('T')[0] : '',
        questions: quiz.questions || [
          { id: 1, question: '', options: ['', '', '', ''], answer: 0, marks: 0 },
        ],
      });
    }
  }, [quiz]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...formData.questions];
    updated[index][field] = value;
    setFormData((prev) => ({ ...prev, questions: updated }));
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...formData.questions];
    updated[qIndex].options[optIndex] = value;
    setFormData((prev) => ({ ...prev, questions: updated }));
  };

  const addQuestion = () => {
    setFormData((prev) => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          id: prev.questions.length + 1,
          question: '',
          options: ['', '', '', ''],
          answer: 0,
          marks: 0,
        },
      ],
    }));
  };

  const removeQuestion = (index) => {
    if (formData.questions.length === 1) {
      alert('Quiz must have at least one question.');
      return;
    }
    const updated = formData.questions.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, questions: updated }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Quiz title is required';
    if (!formData.dueDate) newErrors.dueDate = 'Due date is required';
    if (formData.questions.length === 0) newErrors.questions = 'At least one question is required';

    formData.questions.forEach((q, idx) => {
      if (!q.question.trim()) newErrors[`q${idx}`] = 'Question text is required';
      if (q.options.some((opt) => !opt.trim())) newErrors[`q${idx}_opts`] = 'All options must be filled';
      if (q.marks <= 0) newErrors[`q${idx}_marks`] = 'Marks must be greater than 0';
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const payload = {
      ...formData,
      totalQuestions: formData.questions.length,
      dueDate: new Date(formData.dueDate).toISOString(),
    };

    onSave(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={quiz ? 'Edit Quiz' : 'Create New Quiz'}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Quiz Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
              placeholder="e.g., React Hooks Quiz"
            />
            {errors.title && <p className="text-xs text-rose-600">{errors.title}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Batch Code *
            </label>
            <select
              value={formData.batchCode}
              onChange={(e) => handleChange('batchCode', e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
            >
              <option value="B-11-MERN-AM">B-11-MERN-AM</option>
              <option value="B-09-NEXT-PM">B-09-NEXT-PM</option>
              <option value="B-04-NODE-EVE">B-04-NODE-EVE</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Duration (Minutes) *
            </label>
            <input
              type="number"
              value={formData.durationMinutes}
              onChange={(e) => handleChange('durationMinutes', parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
              min="1"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Total Marks *
            </label>
            <input
              type="number"
              value={formData.totalMarks}
              onChange={(e) => handleChange('totalMarks', parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
              min="1"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Passing Marks *
            </label>
            <input
              type="number"
              value={formData.passingMarks}
              onChange={(e) => handleChange('passingMarks', parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
              min="1"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Due Date *
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
            />
            {errors.dueDate && <p className="text-xs text-rose-600">{errors.dueDate}</p>}
          </div>
        </div>

        {/* Questions Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Quiz Questions ({formData.questions.length})
            </h4>
            <Button variant="outline" size="sm" icon={Plus} onClick={addQuestion}>
              Add Question
            </Button>
          </div>

          {formData.questions.map((q, qIdx) => (
            <div
              key={qIdx}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Question {qIdx + 1} *
                  </label>
                  <input
                    type="text"
                    value={q.question}
                    onChange={(e) => handleQuestionChange(qIdx, 'question', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
                    placeholder="Enter question text"
                  />
                  {errors[`q${qIdx}`] && <p className="text-xs text-rose-600">{errors[`q${qIdx}`]}</p>}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  onClick={() => removeQuestion(qIdx)}
                  className="text-rose-600 hover:text-rose-700"
                  title="Remove Question"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => (
                  <div key={optIdx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`answer_${qIdx}`}
                      checked={q.answer === optIdx}
                      onChange={() => handleQuestionChange(qIdx, 'answer', optIdx)}
                      className="w-4 h-4 text-smit-500 focus:ring-smit-500"
                    />
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => handleOptionChange(qIdx, optIdx, e.target.value)}
                      className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
                      placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                    />
                  </div>
                ))}
              </div>
              {errors[`q${qIdx}_opts`] && <p className="text-xs text-rose-600">{errors[`q${qIdx}_opts`]}</p>}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Marks for this question *
                </label>
                <input
                  type="number"
                  value={q.marks}
                  onChange={(e) => handleQuestionChange(qIdx, 'marks', parseInt(e.target.value) || 0)}
                  className="w-32 px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
                  min="1"
                />
                {errors[`q${qIdx}_marks`] && <p className="text-xs text-rose-600">{errors[`q${qIdx}_marks`]}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
        <Button variant="outline" size="md" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" size="md" icon={Save} onClick={handleSubmit}>
          {quiz ? 'Update Quiz' : 'Create Quiz'}
        </Button>
      </div>
    </Modal>
  );
}
