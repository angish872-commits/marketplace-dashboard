#!/usr/bin/env node

/**
 * One-time script to organize existing markdown files from parent directory
 */

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.join(__dirname, '..');
const PARENT_DIR = path.join(PROJECT_ROOT, '..');
const FUTURE_PLAN_DOCS = path.join(PARENT_DIR, 'future_plan', 'documentation');

// Ensure directory exists
if (!fs.existsSync(FUTURE_PLAN_DOCS)) {
    fs.mkdirSync(FUTURE_PLAN_DOCS, { recursive: true });
}

const DocCategory = {
    ARCHITECTURE: 'architecture',
    GUIDES: 'guides',
    REPORTS: 'reports',
    PLANS: 'plans',
    CHECKLISTS: 'checklists',
    OTHER: 'other'
};

const EXCLUDED_FILES = ['README.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'LICENSE.md'];

function detectDocCategory(filename) {
    const lower = filename.toLowerCase();

    if (lower.includes('architecture') || lower.includes('design')) return DocCategory.ARCHITECTURE;
    if (lower.includes('guide') || lower.includes('tutorial') || lower.includes('how')) return DocCategory.GUIDES;
    if (lower.includes('report') || lower.includes('summary') || lower.includes('complete') || lower.includes('comparison') || lower.includes('audit')) return DocCategory.REPORTS;
    if (lower.includes('plan') || lower.includes('roadmap') || lower.includes('strategy') || lower.includes('connection')) return DocCategory.PLANS;
    if (lower.includes('checklist') || lower.includes('todo')) return DocCategory.CHECKLISTS;

    return DocCategory.OTHER;
}

function moveMarkdownFile(sourcePath) {
    try {
        const filename = path.basename(sourcePath);

        if (EXCLUDED_FILES.includes(filename)) {
            console.log(`⏭️  Skipped: ${filename}`);
            return;
        }

        const category = detectDocCategory(filename);
        const categoryDir = path.join(FUTURE_PLAN_DOCS, category);

        if (!fs.existsSync(categoryDir)) {
            fs.mkdirSync(categoryDir, { recursive: true });
        }

        const destPath = path.join(categoryDir, filename);

        // Copy file
        fs.copyFileSync(sourcePath, destPath);

        // Create metadata
        const metadata = {
            id: path.basename(filename, '.md'),
            filename: filename,
            category: category,
            createdAt: new Date().toISOString(),
            originalPath: sourcePath,
            description: `Documentation file from project root`
        };

        const metadataPath = destPath.replace('.md', '.json');
        fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));

        // Delete original
        fs.unlinkSync(sourcePath);

        console.log(`✅ Moved: ${filename} → future_plan/documentation/${category}/`);
    } catch (error) {
        console.error(`❌ Error moving ${sourcePath}:`, error.message);
    }
}

console.log('');
console.log('═══════════════════════════════════════════');
console.log('  📝 Organizing Markdown Documentation');
console.log('═══════════════════════════════════════════');
console.log('');

// Get all .md files in parent directory
const files = fs.readdirSync(PARENT_DIR);
const mdFiles = files.filter(f => f.endsWith('.md'));

console.log(`Found ${mdFiles.length} markdown files in project root`);
console.log('');

let movedCount = 0;
mdFiles.forEach(file => {
    const fullPath = path.join(PARENT_DIR, file);
    if (fs.statSync(fullPath).isFile()) {
        moveMarkdownFile(fullPath);
        movedCount++;
    }
});

console.log('');
console.log(`✅ Organized ${movedCount} markdown files!`);
console.log('');
