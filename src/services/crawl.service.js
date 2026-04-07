const puppeteer = require('puppeteer');
const fs = require('fs-extra');
const path = require('path');

async function crawlWebsite(url, filename) {
    const fileName = filename || `crawl-${Date.now()}.html`;
    const savePath = path.join(__dirname, '../../results', fileName);

    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();

        await page.goto(url, {
            waitUntil: 'networkidle2',
            timeout: 0
        });
        await autoScroll(page);
        const content = await page.content();
        await fs.ensureDir(path.dirname(savePath));
        await fs.writeFile(savePath, content);

        return {
            file: savePath
        };

    } finally {
        await browser.close();
    }
}

async function autoScroll(page) {
    await page.evaluate(async () => {
        await new Promise((resolve) => {
            let totalHeight = 0;
            const distance = 200;

            const timer = setInterval(() => {
                window.scrollBy(0, distance);
                totalHeight += distance;
                if (totalHeight >= document.body.scrollHeight) {
                    clearInterval(timer);
                    resolve();
                }
            }, 200);
        });
    });
}

module.exports = { crawlWebsite };