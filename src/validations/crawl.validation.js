const { z } = require('zod');

const crawlSchema = z.object({
    url: z
        .string()
        .trim()
        .refine((val) => {
            try {
                new URL(val);
                return true;
            } catch {
                return false;
            }
        }, {
            message: "URL tidak valid (gunakan format https://example.com)"
        }),
    filename: z.string().optional()
});

module.exports = { crawlSchema };