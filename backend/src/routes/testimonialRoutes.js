import { Router } from 'express';
import { createTestimonial, deleteTestimonial, listAllTestimonials, listPublishedTestimonials, updateTestimonial } from '../controllers/testimonialController.js';
import { requireOwner } from '../middleware/authMiddleware.js';
import { productImageUpload } from '../middleware/uploadMiddleware.js';
import { validateUploadedImage } from '../middleware/uploadValidation.js';
import { validate } from '../middleware/validate.js';
import { testimonialSchema, testimonialUpdateSchema } from '../validation/schemas.js';

const router = Router();
router.get('/', listPublishedTestimonials);
router.get('/all', requireOwner, listAllTestimonials);
router.post('/', requireOwner, productImageUpload.single('image'), validateUploadedImage, validate(testimonialSchema), createTestimonial);
router.put('/:id', requireOwner, productImageUpload.single('image'), validateUploadedImage, validate(testimonialUpdateSchema), updateTestimonial);
router.delete('/:id', requireOwner, deleteTestimonial);
export default router;
