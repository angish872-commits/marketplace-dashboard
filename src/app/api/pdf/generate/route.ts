import { NextRequest, NextResponse } from 'next/server';
import { savePdfToFuturePlan, PdfCategory, PdfMetadata } from '@/utils/pdfManager';

/**
 * API Route: /api/pdf/generate
 * Generates PDFs and automatically saves them to future_plan
 */

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { type, data, metadata } = body;

        let pdfBuffer: Buffer;
        let category: PdfCategory;
        let pdfMetadata: PdfMetadata;

        switch (type) {
            case 'financial_report':
                pdfBuffer = await generateFinancialReportPdf(data);
                category = PdfCategory.FINANCIAL_REPORT;
                pdfMetadata = {
                    id: `financial_${Date.now()}`,
                    filename: `financial_report_${new Date().toISOString().split('T')[0]}.pdf`,
                    category,
                    createdAt: new Date(),
                    description: `Financial report for ${data.period || 'current period'}`,
                    tags: ['financial', 'report', data.period],
                    ...metadata
                };
                break;

            case 'invoice':
                pdfBuffer = await generateInvoicePdf(data);
                category = PdfCategory.INVOICE;
                pdfMetadata = {
                    id: `invoice_${data.invoiceId || Date.now()}`,
                    filename: `invoice_${data.invoiceId}.pdf`,
                    category,
                    createdAt: new Date(),
                    description: `Invoice for ${data.customerName}`,
                    tags: ['invoice', data.invoiceId],
                    relatedEntityId: data.invoiceId,
                    ...metadata
                };
                break;

            case 'booking_confirmation':
                pdfBuffer = await generateBookingConfirmationPdf(data);
                category = PdfCategory.BOOKING_CONFIRMATION;
                pdfMetadata = {
                    id: `booking_${data.bookingId || Date.now()}`,
                    filename: `booking_confirmation_${data.bookingId}.pdf`,
                    category,
                    createdAt: new Date(),
                    description: `Booking confirmation for ${data.customerName}`,
                    tags: ['booking', 'confirmation', data.bookingId],
                    relatedEntityId: data.bookingId,
                    ...metadata
                };
                break;

            default:
                return NextResponse.json(
                    { error: 'Invalid PDF type' },
                    { status: 400 }
                );
        }

        // Save to future_plan
        const filepath = await savePdfToFuturePlan(pdfBuffer, pdfMetadata);

        return NextResponse.json({
            success: true,
            message: 'PDF generated and saved to future_plan',
            filepath,
            metadata: pdfMetadata
        });

    } catch (error: any) {
        console.error('Error generating PDF:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to generate PDF' },
            { status: 500 }
        );
    }
}

/**
 * Generate Financial Report PDF
 */
async function generateFinancialReportPdf(data: any): Promise<Buffer> {
    // Using a simple PDF generation approach
    // In production, use libraries like pdfkit, jspdf, or puppeteer

    const PDFDocument = require('pdfkit');
    const chunks: Buffer[] = [];

    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();

        doc.on('data', (chunk: Buffer) => chunks.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        // Header
        doc.fontSize(24).text('Financial Report', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Period: ${data.period || 'Current'}`, { align: 'center' });
        doc.moveDown(2);

        // Revenue Section
        doc.fontSize(16).text('Revenue Summary');
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`Total Revenue: $${data.totalRevenue || '0.00'}`);
        doc.text(`Total Bookings: ${data.totalBookings || '0'}`);
        doc.text(`Average Transaction: $${data.avgTransaction || '0.00'}`);
        doc.moveDown(2);

        // Expenses Section
        doc.fontSize(16).text('Expenses');
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`Total Expenses: $${data.totalExpenses || '0.00'}`);
        doc.moveDown(2);

        // Net Profit
        doc.fontSize(16).text('Net Profit');
        doc.moveDown();
        doc.fontSize(14);
        const netProfit = (data.totalRevenue || 0) - (data.totalExpenses || 0);
        doc.text(`$${netProfit.toFixed(2)}`, { align: 'center' });

        // Footer
        doc.moveDown(3);
        doc.fontSize(10).text(`Generated on ${new Date().toLocaleString()}`, { align: 'center' });

        doc.end();
    });
}

/**
 * Generate Invoice PDF
 */
async function generateInvoicePdf(data: any): Promise<Buffer> {
    const PDFDocument = require('pdfkit');
    const chunks: Buffer[] = [];

    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();

        doc.on('data', (chunk: Buffer) => chunks.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        // Header
        doc.fontSize(24).text('INVOICE', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Invoice #: ${data.invoiceId}`, { align: 'right' });
        doc.text(`Date: ${new Date().toLocaleDateString()}`, { align: 'right' });
        doc.moveDown(2);

        // Customer Info
        doc.fontSize(14).text('Bill To:');
        doc.fontSize(12).text(data.customerName || 'Customer');
        doc.text(data.customerEmail || '');
        doc.moveDown(2);

        // Items
        doc.fontSize(14).text('Items:');
        doc.moveDown();

        if (data.items && data.items.length > 0) {
            data.items.forEach((item: any) => {
                doc.fontSize(12).text(`${item.description}: $${item.amount}`);
            });
        }

        doc.moveDown(2);

        // Total
        doc.fontSize(16).text(`Total: $${data.total || '0.00'}`, { align: 'right' });

        doc.end();
    });
}

/**
 * Generate Booking Confirmation PDF
 */
async function generateBookingConfirmationPdf(data: any): Promise<Buffer> {
    const PDFDocument = require('pdfkit');
    const chunks: Buffer[] = [];

    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();

        doc.on('data', (chunk: Buffer) => chunks.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        // Header
        doc.fontSize(24).text('Booking Confirmation', { align: 'center' });
        doc.moveDown(2);

        // Booking Details
        doc.fontSize(14).text('Booking Details:');
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`Booking ID: ${data.bookingId}`);
        doc.text(`Customer: ${data.customerName}`);
        doc.text(`Service: ${data.serviceName}`);
        doc.text(`Date: ${data.date}`);
        doc.text(`Time: ${data.time}`);
        doc.text(`Price: $${data.price}`);
        doc.moveDown(2);

        // Footer
        doc.fontSize(10).text('Thank you for your booking!', { align: 'center' });
        doc.text(`Generated on ${new Date().toLocaleString()}`, { align: 'center' });

        doc.end();
    });
}
