import { Router } from 'express';
import { createNews, deleteNews, listAllNews, listPublishedNews, updateNews } from '../controllers/newsController.js';
import { requireOwner } from '../middleware/authMiddleware.js';
import { productImageUpload } from '../middleware/uploadMiddleware.js';
import { validateUploadedImage } from '../middleware/uploadValidation.js';
import { validate } from '../middleware/validate.js';
import { newsSchema, newsUpdateSchema } from '../validation/schemas.js';

const router = Router();
router.get('/', listPublishedNews);
router.get('/all', requireOwner, listAllNews);
router.post('/', requireOwner, productImageUpload.single('image'), validateUploadedImage, validate(newsSchema), createNews);
router.put('/:id', requireOwner, productImageUpload.single('image'), validateUploadedImage, validate(newsUpdateSchema), updateNews);
router.delete('/:id', requireOwner, deleteNews);
export default router;
