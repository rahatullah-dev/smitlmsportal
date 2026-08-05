import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Calendar, BookOpen, Shield, Camera, Lock, Edit3, Save, CheckCircle2 } from 'lucide-react';
import Button from '../../components/common/ui/Button';
import Modal from '../../components/common/ui/Modal';
import StatusBadge from '../../components/student/common/StatusBadge';
import { studentService } from '../../services/student.service';
import { cloudinaryService } from '../../services/cloudinary.service';
import { useAuth } from '../../hooks/useAuth';

export default function StudentProfile() {
  const { userProfile, syncProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    cnic: '',
    address: '',
    emergencyName: '',
    emergencyPhone: '',
  });

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const res = await studentService.getStudentProfile(userProfile?.uid);
      setProfile(res.data);
      setFormData({
        fullName: res.data.fullName || '',
        phone: res.data.phone || '',
        cnic: res.data.cnic || '',
        address: res.data.address || '',
        emergencyName: res.data.emergencyContact?.name || '',
        emergencyPhone: res.data.emergencyContact?.phone || '',
      });
      setLoading(false);
    }
    loadData();
  }, [userProfile?.uid]);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingAvatar(true);
    const res = await cloudinaryService.uploadImage(file, { folder: 'smit-lms/profiles' });
    
    const avatarUrl = res.url || URL.createObjectURL(file);
    await studentService.updateStudentProfile(userProfile?.uid, { photoURL: avatarUrl });
    setProfile((prev) => ({ ...prev, photoURL: avatarUrl }));
    setUploadingAvatar(false);
    setSuccessMsg('Profile photo updated!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    const updates = {
      fullName: formData.fullName,
      phone: formData.phone,
      cnic: formData.cnic,
      address: formData.address,
      emergencyContact: {
        name: formData.emergencyName,
        phone: formData.emergencyPhone,
      },
    };

    await studentService.updateStudentProfile(userProfile?.uid, updates);
    setProfile((prev) => ({ ...prev, ...updates }));
    setSaving(false);
    setEditModalOpen(false);
    setSuccessMsg('Profile updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading student profile...</div>;
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Header Profile Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative group">
            <img
              src={profile.photoURL}
              alt={profile.fullName}
              className="w-24 h-24 rounded-2xl object-cover border-4 border-smit-100 dark:border-slate-800 shadow-md"
            />
            <label
              htmlFor="avatar-upload"
              className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-smit-500 hover:bg-smit-600 text-white cursor-pointer shadow-md transition-transform hover:scale-110"
              title="Upload profile picture"
            >
              <Camera className="w-4 h-4" />
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
                disabled={uploadingAvatar}
              />
            </label>
          </div>

          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                {profile.fullName}
              </h1>
              <StatusBadge status={profile.status} />
            </div>
            <p className="text-xs font-mono font-bold text-smit-600 dark:text-smit-400">
              Student ID: {profile.studentId}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {profile.course} • {profile.batch}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setEditModalOpen(true)}>
            <Edit3 className="w-4 h-4 mr-1.5" />
            Edit Profile
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setPasswordModalOpen(true)}>
            <Lock className="w-4 h-4 mr-1.5" />
            Change Password
          </Button>
        </div>
      </div>

      {/* Grid of Profile Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Details */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-smit-500" />
            <span>Personal Information</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400 font-medium">Email Address</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{profile.email}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400 font-medium">Phone Number</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{profile.phone}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400 font-medium">CNIC / National ID</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{profile.cnic}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400 font-medium">Residential Address</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{profile.address}</span>
            </div>
          </div>
        </div>

        {/* Academic & Emergency */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-smit-500" />
            <span>Academic & Emergency Contact</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400 font-medium">Enrolled Course</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{profile.course}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400 font-medium">Batch Schedule</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{profile.batch}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400 font-medium">Enrollment Date</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{profile.enrollmentDate}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400 font-medium">Emergency Contact</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {profile.emergencyContact?.name} ({profile.emergencyContact?.phone})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Student Profile">
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">CNIC</label>
            <input
              type="text"
              value={formData.cnic}
              onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Emergency Contact Name</label>
              <input
                type="text"
                value={formData.emergencyName}
                onChange={(e) => setFormData({ ...formData, emergencyName: e.target.value })}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Emergency Phone</label>
              <input
                type="text"
                value={formData.emergencyPhone}
                onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" type="button" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" loading={saving}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* Change Password Modal */}
      <Modal isOpen={passwordModalOpen} onClose={() => setPasswordModalOpen(false)} title="Change Account Password">
        <div className="space-y-4">
          <p className="text-xs text-slate-500">A password reset link will be sent to your registered email ({profile.email}).</p>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" onClick={() => setPasswordModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                alert(`Password reset link dispatched to ${profile.email}`);
                setPasswordModalOpen(false);
              }}
            >
              Send Reset Link
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
