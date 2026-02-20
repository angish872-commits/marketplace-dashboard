#!/usr/bin/env node

/**
 * Document Auto-Organizer Watcher
 * Watches for PDFs and Markdown documentation files and automatically moves them to future_plan
 */

const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');

// Configuration
const PROJECT_ROOT = path.join(__dirname, '..');
const FUTURE_PLAN_DIR = path.join(PROJECT_ROOT, '..', 'future_plan');
const FUTURE_PLAN_PDFS = path.join(FUTURE_PLAN_DIR, 'pdfs');
const FUTURE_PLAN_DOCS = path.join(FUTURE_PLAN_DIR, 'documentation');

// Ensure directories exist
if (!fs.existsSync(FUTURE_PLAN_PDFS)) {
    fs.mkdirSync(FUTURE_PLAN_PDFS, { recursive: true });
    console.log('✅ Created future_plan/pdfs directory');
}
if (!fs.existsSync(FUTURE_PLAN_DOCS)) {
    fs.mkdirSync(FUTURE_PLAN_DOCS, { recursive: true });
    console.log('✅ Created future_plan/documentation directory');
}

// Categories
const PdfCategory = {
    FINANCIAL_REPORT: 'financial_reports',
    INVOICE: 'invoices',
    BOOKING_CONFIRMATION: 'booking_confirmations',
    BUSINESS_REPORT: 'business_reports',
    CUSTOMER_RECEIPT: 'customer_receipts',
    OTHER: 'other'
};

const DocCategory = {
    ARCHITECTURE: 'architecture',
    GUIDES: 'guides',
    REPORTS: 'reports',
    PLANS: 'plans',
    CHECKLISTS: 'checklists',
    OTHER: 'other'
};

// Files to EXCLUDE from auto-organization (keep in project)
const EXCLUDED_MD_FILES = [
    'README.md',
    'CHANGELOG.md',
    'CONTRIBUTING.md',
    'LICENSE.md',
    'CODE_OF_CONDUCT.md',
    '.github',
    'node_modules',
    '.next'
];

/**
 * Check if markdown file should be excluded
 */
function shouldExcludeMarkdown(filepath) {
    const filename = path.basename(filepath);
    const dirPath = path.dirname(filepath);

    // Exclude specific filenames
    if (EXCLUDED_MD_FILES.includes(filename)) {
        return true;
    }

    // Exclude files in specific directories
    if (dirPath.includes('node_modules') ||
        dirPath.includes('.git') ||
        dirPath.includes('.next') ||
        dirPath.includes('future_plan')) {
        return true;
    }

    return false;
}

/**
 * Detect PDF category from filename
 */
function detectPdfCategory(filepath) {
    const filename = path.basename(filepath).toLowerCase();

    if (filename.includes('invoice')) return PdfCategory.INVOICE;
    if (filename.includes('receipt')) return PdfCategory.CUSTOMER_RECEIPT;
    if (filename.includes('booking') || filename.includes('confirmation')) return PdfCategory.BOOKING_CONFIRMATION;
    if (filename.includes('financial') || filename.includes('report')) return PdfCategory.FINANCIAL_REPORT;
    if (filename.includes('business')) return PdfCategory.BUSINESS_REPORT;

    return PdfCategory.OTHER;
}

/**
 * Detect Markdown category from filename
 */
function detectDocCategory(filepath) {
    const filename = path.basename(filepath).toLowerCase();

    if (filename.includes('architecture') || filename.includes('design')) return DocCategory.ARCHITECTURE;
    if (filename.includes('guide') || filename.includes('tutorial') || filename.includes('how')) return DocCategory.GUIDES;
    if (filename.includes('report') || filename.includes('summary') || filename.includes('complete')) return DocCategory.REPORTS;
    if (filename.includes('plan') || filename.includes('roadmap') || filename.includes('strategy')) return DocCategory.PLANS;
    if (filename.includes('checklist') || filename.includes('todo') || filename.includes('audit')) return DocCategory.CHECKLISTS;

    return DocCategory.OTHER;
}

/**
 * Move PDF to future_plan
 */
function movePdfToFuturePlan(sourcePath) {
    try {
        const filename = path.basename(sourcePath);
        const category = detectPdfCategory(sourcePath);

        // Create category directory
        const categoryDir = path.join(FUTURE_PLAN_PDFS, category);
        if (!fs.existsSync(categoryDir)) {
            fs.mkdirSync(categoryDir, { recursive: true });
        }

        // Generate new filename with timestamp
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const newFilename = `${path.basename(filename, '.pdf')}_${timestamp}.pdf`;
        const destPath = path.join(categoryDir, newFilename);

        // Copy file
        fs.copyFileSync(sourcePath, destPath);

        // Create metadata
        const metadata = {
            id: path.basename(filename, '.pdf'),
            filename: filename,
            category: category,
            createdAt: new Date().toISOString(),
            originalPath: sourcePath,
            description: `Auto-organized from ${sourcePath}`
        };

        const metadataPath = destPath.replace('.pdf', '.json');
        fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));

        // Delete original
        fs.unlinkSync(sourcePath);

        console.log(`✅ Moved PDF: ${filename} → future_plan/pdfs/${category}/`);
        return destPath;
    } catch (error) {
        console.error(`❌ Error moving PDF ${sourcePath}:`, error.message);
        return null;
    }
}

