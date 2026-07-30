import { validateImageFile, validatePdfFile } from '../utils/uploadUtils';

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

/**
 * Cloudinary Media Storage Upload Service
 */
export const cloudinaryService = {
  /**
   * Upload Image File to Cloudinary Unsigned Preset
   * @param {File} file 
   * @param {Object} options Options like custom folder name
   * @returns {Promise<{ url: string | null, publicId: string | null, error: string | null }>}
   */
  async uploadImage(file, options = { folder: 'smit-lms/images' }) {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      return { url: null, publicId: null, error: validation.error };
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', UPLOAD_PRESET);
      if (options.folder) {
        formData.append('folder', options.folder);
      }

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();
      if (response.ok) {
        return {
          url: data.secure_url,
          publicId: data.public_id,
          error: null,
        };
      }
      return { url: null, publicId: null, error: data.error?.message || 'Cloudinary upload failed' };
    } catch (error) {
      return { url: null, publicId: null, error: error.message || 'Network error during upload' };
    }
  },

  /**
   * Upload PDF File to Cloudinary Unsigned Preset
   * @param {File} file 
   * @param {Object} options Options like custom folder name
   * @returns {Promise<{ url: string | null, publicId: string | null, error: string | null }>}
   */
  async uploadPDF(file, options = { folder: 'smit-lms/documents' }) {
    const validation = validatePdfFile(file);
    if (!validation.valid) {
      return { url: null, publicId: null, error: validation.error };
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', UPLOAD_PRESET);
      if (options.folder) {
        formData.append('folder', options.folder);
      }

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/raw/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();
      if (response.ok) {
        return {
          url: data.secure_url,
          publicId: data.public_id,
          error: null,
        };
      }
      return { url: null, publicId: null, error: data.error?.message || 'Cloudinary PDF upload failed' };
    } catch (error) {
      return { url: null, publicId: null, error: error.message || 'Network error during document upload' };
    }
  },
};
