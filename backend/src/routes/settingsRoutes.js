import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { requireOwner } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { settingsSchema } from '../validation/schemas.js';

const router = Router();
router.get('/', requireOwner, getSettings);
router.put('/', requireOwner, validate(settingsSchema), updateSettings);
export default router;
