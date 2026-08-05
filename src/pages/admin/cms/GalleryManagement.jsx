import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Images,
  Plus,
  FolderPlus,
  Upload,
  Trash2,
  Edit3,
  Eye,
  Save,
  X,
  Image as ImageIcon,
  Video,
  Grid3x3,
  List
} from 'lucide-react';

import Button from '../../../components/common/ui/Button';
import Card from '../../../components/common/ui/Card';
import Modal from '../../../components/common/ui/Modal';
import Loader from '../../../components/common/ui/Loader';
import EmptyState from '../../../components/common/ui/EmptyState';
import { FormInput, FormTextArea } from '../../../components/common/forms';
import { cmsService } from '../../../services/admin/cms.service';
import { useAuth } from '../../../hooks/useAuth';

export default function GalleryManagement() {
  const { user } = useAuth();
  const [albums, setAlbums] = useState([]);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  
  // Modals
  const [showAlbumModal, setShowAlbumModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState(null);
  
  // Form states
  const [albumForm, setAlbumForm] = useState({
    title: '',
    description: '',
    coverImageURL: null,
    isPublished: true
  });
  
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    loadGalleryData();
  }, []);

  useEffect(() => {
    if (selectedAlbum) {
      loadGalleryItems(selectedAlbum.id);
    }
  }, [selectedAlbum]);

  const loadGalleryData = async () => {
    try {
      setLoading(true);
      const result = await cmsService.getGalleryAlbums();
      if (result.data) {
        setAlbums(result.data);
        if (result.data.length > 0 && !selectedAlbum) {
          setSelectedAlbum(result.data[0]);
        }
      }
    } catch (error) {
      console.error('Error loading gallery albums:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadGalleryItems = async (albumId) => {
    try {
      const result = await cmsService.getGalleryItems(albumId);
      if (result.data) {
        setGalleryItems(result.data);
      }
    } catch (error) {
      console.error('Error loading gallery items:', error);
    }
  };

  const handleCreateAlbum = () => {
    setAlbumForm({
      title: '',
      description: '',
      coverImageURL: null,
      isPublished: true
    });
    setEditingAlbum(null);
    setShowAlbumModal(true);
  };

  const handleSaveAlbum = async () => {
    try {
      if (editingAlbum) {
        await cmsService.updateGalleryAlbum(editingAlbum.id, albumForm, user.uid);
      } else {
        await cmsService.createGalleryAlbum(albumForm, user.uid);
      }
      await loadGalleryData();
      setShowAlbumModal(false);
    } catch (error) {
      console.error('Error saving album:', error);
    }
  };

  const handleUploadImages = async (files) => {
    if (!selectedAlbum) return;
    
    try {
      setUploadingFiles(true);
      const totalFiles = files.length;
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setUploadProgress(Math.round(((i + 1) / totalFiles) * 100));
        
        // Upload to Cloudinary
        const uploadResult = await cmsService.uploadCMSImage(file, 'cms/gallery');
        
        if (uploadResult.url) {
          // Create gallery item
          const itemData = {
            albumId: selectedAlbum.id,
            type: file.type.startsWith('video/') ? 'video' : 'image',
            url: uploadResult.url,
            title: file.name,
            description: '',
            order: i,
            isPublished: true
          };
          
          await cmsService.createGalleryItem(itemData, user.uid);
        }
      }
      
      await loadGalleryItems(selectedAlbum.id);
      setShowUploadModal(false);
      setUploadProgress(0);
    } catch (error) {
      console.error('Error uploading files:', error);
    } finally {
      setUploadingFiles(false);
    }
  };
  const handleDeleteItem = async (itemId) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    try {
      await cmsService.deleteGalleryItem(itemId, selectedAlbum?.id);
      await loadGalleryItems(selectedAlbum.id);
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  if (loading) {
    return <Loader fullScreen text="Loading gallery..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Images className="w-7 h-7 text-primary-600" />
            Media Gallery Management
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Photo albums, videos, campus images, and event galleries
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            icon={viewMode === 'grid' ? List : Grid3x3}
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="shrink-0"
          >
            {viewMode === 'grid' ? 'List' : 'Grid'}
          </Button>
          <Button
            variant="outline"
            icon={FolderPlus}
            onClick={handleCreateAlbum}
            className="shrink-0"
          >
            New Album
          </Button>
          <Button
            icon={Upload}
            onClick={() => setShowUploadModal(true)}
            disabled={!selectedAlbum}
            className="shrink-0"
          >
            Upload Media
          </Button>
        </div>
      </div>

      {/* Albums Tabs */}
      {albums.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            {albums.map((album) => (
              <button
                key={album.id}
                onClick={() => setSelectedAlbum(album)}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
                  selectedAlbum?.id === album.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {album.title} ({album.itemsCount || 0})
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Gallery Items */}
      {selectedAlbum ? (
        galleryItems.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
            : 'space-y-4'
          }>
            {galleryItems.map((item) => (
              <Card key={item.id} className="p-0 overflow-hidden group">
                <div className="relative aspect-square bg-slate-100 dark:bg-slate-800">
                  {item.type === 'video' ? (
                    <video
                      src={item.url}
                      className="w-full h-full object-cover"
                      controls
                    />
                  ) : (
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      icon={Eye}
                      onClick={() => window.open(item.url, '_blank')}
                      className="text-white hover:bg-white/20"
                    />
                    <Button
                      size="sm"
                      variant="ghost"
                      icon={Trash2}
                      onClick={() => handleDeleteItem(item.id)}
                      className="text-white hover:bg-white/20"
                    />
                  </div>
                </div>
                
                {viewMode === 'list' && item.title && (
                  <div className="p-3">
                    <p className="font-medium text-slate-900 dark:text-slate-100 text-sm">
                      {item.title}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Images}
            title="No media in this album"
            description="Upload photos or videos to get started"
            action={
              <Button icon={Upload} onClick={() => setShowUploadModal(true)}>
                Upload Media
              </Button>
            }
          />
        )
      ) : (
        <EmptyState
          icon={FolderPlus}
          title="No albums created"
          description="Create your first album to organize gallery media"
          action={
            <Button icon={FolderPlus} onClick={handleCreateAlbum}>
              Create Album
            </Button>
          }
        />
      )}

      {/* Album Modal */}
      <Modal
        isOpen={showAlbumModal}
        onClose={() => setShowAlbumModal(false)}
        title={editingAlbum ? 'Edit Album' : 'Create New Album'}
      >
        <div className="space-y-4">
          <FormInput
            label="Album Title"
            value={albumForm.title}
            onChange={(value) => setAlbumForm(prev => ({ ...prev, title: value }))}
            placeholder="Campus Photos 2024"
          />
          <FormTextArea
            label="Description"
            value={albumForm.description}
            onChange={(value) => setAlbumForm(prev => ({ ...prev, description: value }))}
            placeholder="Beautiful moments from our campus..."
            rows={3}
          />
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={albumForm.isPublished}
              onChange={(e) => setAlbumForm(prev => ({ ...prev, isPublished: e.target.checked }))}
              className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Published (visible on website)
            </span>
          </label>
          
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <Button
              variant="outline"
              onClick={() => setShowAlbumModal(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveAlbum}
              disabled={!albumForm.title.trim()}
            >
              {editingAlbum ? 'Update' : 'Create'} Album
            </Button>
          </div>
        </div>
      </Modal>

      {/* Upload Modal */}
      <Modal
        isOpen={showUploadModal}
        onClose={() => !uploadingFiles && setShowUploadModal(false)}
        title="Upload Media Files"
      >
        <div className="space-y-4">
          {uploadingFiles ? (
            <div className="py-8 text-center">
              <Loader text={`Uploading... ${uploadProgress}%`} />
              <div className="mt-4 w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  Click to select images or videos, or drag and drop
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={(e) => {
                    const files = Array.from(e.target.files);
                    if (files.length > 0) {
                      handleUploadImages(files);
                    }
                  }}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button as="span" icon={Upload}>
                    Select Files
                  </Button>
                </label>
              </div>
              
              <p className="text-xs text-slate-500 text-center">
                Supported formats: JPG, PNG, GIF, WebP, MP4, WebM. Max size: 10MB per file.
              </p>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}