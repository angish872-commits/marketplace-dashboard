/**
 * PDF Manager Utility
 * Automatically organizes and manages PDFs in the future_plan directory
 */

import fs from 'fs';
import path from 'path';

// Configuration
const FUTURE_PLAN_DIR = path.join(process.cwd(), '..', 'future_plan', 'pdfs');
const TEMP_PDF_DIR = path.join(process.cwd(), 'public', 'temp_pdfs');

// Ensure directories exist
export function ensurePdfDirectories() {
    if (!fs.existsSync(FUTURE_PLAN_DIR)) {
        fs.mkdirSync(FUTURE_PLAN_DIR, { recursive: true });
    }
    if (!fs.existsSync(TEMP_PDF_DIR)) {
        fs.mkdirSync(TEMP_PDF_DIR, { recursive: true });
    }
}

// PDF Categories for organization
export enum PdfCategory {
    FINANCIAL_REPORT = 'financial_reports',
    INVOICE = 'invoices',
    BOOKING_CONFIRMATION = 'booking_confirmations',
    BUSINESS_REPORT = 'business_reports',
    CUSTOMER_RECEIPT = 'customer_receipts',
    OTHER = 'other'
}

// Metadata for PDF tracking
export interface PdfMetadata {
    id: string;
    filename: string;
    category: PdfCategory;
    createdAt: Date;
    createdBy?: string;
    description?: string;
    tags?: string[];
    relatedEntityId?: string; // booking ID, invoice ID, etc.
}

/**
 * Save PDF to future_plan with metadata
 */
export async function savePdfToFuturePlan(
    pdfBuffer: Buffer,
    metadata: PdfMetadata
): Promise<string> {
    ensurePdfDirectories();

    // Create category subdirectory
    const categoryDir = path.join(FUTURE_PLAN_DIR, metadata.category);
    if (!fs.existsSync(categoryDir)) {
        fs.mkdirSync(categoryDir, { recursive: true });
    }

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${metadata.id}_${timestamp}.pdf`;
    const filepath = path.join(categoryDir, filename);

    // Save PDF
    fs.writeFileSync(filepath, pdfBuffer);

    // Save metadata
    const metadataPath = filepath.replace('.pdf', '.json');
    fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));

    console.log(`✅ PDF saved to future_plan: ${filepath}`);
    return filepath;
}

/**
 * Move existing PDF to future_plan
 */
export async function movePdfToFuturePlan(
    sourcePath: string,
    category: PdfCategory,
    metadata?: Partial<PdfMetadata>
): Promise<string> {
    ensurePdfDirectories();

    const filename = path.basename(sourcePath);
    const id = metadata?.id || filename.replace('.pdf', '');

    const pdfBuffer = fs.readFileSync(sourcePath);

    const fullMetadata: PdfMetadata = {
        id,
        filename,
        category,
        createdAt: new Date(),
        ...metadata
    };

    const newPath = await savePdfToFuturePlan(pdfBuffer, fullMetadata);

    // Delete original file
    fs.unlinkSync(sourcePath);
    console.log(`✅ Moved PDF from ${sourcePath} to ${newPath}`);

    return newPath;
}

/**
 * Scan project for PDFs not in future_plan and move them
 */
export async function organizePdfsInProject(projectRoot: string): Promise<void> {
    console.log('🔍 Scanning project for PDFs...');

    const pdfsFound: string[] = [];

    function scanDirectory(dir: string) {
        const items = fs.readdirSync(dir);

        for (const item of items) {
            const fullPath = path.join(dir, item);

            // Skip future_plan directory
            if (fullPath.includes('future_plan')) continue;

            // Skip node_modules and .git
            if (fullPath.includes('node_modules') || fullPath.includes('.git')) continue;

            const stat = fs.statSync(fullPath);

            if (stat.isDirectory()) {
                scanDirectory(fullPath);
            } else if (item.endsWith('.pdf')) {
                pdfsFound.push(fullPath);
            }
        }
    }

    scanDirectory(projectRoot);

    console.log(`📄 Found ${pdfsFound.length} PDFs to organize`);

    // Move each PDF to future_plan
    for (const pdfPath of pdfsFound) {
        const category = detectPdfCategory(pdfPath);
        await movePdfToFuturePlan(pdfPath, category, {
            description: `Auto-organized from ${pdfPath}`
        });
    }

    console.log('✅ All PDFs organized into future_plan!');
}

/**
 * Detect PDF category from filename or path
 */
function detectPdfCategory(filepath: string): PdfCategory {
    const filename = path.basename(filepath).toLowerCase();

    if (filename.includes('invoice')) return PdfCategory.INVOICE;
    if (filename.includes('receipt')) return PdfCategory.CUSTOMER_RECEIPT;
    if (filename.includes('booking') || filename.includes('confirmation')) return PdfCategory.BOOKING_CONFIRMATION;
    if (filename.includes('financial') || filename.includes('report')) return PdfCategory.FINANCIAL_REPORT;
    if (filename.includes('business')) return PdfCategory.BUSINESS_REPORT;

    return PdfCategory.OTHER;
}

/**
 * Get all PDFs from future_plan with metadata
 */
export function getAllPdfsFromFuturePlan(): Array<PdfMetadata & { filepath: string }> {
    ensurePdfDirectories();

    const pdfs: Array<PdfMetadata & { filepath: string }> = [];

    function scanCategory(categoryPath: string) {
        if (!fs.existsSync(categoryPath)) return;

        const files = fs.readdirSync(categoryPath);

        for (const file of files) {
            if (file.endsWith('.json')) {
                const metadataPath = path.join(categoryPath, file);
                const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));
                const pdfPath = metadataPath.replace('.json', '.pdf');

                if (fs.existsSync(pdfPath)) {
                    pdfs.push({
                        ...metadata,
                        filepath: pdfPath
                    });
                }
            }
        }
    }

    // Scan all categories
    Object.values(PdfCategory).forEach(category => {
        const categoryPath = path.join(FUTURE_PLAN_DIR, category);
        scanCategory(categoryPath);
    });

    return pdfs;
}

/**
 * Search PDFs by criteria
 */
export function searchPdfs(criteria: {
    category?: PdfCategory;
    tags?: string[];
    dateFrom?: Date;
    dateTo?: Date;
    searchTerm?: string;
}): Array<PdfMetadata & { filepath: string }> {
    const allPdfs = getAllPdfsFromFuturePlan();

    return allPdfs.filter(pdf => {
        if (criteria.category && pdf.category !== criteria.category) return false;

        if (criteria.tags && criteria.tags.length > 0) {
            const pdfTags = pdf.tags || [];
            if (!criteria.tags.some(tag => pdfTags.includes(tag))) return false;
        }

        if (criteria.dateFrom && new Date(pdf.createdAt) < criteria.dateFrom) return false;
        if (criteria.dateTo && new Date(pdf.createdAt) > criteria.dateTo) return false;

        if (criteria.searchTerm) {
            const term = criteria.searchTerm.toLowerCase();
            const matchesFilename = pdf.filename.toLowerCase().includes(term);
            const matchesDescription = pdf.description?.toLowerCase().includes(term);
            if (!matchesFilename && !matchesDescription) return false;
        }

        return true;
    });
}
