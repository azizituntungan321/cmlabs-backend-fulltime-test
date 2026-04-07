const { z } = require('zod');

const crawlSchema = z.object({
    url: z.string().url(),
    filename: z.string().optional()
});

module.exports = { crawlSchema };