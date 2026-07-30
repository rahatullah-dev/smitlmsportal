import { cloudinaryService } from './cloudinary.service';

/**
 * Storage Service Abstraction Layer
 * Allows seamlessly swapping cloud providers if required.
 */
export const storageService = {
  uploadImage: (file, options) => cloudinaryService.uploadImage(file, options),
  uploadPDF: (file, options) => cloudinaryService.uploadPDF(file, options),
};
