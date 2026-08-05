import { useState } from 'react';
import toast from 'react-hot-toast';
import { admissionService } from '../services/admin/admission.service';
import { cloudinaryService } from '../services/cloudinary.service';

export const useAdmissionForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    cnic: '',
    gender: '',
    dateOfBirth: '',
    email: '',
    phone: '',
    guardianPhone: '',
    address: '',
    city: '',
    education: '',
    previousInstitute: '',
    selectedCourse: '',
    preferredBatch: '',
    emergencyContact: '',
    medicalNotes: '',
    photoURL: null,
    cnicURL: null,
    bFormURL: null,
    resultCardURL: null,
    certificatesURL: [],
    termsAccepted: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleFileUpload = async (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading((prev) => ({ ...prev, [field]: true }));

    try {
      let result;
      const folder = `smit-lms/admissions/${field}`;

      if (file.type.startsWith('image/')) {
        result = await cloudinaryService.uploadImage(file, { folder });
      } else if (file.type === 'application/pdf') {
        result = await cloudinaryService.uploadPDF(file, { folder });
      }

      if (result?.error) {
        toast.error(result.error);
      } else if (result?.url) {
        setFormData((prev) => ({
          ...prev,
          [field]: result.url,
        }));
        toast.success('File uploaded successfully');
      }
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setUploading((prev) => ({ ...prev, [field]: false }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Required';
    if (!formData.fatherName.trim()) newErrors.fatherName = 'Required';
    if (!formData.cnic.trim()) newErrors.cnic = 'Required';
    if (!formData.gender) newErrors.gender = 'Required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Required';
    if (!formData.email.trim()) newErrors.email = 'Required';
    if (!formData.phone.trim()) newErrors.phone = 'Required';
    if (!formData.address.trim()) newErrors.address = 'Required';
    if (!formData.city.trim()) newErrors.city = 'Required';
    if (!formData.education) newErrors.education = 'Required';
    if (!formData.selectedCourse) newErrors.selectedCourse = 'Required';
    if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept terms';
    if (!formData.photoURL) newErrors.photoURL = 'Photo is required';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitApplication = async () => {
    if (!validateForm()) {
      toast.error('Please fill all required fields');
      return { success: false };
    }

    setLoading(true);
    try {
      const result = await admissionService.submitApplication(formData);
      if (result.success) {
        toast.success('Application submitted successfully!');
      } else {
        toast.error(result.error || 'Failed to submit');
      }
      return result;
    } catch (error) {
      toast.error('An error occurred');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    errors,
    loading,
    uploading,
    handleChange,
    handleFileUpload,
    submitApplication,
  };
};
