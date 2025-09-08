import express from 'express';
import { createShortUrl, getUrlStats } from '../controllers/urlController.js';

const router = express.Router();

router.post('/shorten', createShortUrl);
router.get('/stats/:code', getUrlStats);

export default router;
