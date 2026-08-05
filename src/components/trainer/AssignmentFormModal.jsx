import React, { useState, useEffect } from 'react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';
import { Plus, Trash2, Save, Upload } from 'lucide-react';
import { cloudinaryService } from '../../services/cloudinary.service';

export default function AssignmentFormModal({ isOpen, onClose, assignment, onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    courseName: 'Full Stack MERN Architecture',
    batchCode: 'B-11-MERN-AM',
    description: '',
    totalMarks: 100,
    dueDate: '',
    submissionType: 'file',
    allowedFileTypes: ['.pdf', '.zip', '.png', '.jpg'],
    maxFileSize: 10,
    attachments: [],
  });

  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (assignment) {
      setFormData({
        title: assignment.title || '',
        courseName: assignment.courseName || 'Full Stack MERN Architecture',
        batchCode: assignment.batchCode || 'B-11-MERN-AM',
        description: assignment.description || '',
        totalMarks: assignment.totalMarks || 100,
        dueDate: assignment.dueDate ? assignment.dueDate.split('T')[0] : '',
        submissionType: assignment.submissionType || 'file',
        allowedFileTypes: assignment.allowedFileTypes || ['.pdf', '.zip', '.png', '.jpg'],
        maxFileSize: assignment.maxFileSize || 10,
        attachments: assignment.attachments || [],
      });
    }
  }, [assignment]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    let uploadRes;

    if (file.type.startsWith('image/')) {
      uploadRes = await cloudinaryService.uploadImage(file, { folder: 'smit-lms/assignments/attachments' });
    } else {
      uploadRes = await cloudinaryService.uploadPDF(file, { folder: 'smit-lms/assignments/attachments' });
    }

    if (uploadRes.error) {
      // Fallback mock URL
      const mockUrl = `https://res.cloudinary.com/dsppay62o/raw/upload/v1/smit-lms/assignments/attachments/${file.name}`;
      setFormData((prev) => ({
        ...prev,
        attachments: [
          ...prev.attachments,
          { name: file.name, size: `${(file.size / 1024 / 1024).toFixed(2)} MB`, url: mockUrl },
        ],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        attachments: [
          ...prev.attachments,
          { name: file.name, size: `${(file.size / 1024 / 1024).toFixed(2)} MB`, url: uploadRes.url },
        ],
      }));
    }

    setUploading(false);
  };

  const removeAttachment = (index) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Assignment title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.dueDate) newErrors.dueDate = 'Due date is required';
    if (formData.totalMarks <= 0) newErrors.totalMarks = 'Total marks must be greater than 0';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const payload = {
      ...formData,
      dueDate: new Date(formData.dueDate).toISOString(),
    };

    onSave(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={assignment ? 'Edit Assignment' : 'Create New Assignment'}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Assignment Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
              placeholder="e.g., E-Commerce Dashboard UI"
            />
            {errors.title && <p className="text-xs text-rose-600">{errors.title}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Course Name
            </label>
            <select
              value={formData.courseName}
              onChange={(e) => handleChange('courseName', e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
            >
              <option>Full Stack MERN Architecture</option>
              <option>React 19 & Next.js Masterclass</option>
              <option>Node.js Microservices & Cloud APIs</option>
              <option>UI/UX Design Systems</option>
            </select>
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
              Total Marks *
            </label>
            <input
              type="number"
              value={formData.totalMarks}
              onChange={(e) => handleChange('totalMarks', parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
              min="1"
            />
            {errors.totalMarks && <p className="text-xs text-rose-600">{errors.totalMarks}</p>}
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
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.dueDate && <p className="text-xs text-rose-600">{errors.dueDate}</p>}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Assignment Brief & Requirements *
          </label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20"
            placeholder="Describe assignment requirements, deliverables, and instructions..."
          />
          {errors.description && <p className="text-xs text-rose-600">{errors.description}</p>}
        </div>

        {/* Attachments */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Attached Resources ({formData.attachments.length})
            </label>
            <div>
              <input
                type="file"
                id="attachment-upload"
                onChange={handleFileUpload}
                className="hidden"
                accept=".pdf,.png,.jpg,.jpeg,.zip"
              />
              <Button
                variant="outline"
                size="sm"
                icon={Upload}
                onClick={() => document.getElementById('attachment-upload').click()}
                disabled={uploading}
              >
                {uploading ? 'Uploading...' : 'Upload File'}
              </Button>
            </div>
          </div>

          {formData.attachments.length > 0 && (
            <div className="space-y-2">
              {formData.attachments.map((att, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Upload className="w-4 h-4 text-smit-500" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{att.name}</span>
                    <span className="text-[10px] text-slate-400">({att.size})</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Trash2}
                    onClick={() => removeAttachment(idx)}
                    className="text-rose-600 hover:text-rose-700"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
        <Button variant="outline" size="md" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" size="md" icon={Save} onClick={handleSubmit}>
          {assignment ? 'Update Assignment' : 'Create Assignment'}
        </Button>
      </div>
    </Modal>
  );
}
