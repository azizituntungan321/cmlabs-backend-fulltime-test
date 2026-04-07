const { crawlWebsite } = require('../services/crawl.service');
const { crawlSchema } = require('../validations/crawl.validation');
const logger = require('../utils/logger');

async function crawlHandler(req, res) {
    try {
        const parsed = crawlSchema.parse(req.body);

        const result = await crawlWebsite(parsed.url, parsed.filename);

        return res.json({
            success: true,
            ...result
        });

    } catch (error) {
        logger.error(error);

        return res.status(400).json({
            error: error.message
        });
    }
}

module.exports = { crawlHandler };