/**
 * Move Markdown to future_plan
 */
function moveMarkdownToFuturePlan(sourcePath) {
    try {
        const filename = path.basename(sourcePath);

        // Check if should be excluded
        if (shouldExcludeMarkdown(sourcePath)) {
            console.log(`⏭️  Skipped (excluded): ${filename}`);
            return null;
        }

        const category = detectDocCategory(sourcePath);

        // Create category directory
        const categoryDir = path.join(FUTURE_PLAN_DOCS, category);
        if (!fs.existsSync(categoryDir)) {
            fs.mkdirSync(categoryDir, { recursive: true });
        }

        // Generate new filename with timestamp
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0]; // Just date
        const baseName = path.basename(filename, '.md');
        const newFilename = `${baseName}_${timestamp}.md`;
        const destPath = path.join(categoryDir, newFilename);

        // Copy file
        fs.copyFileSync(sourcePath, destPath);

        // Create metadata
        const metadata = {
            id: baseName,
            filename: filename,
            category: category,
            createdAt: new Date().toISOString(),
            originalPath: sourcePath,
            description: `Auto-organized documentation from ${sourcePath}`
        };

        const metadataPath = destPath.replace('.md', '.json');
        fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));

        // Delete original
        fs.unlinkSync(sourcePath);

        console.log(`✅ Moved Markdown: ${filename} → future_plan/documentation/${category}/`);
        return destPath;
    } catch (error) {
        console.error(`❌ Error moving Markdown ${sourcePath}:`, error.message);
        return null;
    }
}

/**
 * Scan existing files and organize them
 */
function organizeExistingFiles() {
    console.log('🔍 Scanning for existing PDFs and Markdown files...');

    let pdfCount = 0;
    let mdCount = 0;

    function scanDirectory(dir) {
        // Skip future_plan, node_modules, .git
        if (dir.includes('future_plan') || dir.includes('node_modules') || dir.includes('.git') || dir.includes('.next')) {
            return;
        }

        try {
            const items = fs.readdirSync(dir);

            for (const item of items) {
                const fullPath = path.join(dir, item);

                try {
                    const stat = fs.statSync(fullPath);

                    if (stat.isDirectory()) {
                        scanDirectory(fullPath);
                    } else if (item.endsWith('.pdf')) {
                        movePdfToFuturePlan(fullPath);
                        pdfCount++;
                    } else if (item.endsWith('.md')) {
                        const moved = moveMarkdownToFuturePlan(fullPath);
                        if (moved) mdCount++;
                    }
                } catch (err) {
                    // Skip files we can't access
                }
            }
        } catch (err) {
            // Skip directories we can't access
        }
    }

    scanDirectory(PROJECT_ROOT);
    console.log(`✅ Organized ${pdfCount} PDFs and ${mdCount} Markdown files`);
}

/**
 * Start watching for new files
 */
function startWatcher() {
    console.log('👀 Starting document watcher...');
    console.log(`📁 Watching: ${PROJECT_ROOT}`);
    console.log(`📂 PDF Destination: ${FUTURE_PLAN_PDFS}`);
    console.log(`📂 Markdown Destination: ${FUTURE_PLAN_DOCS}`);
    console.log('');

    const watcher = chokidar.watch(['**/*.pdf', '**/*.md'], {
        cwd: PROJECT_ROOT,
        ignored: [
            '**/node_modules/**',
            '**/.git/**',
            '**/future_plan/**',
            '**/.next/**',
            '**/README.md',
            '**/CHANGELOG.md',
            '**/CONTRIBUTING.md',
            '**/LICENSE.md'
        ],
        persistent: true,
        ignoreInitial: true
    });

    watcher
        .on('add', (filepath) => {
            const fullPath = path.join(PROJECT_ROOT, filepath);
            const ext = path.extname(filepath);

            if (ext === '.pdf') {
                console.log(`📄 New PDF detected: ${filepath}`);
                setTimeout(() => {
                    movePdfToFuturePlan(fullPath);
                }, 1000);
            } else if (ext === '.md') {
                console.log(`📝 New Markdown detected: ${filepath}`);
                setTimeout(() => {
                    moveMarkdownToFuturePlan(fullPath);
                }, 1000);
            }
        })
        .on('error', (error) => {
            console.error('❌ Watcher error:', error);
        });

    console.log('✅ Document watcher is running!');
    console.log('💡 PDFs and Markdown files will automatically move to future_plan/');
    console.log('📌 Excluded files: README.md, CHANGELOG.md, CONTRIBUTING.md, LICENSE.md');
    console.log('');
}

// Main execution
console.log('');
console.log('═══════════════════════════════════════════');
console.log('  📄 Document Auto-Organizer for Future Plan');
console.log('═══════════════════════════════════════════');
console.log('');

// First, organize existing files
organizeExistingFiles();

console.log('');
console.log('───────────────────────────────────────────');
console.log('');

// Then start watching for new ones
startWatcher();

// Keep process running
process.on('SIGINT', () => {
    console.log('');
    console.log('👋 Document watcher stopped');
    process.exit(0);
});
