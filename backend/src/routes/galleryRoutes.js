import { Router } from 'express';
import { createGalleryImage, deleteGalleryImage, listAllGallery, listPublishedGallery, updateGalleryImage } from '../controllers/galleryController.js';
import { requireOwner } from '../middleware/authMiddleware.js';
import { productImageUpload } from '../middleware/uploadMiddleware.js';
import { validateUploadedImage } from '../middleware/uploadValidation.js';
import { validate } from '../middleware/validate.js';
import { gallerySchema, galleryUpdateSchema } from '../validation/schemas.js';

const router = Router();
router.get('/', listPublishedGallery);
router.get('/all', requireOwner, listAllGallery);
router.post('/', requireOwner, productImageUpload.single('image'), validateUploadedImage, validate(gallerySchema), createGalleryImage);
router.put('/:id', requireOwner, productImageUpload.single('image'), validateUploadedImage, validate(galleryUpdateSchema), updateGalleryImage);
router.delete('/:id', requireOwner, deleteGalleryImage);
export default router;
