
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.join(__dirname, 'assets');
const generatedDir = path.join(__dirname, 'assets', 'generated');

async function optimizeImages() {
    const dirs = [assetsDir, generatedDir];

    let count = 0;
    let savedSpace = 0;

    for (const dir of dirs) {
        console.log(`Starting optimization in ${dir}...`);
        if (!fs.existsSync(dir)) {
            console.log(`Directory ${dir} not found, skipping.`);
            continue;
        }

        const files = fs.readdirSync(dir);
        for (const file of files) {
            const ext = path.extname(file).toLowerCase();
            if (['.jpg', '.jpeg', '.png'].includes(ext)) {
                const filePath = path.join(dir, file);
                const stats = fs.statSync(filePath);
                const originalSize = stats.size;

                const fileNameNoExt = path.basename(file, ext);
                const newFilePath = path.join(dir, `${fileNameNoExt}.webp`);

                // Skip if webp already exists and is newer? 
                // For now, overwrite to ensure quality settings applied.

                try {
                    const image = sharp(filePath);
                    const metadata = await image.metadata();

                    if (metadata.width > 1920) {
                        await image
                            .resize({ width: 1920 })
                            .webp({ quality: 80 })
                            .toFile(newFilePath);
                    } else {
                        await image
                            .webp({ quality: 80 })
                            .toFile(newFilePath);
                    }

                    const newStats = fs.statSync(newFilePath);
                    const newSize = newStats.size;
                    const saved = originalSize - newSize;

                    console.log(`Converted ${file} (${(originalSize / 1024).toFixed(1)}KB) -> ${fileNameNoExt}.webp (${(newSize / 1024).toFixed(1)}KB)`);

                    if (saved > 0) savedSpace += saved;
                    count++;

                } catch (err) {
                    console.error(`Error processing ${file}:`, err);
                }
            }
        }
    }

    console.log(`\nOptimization Complete!`);
    console.log(`Processed ${count} images.`);
    console.log(`Total space saved: ${(savedSpace / 1024 / 1024).toFixed(2)} MB`);
}

optimizeImages();
