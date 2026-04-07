const { crawlWebsite } = require('../services/crawl.service');
const { crawlSchema } = require('../validations/crawl.validation');
const logger = require('../utils/logger');

async function crawlHandler(req, res) {
    try {
        const parsed = crawlSchema.parse(req.body);

        const result = await crawlWebsite(parsed.url, parsed.filename);

        return res.json({
            success: true,
            message: 'Success crawling website',
            ...result
        });

    } catch (error) {
        logger.error(error);

        return res.status(400).json({
            success: false,
            message: 'Failed to crawl website'
        });
    }
}

module.exports = { crawlHandler };