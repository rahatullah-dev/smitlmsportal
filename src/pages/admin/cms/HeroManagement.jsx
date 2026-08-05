import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Layout,
  Save,
  Eye,
  Upload,
  X,
  Plus,
  Trash2,
  Edit3,
  Image as ImageIcon,
  Type,
  Link as LinkIcon,
  Settings,
  RefreshCw
} from 'lucide-react';

import Container from '../../../components/common/ui/Container';
import Button from '../../../components/common/ui/Button';
import Card from '../../../components/common/ui/Card';
import Input from '../../../components/common/ui/Input';
import Modal from '../../../components/common/ui/Modal';
import Loader from '../../../components/common/ui/Loader';
import { FormInput, FormTextArea } from '../../../components/common/forms';
import { cmsService } from '../../../services/admin/cms.service';
import { useAuth } from '../../../hooks/useAuth';

export default function HeroManagement() {
  const { user } = useAuth();
  const [heroData, setHeroData] = useState({
    heading: '',
    subHeading: '',
    backgroundImageURL: null,
    bannerImageURL: null,
    ctaButtons: [],
    isPublished: true
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [showCTAModal, setShowCTAModal] = useState(false);
  const [editingCTA, setEditingCTA] = useState(null);
  const [newCTA, setNewCTA] = useState({ text: '', link: '', type: 'primary' });
  const [uploadingBg, setUploadingBg] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);

  useEffect(() => {
    loadHeroData();
  }, []);

  const loadHeroData = async () => {
    try {
      setLoading(true);
      const result = await cmsService.getHeroSection();
      if (result.data) {
        setHeroData(result.data);
      }
    } catch (error) {
      console.error('Error loading hero data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const result = await cmsService.updateHeroSection(heroData, user.uid);
      if (result.success) {
        // Show success message
        console.log('Hero section updated successfully');
      }
    } catch (error) {
      console.error('Error saving hero data:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (file, type) => {
    try {
      if (type === 'background') setUploadingBg(true);
      if (type === 'banner') setUploadingBanner(true);
      
      const folder = type === 'background' ? 'cms/hero/backgrounds' : 'cms/hero/banners';
      const result = await cmsService.uploadCMSImage(file, folder);
      
      if (result.url) {
        const urlKey = type === 'background' ? 'backgroundImageURL' : 'bannerImageURL';
        setHeroData(prev => ({ ...prev, [urlKey]: result.url }));
      }
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      if (type === 'background') setUploadingBg(false);
      if (type === 'banner') setUploadingBanner(false);
    }
  };

  const handleAddCTA = () => {
    setNewCTA({ text: '', link: '', type: 'primary' });
    setEditingCTA(null);
    setShowCTAModal(true);
  };

  const handleEditCTA = (index) => {
    setNewCTA(heroData.ctaButtons[index]);
    setEditingCTA(index);
    setShowCTAModal(true);
  };
  const handleSaveCTA = () => {
    if (!newCTA.text.trim() || !newCTA.link.trim()) return;
    
    const updatedButtons = [...heroData.ctaButtons];
    
    if (editingCTA !== null) {
      updatedButtons[editingCTA] = newCTA;
    } else {
      updatedButtons.push(newCTA);
    }
    
    setHeroData(prev => ({ ...prev, ctaButtons: updatedButtons }));
    setShowCTAModal(false);
    setNewCTA({ text: '', link: '', type: 'primary' });
    setEditingCTA(null);
  };

  const handleDeleteCTA = (index) => {
    const updatedButtons = heroData.ctaButtons.filter((_, i) => i !== index);
    setHeroData(prev => ({ ...prev, ctaButtons: updatedButtons }));
  };

  if (loading) {
    return <Loader fullScreen text="Loading hero section data..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Layout className="w-7 h-7 text-primary-600" />
            Hero Section Management
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage main banner, headlines, CTAs, and background images
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            icon={Eye}
            onClick={() => setPreviewMode(!previewMode)}
            className="shrink-0"
          >
            {previewMode ? 'Edit Mode' : 'Preview'}
          </Button>
          <Button
            icon={Save}
            onClick={handleSave}
            loading={saving}
            disabled={saving}
            className="shrink-0"
          >
            Save Changes
          </Button>
        </div>
      </div>

      {previewMode ? (
        /* Preview Mode */
        <Card className="p-0 overflow-hidden">
          <div className="relative min-h-[500px] bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 flex items-center">
            {heroData.backgroundImageURL && (
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                style={{ backgroundImage: `url(${heroData.backgroundImageURL})` }}
              />
            )}
            <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 text-white">
                  <h1 className="text-4xl lg:text-6xl font-black leading-tight">
                    {heroData.heading || 'Hero Heading'}
                  </h1>
                  <p className="text-lg opacity-70 leading-relaxed">
                    {heroData.subHeading || 'Hero sub-heading description'}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {heroData.ctaButtons.map((button, index) => (
                      <button
                        key={index}
                        className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                          button.type === 'primary'
                            ? 'bg-accent-500 text-slate-900 hover:bg-accent-600'
                            : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                        }`}
                      >
                        {button.text}
                      </button>
                    ))}
                  </div>
                </div>
                {heroData.bannerImageURL && (
                  <div className="flex justify-center">
                    <img
                      src={heroData.bannerImageURL}
                      alt="Hero Banner"
                      className="max-w-full h-auto rounded-2xl shadow-2xl"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>
      ) : (
        /* Edit Mode */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Content Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Text Content */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Type className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  Text Content
                </h3>
              </div>
              <div className="space-y-4">
                <FormInput
                  label="Main Heading"
                  value={heroData.heading}
                  onChange={(value) => setHeroData(prev => ({ ...prev, heading: value }))}
                  placeholder="Learn. Build. Launch Your Career"
                />
                <FormTextArea
                  label="Sub Heading"
                  value={heroData.subHeading}
                  onChange={(value) => setHeroData(prev => ({ ...prev, subHeading: value }))}
                  placeholder="Master industry-ready technology skills..."
                  rows={3}
                />
              </div>
            </Card>
            {/* CTA Buttons */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <LinkIcon className="w-5 h-5 text-primary-600" />
                  <h3 className="font-bold text-slate-900 dark:text-slate-100">
                    CTA Buttons
                  </h3>
                </div>
                <Button
                  size="sm"
                  icon={Plus}
                  onClick={handleAddCTA}
                >
                  Add Button
                </Button>
              </div>
              
              <div className="space-y-3">
                {heroData.ctaButtons.length === 0 ? (
                  <p className="text-sm text-slate-500 italic text-center py-4">
                    No CTA buttons added yet
                  </p>
                ) : (
                  heroData.ctaButtons.map((button, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {button.text}
                        </p>
                        <p className="text-xs text-slate-500">
                          {button.link} • {button.type}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          icon={Edit3}
                          onClick={() => handleEditCTA(index)}
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          icon={Trash2}
                          onClick={() => handleDeleteCTA(index)}
                          className="text-red-600 hover:text-red-700"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>

          {/* Media & Settings */}
          <div className="space-y-6">
            {/* Background Image */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <ImageIcon className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  Background Image
                </h3>
              </div>
              
              {heroData.backgroundImageURL ? (
                <div className="space-y-3">
                  <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <img
                      src={heroData.backgroundImageURL}
                      alt="Background"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      icon={Upload}
                      loading={uploadingBg}
                      onClick={() => document.getElementById('bg-upload').click()}
                    >
                      Change
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      icon={X}
                      onClick={() => setHeroData(prev => ({ ...prev, backgroundImageURL: null }))}
                      className="text-red-600"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <ImageIcon className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 mb-3">No background image</p>
                  <Button
                    size="sm"
                    icon={Upload}
                    loading={uploadingBg}
                    onClick={() => document.getElementById('bg-upload').click()}
                  >
                    Upload Image
                  </Button>
                </div>
              )}
              
              <input
                id="bg-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) handleImageUpload(file, 'background');
                }}
              />
            </Card>

            {/* Banner Image */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <ImageIcon className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  Banner Image
                </h3>
              </div>
              
              {heroData.bannerImageURL ? (
                <div className="space-y-3">
                  <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <img
                      src={heroData.bannerImageURL}
                      alt="Banner"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      icon={Upload}
                      loading={uploadingBanner}
                      onClick={() => document.getElementById('banner-upload').click()}
                    >
                      Change
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      icon={X}
                      onClick={() => setHeroData(prev => ({ ...prev, bannerImageURL: null }))}
                      className="text-red-600"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <ImageIcon className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 mb-3">No banner image</p>
                  <Button
                    size="sm"
                    icon={Upload}
                    loading={uploadingBanner}
                    onClick={() => document.getElementById('banner-upload').click()}
                  >
                    Upload Image
                  </Button>
                </div>
              )}
              
              <input
                id="banner-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) handleImageUpload(file, 'banner');
                }}
              />
            </Card>

            {/* Settings */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-slate-900 dark:text-slate-100">
                  Settings
                </h3>
              </div>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={heroData.isPublished}
                  onChange={(e) => setHeroData(prev => ({ ...prev, isPublished: e.target.checked }))}
                  className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Published (visible on website)
                </span>
              </label>
            </Card>
          </div>
        </div>
      )}

      {/* CTA Modal */}
      <Modal
        isOpen={showCTAModal}
        onClose={() => setShowCTAModal(false)}
        title={editingCTA !== null ? 'Edit CTA Button' : 'Add CTA Button'}
      >
        <div className="space-y-4">
          <FormInput
            label="Button Text"
            value={newCTA.text}
            onChange={(value) => setNewCTA(prev => ({ ...prev, text: value }))}
            placeholder="Apply for Free Admission"
          />
          <FormInput
            label="Link URL"
            value={newCTA.link}
            onChange={(value) => setNewCTA(prev => ({ ...prev, link: value }))}
            placeholder="/apply"
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Button Type
            </label>
            <select
              value={newCTA.type}
              onChange={(e) => setNewCTA(prev => ({ ...prev, type: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
            </select>
          </div>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <Button
              variant="outline"
              onClick={() => setShowCTAModal(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveCTA}
              disabled={!newCTA.text.trim() || !newCTA.link.trim()}
            >
              {editingCTA !== null ? 'Update' : 'Add'} Button
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}