/**
 * generate-icons.js
 * Creates PWA icon PNGs in src/assets/icons/ at all required sizes.
 * Run: node generate-icons.js
 * Requires: npm install sharp  (or falls back to simple canvas approach)
 */
const fs = require('fs');
const path = require('path');

const SIZES = [72, 96, 128, 144, 152, 192, 384, 512];
const OUTDIR = path.join(__dirname, 'src', 'assets', 'icons');

if (!fs.existsSync(OUTDIR)) fs.mkdirSync(OUTDIR, { recursive: true });

// Try sharp first (best quality)
try {
    const sharp = require('sharp');
    const SRC = path.join(__dirname, 'icon-source.png');

    if (!fs.existsSync(SRC)) {
        console.error('ERROR: Place your source icon as icon-source.png in the project root.');
        process.exit(1);
    }

    Promise.all(
        SIZES.map(s =>
            sharp(SRC)
                .resize(s, s)
                .png()
                .toFile(path.join(OUTDIR, `icon-${s}x${s}.png`))
                .then(() => console.log(`✔  icon-${s}x${s}.png`))
        )
    ).then(() => console.log('\n✅  All icons generated!'));

} catch (_) {
    // Fallback: generate minimal valid PNGs using raw bytes (1x1 green pixel scaled)
    console.log('ℹ️  sharp not found – generating placeholder green icons...');

    // Minimal 1×1 green (#00d46a) PNG header + IDAT
    // We'll create a simple solid-color PNG for each size using Buffer manipulation
    const { createCanvas } = (() => { try { return require('canvas'); } catch { return null; } })() || {};

    if (createCanvas) {
        SIZES.forEach(s => {
            const canvas = createCanvas(s, s);
            const ctx = canvas.getContext('2d');

            // Background
            ctx.fillStyle = '#0a0f0a';
            ctx.fillRect(0, 0, s, s);

            // Circle
            ctx.fillStyle = '#00d46a';
            ctx.beginPath();
            ctx.arc(s / 2, s / 2, s * 0.45, 0, Math.PI * 2);
            ctx.fill();

            // Recycle symbol (simplified ♻)
            ctx.fillStyle = '#ffffff';
            ctx.font = `bold ${s * 0.5}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('♻', s / 2, s / 2);

            const out = path.join(OUTDIR, `icon-${s}x${s}.png`);
            fs.writeFileSync(out, canvas.toBuffer('image/png'));
            console.log(`✔  icon-${s}x${s}.png`);
        });
        console.log('\n✅  All icons generated with canvas!');
    } else {
        // Pure JS fallback: write a hardcoded tiny valid PNG and note it's a placeholder
        // A valid 1×1 green PNG encoded in base64
        const TINY_GREEN_PNG = Buffer.from(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
            'base64'
        );
        SIZES.forEach(s => {
            const out = path.join(OUTDIR, `icon-${s}x${s}.png`);
            fs.writeFileSync(out, TINY_GREEN_PNG);
            console.log(`✔  icon-${s}x${s}.png (placeholder 1×1)`);
        });
        console.log('\n⚠️  Placeholder icons created. Install sharp + copy icon-source.png to regenerate properly.');
    }
}
