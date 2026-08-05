import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, User, Mail, Phone, MapPin, Calendar, FileText, Upload, Check } from 'lucide-react';
import { useAdmissionForm } from '../../hooks/useAdmissionForm';
import Button from '../../components/common/ui/Button';
import { ROUTES } from '../../constants/routes';

export default function ApplyAdmission() {
  const navigate = useNavigate();
  const { formData, errors, loading, uploading, handleChange, handleFileUpload, submitApplication } = useAdmissionForm();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitApplication();
    if (result.success) {
      navigate(`${ROUTES.ADMISSION_SUCCESS}?id=${result.data.applicationId}`);
    }
  };

  const FormInput = ({ label, name, type = 'text', required, icon: Icon, ...props }) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />}
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5 rounded-lg border ${
            errors[name] ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'
          } bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500 transition-colors`}
          {...props}
        />
      </div>
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  const FileUpload = ({ label, name, required, accept }) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="flex items-center gap-3">
        <input
          type="file"
          id={name}
          accept={accept}
          onChange={(e) => handleFileUpload(e, name)}
          className="hidden"
        />
        <label
          htmlFor={name}
          className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-2"
        >
          <Upload className="w-4 h-4" />
          <span className="text-sm">{uploading[name] ? 'Uploading...' : 'Choose File'}</span>
        </label>
        {formData[name] && (
          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <Check className="w-4 h-4" />
            <span className="text-xs">Uploaded</span>
          </div>
        )}
      </div>
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-smit-500 text-white mb-4">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-2">Admission Application</h1>
          <p className="text-slate-600 dark:text-slate-400">Join SMIT - Start Your IT Career Journey</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-smit-500" />
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput label="Full Name" name="fullName" required icon={User} placeholder="Enter your full name" />
                <FormInput label="Father Name" name="fatherName" required icon={User} placeholder="Enter father's name" />
                <FormInput label="CNIC / B-Form" name="cnic" required placeholder="12345-1234567-1" />
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg border ${errors.gender ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'} bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500`}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                </div>
                <FormInput label="Date of Birth" name="dateOfBirth" type="date" required icon={Calendar} />
                <FormInput label="Email" name="email" type="email" required icon={Mail} placeholder="your@email.com" />
                <FormInput label="Phone" name="phone" required icon={Phone} placeholder="+92-300-1234567" />
                <FormInput label="Guardian Phone" name="guardianPhone" icon={Phone} placeholder="+92-300-1234567" />
                <FormInput label="City" name="city" required icon={MapPin} placeholder="Karachi" />
                <div className="md:col-span-2">
                  <FormInput label="Address" name="address" required icon={MapPin} placeholder="Complete address" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-smit-500" />
                Education
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Education <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg border ${errors.education ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'} bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500`}
                  >
                    <option value="">Select Education</option>
                    <option value="matric">Matric</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="bachelors">Bachelors</option>
                    <option value="masters">Masters</option>
                  </select>
                  {errors.education && <p className="text-red-500 text-xs mt-1">{errors.education}</p>}
                </div>
                <FormInput label="Previous Institute" name="previousInstitute" placeholder="Institute name" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-smit-500" />
                Course Selection
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Select Course <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="selectedCourse"
                    value={formData.selectedCourse}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg border ${errors.selectedCourse ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'} bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500`}
                  >
                    <option value="">Choose a course</option>
                    <option value="Web & Mobile App Development">Web & Mobile App Development</option>
                    <option value="Graphic Designing">Graphic Designing</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Amazon FBA">Amazon FBA</option>
                  </select>
                  {errors.selectedCourse && <p className="text-red-500 text-xs mt-1">{errors.selectedCourse}</p>}
                </div>
                <FormInput label="Preferred Batch" name="preferredBatch" placeholder="e.g., Morning, Evening" />
                <FormInput label="Emergency Contact" name="emergencyContact" icon={Phone} placeholder="+92-300-1234567" />
                <FormInput label="Medical Notes (Optional)" name="medicalNotes" placeholder="Any medical conditions" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5 text-smit-500" />
                Documents Upload
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FileUpload label="Photo" name="photoURL" required accept="image/*" />
                <FileUpload label="CNIC (Front & Back)" name="cnicURL" accept="image/*,application/pdf" />
                <FileUpload label="B-Form" name="bFormURL" accept="image/*,application/pdf" />
                <FileUpload label="Result Card / Certificate" name="resultCardURL" accept="image/*,application/pdf" />
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <input
                type="checkbox"
                name="termsAccepted"
                checked={formData.termsAccepted}
                onChange={handleChange}
                className="mt-1 w-4 h-4 text-smit-500 border-slate-300 rounded focus:ring-smit-500"
              />
              <label className="text-sm text-slate-600 dark:text-slate-300">
                I hereby declare that the information provided is true and correct. I accept the{' '}
                <a href="#" className="text-smit-500 hover:underline">terms and conditions</a> of SMIT.
              </label>
            </div>
            {errors.termsAccepted && <p className="text-red-500 text-xs -mt-4">{errors.termsAccepted}</p>}

            <div className="flex gap-4">
              <Button type="submit" variant="primary" size="lg" isLoading={loading} className="flex-1">
                Submit Application
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={() => navigate(ROUTES.HOME)}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
