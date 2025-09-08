import Url from '../models/Url.js';
import { Log } from '../../../LoggingMiddleware/utils/logger.js';

// Create short URL
export const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      Log("backend", "error", "urlController", "Original URL missing in request");
      return res.status(400).json({ message: "Original URL is required" });
    }

    let existing = await Url.findOne({ originalUrl });
    if (existing) {
      Log("backend", "info", "urlController", "Returned existing shortened URL");
      return res.json({
        originalUrl: existing.originalUrl,
        shortUrl: `${req.protocol}://${req.get('host')}/${existing.shortCode}`,
        clicks: existing.clicks
      });
    }

    const newUrl = await Url.create({ originalUrl });
    Log("backend", "info", "urlController", `Created new short URL: ${newUrl.shortCode}`);
    res.status(201).json({
      originalUrl: newUrl.originalUrl,
      shortUrl: `${req.protocol}://${req.get('host')}/${newUrl.shortCode}`,
      clicks: newUrl.clicks
    });
  } catch (err) {
    Log("backend", "error", "urlController", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get URL statistics
export const getUrlStats = async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });
    if (!url) {
      Log("backend", "error", "urlController", "URL not found for given short code");
      return res.status(404).json({ message: "URL not found" });
    }

    Log("backend", "info", "urlController", `Fetched stats for: ${req.params.code}`);
    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      clicks: url.clicks,
      createdAt: url.createdAt
    });
  } catch (err) {
    Log("backend", "error", "urlController", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
