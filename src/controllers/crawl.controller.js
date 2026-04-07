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
        if (error.name === 'ZodError') {
            const errors = error.issues.map(e => ({
                field: e.path[0],
                message: e.message
            }));

            return res.status(400).json({
                success: false,
                message: 'Validation error',
                error: errors
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Failed to crawl website',
            error: error.message
        });
    }
}

module.exports = { crawlHandler };