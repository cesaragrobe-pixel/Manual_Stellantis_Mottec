import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ASSETS_DIR = path.join(__dirname, 'assets');
const MAX_WIDTH = 1920;
const QUALITY = 80;

const getFileSizeKB = (filepath) => {
    try {
        const stats = fs.statSync(filepath);
        return stats.size / 1024;
    } catch (error) {
        return 0;
    }
};

async function processFile(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return null;

    const originalSize = getFileSizeKB(filePath);
    const tempPath = filePath + '.tmp';

    try {
        // Fix: Read to buffer to avoid file lock on Windows
        const inputBuffer = fs.readFileSync(filePath);

        const image = sharp(inputBuffer);
        const metadata = await image.metadata();

        let pipeline = image;

        // Resize if too big
        if (metadata.width > MAX_WIDTH) {
            pipeline = pipeline.resize(MAX_WIDTH, null, { withoutEnlargement: true });
        }

        // Compress
        if (ext === '.png') {
            pipeline = pipeline.png({ quality: QUALITY, compressionLevel: 9 });
        } else if (ext === '.webp') {
            pipeline = pipeline.webp({ quality: QUALITY });
        } else {
            // Jpg/Jpeg
            pipeline = pipeline.jpeg({ quality: QUALITY, mozjpeg: true });
        }

        await pipeline.toFile(tempPath);

        const newSize = getFileSizeKB(tempPath);

        // Force a small delay to ensure OS releases handles if any
        await new Promise(resolve => setTimeout(resolve, 50));

        if (newSize < originalSize) {
            fs.unlinkSync(filePath); // Delete original
            fs.renameSync(tempPath, filePath); // Rename temp to original
            return {
                file: path.basename(filePath),
                original: originalSize,
                new: newSize,
                saved: originalSize - newSize
            };
        } else {
            // If optimization didn't help, discard temp
            fs.unlinkSync(tempPath);
            return {
                file: path.basename(filePath),
                original: originalSize,
                new: originalSize,
                saved: 0,
                skipped: true
            };
        }

    } catch (error) {
        console.error(`Error processing ${filePath}:`, error);
        // Clean up temp if exists
        try { if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath); } catch (e) { }
        return null;
    }
}

async function walkDir(dir) {
    const files = fs.readdirSync(dir);
    let results = [];

    for (const file of files) {
        const filePath = path.join(dir, file);

        // Handle stat failure or permission denied
        try {
            const stat = fs.statSync(filePath);
            if (stat.isDirectory()) {
                const subResults = await walkDir(filePath);
                results = results.concat(subResults);
            } else {
                const result = await processFile(filePath);
                if (result) results.push(result);
            }
        } catch (e) {
            console.error(`Skipping ${file}: ${e.message}`);
        }
    }
    return results;
}

(async () => {
    console.log("Starting optimization (Buffer Mode)...");
    console.log(`Target Directory: ${ASSETS_DIR}`);

    // Disable cache to be safe
    sharp.cache(false);

    const results = await walkDir(ASSETS_DIR);

    console.log(`\n${"Image".padEnd(40)} | ${"Old (KB)".padEnd(10)} | ${"New (KB)".padEnd(10)} | ${"Saved (KB)".padEnd(10)}`);
    console.log("-".repeat(80));

    let totalSaved = 0;
    results.sort((a, b) => b.saved - a.saved).forEach(res => {
        if (res.saved > 0) {
            console.log(`${res.file.padEnd(40)} | ${res.original.toFixed(1).padEnd(10)} | ${res.new.toFixed(1).padEnd(10)} | ${res.saved.toFixed(1).padEnd(10)}`);
            totalSaved += res.saved;
        }
    });

    console.log("-".repeat(80));
    console.log(`Total Space Saved: ${(totalSaved / 1024).toFixed(2)} MB`);
})();
