import React, { useState, useRef } from 'react';
import { X, Upload, Loader2 } from 'lucide-react';
import Modal from '../../../common/ui/Modal';
import Button from '../../../common/ui/Button';
import FormInput from '../../../common/forms/FormInput';
import FormSelect from '../../../common/forms/FormSelect';
import FormTextArea from '../../../common/forms/FormTextArea';
import { userManagementService } from '../../../../services/admin/userManagement.service';
import { cloudinaryService } from '../../../../services/cloudinary.service';
import { useAuth } from '../../../../hooks/useAuth';

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'suspended', label: 'Suspended' },
];

const EMPLOYMENT_OPTIONS = [
  { value: 'full-time', label: 'Full-Time' },
  { value: 'part-time', label: 'Part-Time' },
  { value: 'contract', label: 'Contract' },
];

const DEPARTMENT_OPTIONS = [
  { value: 'Web Development', label: 'Web Development' },
  { value: 'Mobile Development', label: 'Mobile Development' },
  { value: 'Data Science', label: 'Data Science' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'Digital Marketing', label: 'Digital Marketing' },
  { value: 'Other', label: 'Other' },
];

export default function TrainerFormModal({ isOpen, onClose, mode = 'create', trainer = null }) {
  const { userProfile } = useAuth();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: trainer?.fullName || '',
    email: trainer?.email || '',
    phone: trainer?.phone || '',
    cnic: trainer?.cnic || '',
    address: trainer?.address || '',
    department: trainer?.department || '',
    specialization: trainer?.specialization || '',
    experience: trainer?.experience || '',
    qualification: trainer?.qualification || '',
    employmentStatus: trainer?.employmentStatus || 'full-time',
    status: trainer?.status || 'active',
    photoURL: trainer?.photoURL || '',
    bio: trainer?.bio || '',
    joiningDate: trainer?.joiningDate
      ? new Date(trainer.joiningDate).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0],
    tempPassword: '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(trainer?.photoURL || '');
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, image: 'Please select a valid image file' }));
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: 'Image size must be less than 5MB' }));
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, image: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (mode === 'create' && !formData.tempPassword) {
      newErrors.tempPassword = 'Temporary password is required';
    } else if (mode === 'create' && formData.tempPassword.length < 6) {
      newErrors.tempPassword = 'Password must be at least 6 characters';
    }

    if (formData.phone && !/^[+]?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format';
    }

    if (formData.cnic && !/^\d{5}-\d{7}-\d{1}$/.test(formData.cnic)) {
      newErrors.cnic = 'CNIC format should be XXXXX-XXXXXXX-X';
    }

    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      let photoURL = formData.photoURL;

      // Upload image if selected
      if (imageFile) {
        setUploadingImage(true);
        const uploadResult = await cloudinaryService.uploadImage(imageFile, {
          folder: 'smit-lms/trainers',
        });

        if (uploadResult.error) {
          setErrors((prev) => ({ ...prev, image: uploadResult.error }));
          setUploadingImage(false);
          setLoading(false);
          return;
        }

        photoURL = uploadResult.url;
        setUploadingImage(false);
      }

      const trainerData = {
        ...formData,
        photoURL,
        joiningDate: new Date(formData.joiningDate).toISOString(),
      };

      let result;
      if (mode === 'create') {
        result = await userManagementService.createTrainer(trainerData, userProfile?.uid);
      } else {
        result = await userManagementService.updateTrainer(
          trainer.uid,
          trainerData,
          userProfile?.uid
        );
      }

      if (result.success) {
        onClose(true); // true = should refresh
      } else {
        setErrors((prev) => ({ ...prev, submit: result.error }));
      }
    } catch (error) {
      setErrors((prev) => ({ ...prev, submit: error.message || 'Operation failed' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => onClose(false)}
      title={mode === 'create' ? 'Add New Trainer' : 'Edit Trainer'}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Image Upload */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-bold text-white">
                  {formData.fullName.charAt(0).toUpperCase() || 'T'}
                </span>
              )}
            </div>
            {uploadingImage && (
              <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                <Loader2 className="w-6 h-6 text-white animate-spin" />
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            icon={Upload}
            onClick={() => fileInputRef.current?.click()}
            isDisabled={uploadingImage}
          >
            Upload Photo
          </Button>
          {errors.image && (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.image}</p>
          )}
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Muhammad Ali Khan"
            required
            error={errors.fullName}
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="trainer@example.com"
            required
            disabled={mode === 'edit'} // Email cannot be changed after creation
            error={errors.email}
          />

          <FormInput
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+92 300 1234567"
            error={errors.phone}
          />

          <FormInput
            label="CNIC"
            name="cnic"
            value={formData.cnic}
            onChange={handleChange}
            placeholder="42101-1234567-1"
            error={errors.cnic}
          />

          <FormSelect
            label="Department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            options={DEPARTMENT_OPTIONS}
            required
            error={errors.department}
          />

          <FormInput
            label="Specialization"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            placeholder="React, Node.js, MongoDB"
          />

          <FormInput
            label="Experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="5 years"
          />

          <FormInput
            label="Qualification"
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            placeholder="BS Computer Science"
          />

          <FormSelect
            label="Employment Status"
            name="employmentStatus"
            value={formData.employmentStatus}
            onChange={handleChange}
            options={EMPLOYMENT_OPTIONS}
            required
          />

          <FormSelect
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={STATUS_OPTIONS}
            required
          />

          <FormInput
            label="Joining Date"
            name="joiningDate"
            type="date"
            value={formData.joiningDate}
            onChange={handleChange}
            required
          />

          {mode === 'create' && (
            <FormInput
              label="Temporary Password"
              name="tempPassword"
              type="password"
              value={formData.tempPassword}
              onChange={handleChange}
              placeholder="Min. 6 characters"
              required
              error={errors.tempPassword}
              helpText="Trainer will use this to login first time"
            />
          )}
        </div>

        <FormInput
          label="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Block 4, Gulshan-e-Iqbal, Karachi"
        />

        <FormTextArea
          label="Bio"
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Brief bio about the trainer..."
          rows={3}
        />

        {/* Error Message */}
        {errors.submit && (
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800">
            <p className="text-sm text-rose-600 dark:text-rose-400">{errors.submit}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
          <Button
            type="button"
            variant="outline"
            onClick={() => onClose(false)}
            isDisabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={loading}
            isDisabled={uploadingImage}
          >
            {mode === 'create' ? 'Create Trainer' : 'Update Trainer'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
