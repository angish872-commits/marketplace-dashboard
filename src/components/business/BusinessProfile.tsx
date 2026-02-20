import React, { useState, useEffect } from 'react';
import { Upload, Save, MapPin, Clock, Globe, Mail, Phone, Building, Image as ImageIcon, X, Eye } from 'lucide-react';
import styles from './BusinessProfile.module.css';
import { useBusinessProfile, Business } from './BusinessProfile.logic';
import clsx from 'clsx';
import { Button } from '@/components/common/Button';
import Link from 'next/link';

// Mock Business ID for now - should match the one used elsewhere or come from context
const BUSINESS_ID = 1;

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export const BusinessProfile = () => {
    const {
        business,
        isLoading,
        error,
        updateBusiness,
        uploadLogo,
        uploadCover,
        uploadPortfolioImage,
        removePortfolioImage
    } = useBusinessProfile(BUSINESS_ID);

    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState<Partial<Business>>({});
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null);

    // Initialize form data when business data loads
    useEffect(() => {
        if (business) {
            setFormData({
                business_name: business.business_name || '',
                description: business.description || '',
                category: business.category || '',
                phone: business.phone || '',
                email: business.email || '',
                website: business.website || '',
                address: business.address || '',
                business_hours: business.business_hours || getDefaultHours(),
            });
            setPreviewUrl(business.logo_url);
            setCoverPreviewUrl(business.cover_url);
        }
    }, [business]);

    const getDefaultHours = () => {
        const hours: any = {};
        DAYS.forEach(day => {
            hours[day] = { open: '09:00', close: '17:00', closed: day === 'sunday' };
        });
        return hours;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleHoursChange = (day: string, field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            business_hours: {
                ...prev.business_hours,
                [day]: {
                    ...prev.business_hours?.[day],
                    [field]: value
                }
            }
        }));
    };

    const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setLogoFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleCoverSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setCoverPreviewUrl(URL.createObjectURL(file));

            // Upload immediately for better UX on large files
            try {
                const result = await uploadCover(file);
                if (!result.success) alert('Failed to upload cover photo');
            } catch (err) {
                console.error(err);
                alert('Failed to upload cover photo');
            }
        }
    };

    const handlePortfolioSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            for (const file of files) {
                try {
                    await uploadPortfolioImage(file);
                } catch (err) {
                    console.error('Failed to upload portfolio image', err);
                }
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            // Upload logo if changed
            if (logoFile) {
                const uploadResult = await uploadLogo(logoFile);
                if (!uploadResult.success) {
                    alert('Failed to upload logo');
                    setIsSaving(false);
                    return;
                }
            }

            // Update other fields
            const result = await updateBusiness(formData);
            if (result.success) {
                alert('Profile updated successfully!');
            } else {
                alert('Failed to update profile: ' + result.error);
            }
        } catch (err) {
            console.error('Error saving profile:', err);
            alert('An error occurred while saving.');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <div className={styles.loading}>Loading profile...</div>;
    if (error) return <div className={styles.error}>Error: {error}</div>;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Business Profile</h1>
                    <p className={styles.subtitle}>Manage your business information and branding</p>
                </div>
                <Link href={`/shop/${BUSINESS_ID}`} target="_blank" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors border border-gray-700">
                    <Eye size={20} />
                    View Live Shop
                </Link>
            </div>

            <form onSubmit={handleSubmit} className={styles.formGrid}>
                {/* Left Column: Logo & Branding */}
                <div className={styles.logoSection}>
                    {/* Logo Upload */}
                    <div className="mb-8">
                        <label className={styles.label}>Logo</label>
                        <div className={styles.logoPreview}>
                            {previewUrl ? (
                                <img src={previewUrl} alt="Business Logo" className={styles.logoImage} />
                            ) : (
                                <div className={styles.placeholderIcon}>
                                    <Upload size={48} />
                                </div>
                            )}
                        </div>
                        <label className={styles.uploadButton}>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleLogoSelect}
                                className={styles.fileInput}
                            />
                            <span className={styles.uploadBtnText}>
                                Change Logo
                            </span>
                        </label>
                    </div>

                    {/* Cover Photo Upload */}
                    <div className="mb-8">
                        <label className={styles.label}>Cover Photo</label>
                        <div className={styles.coverPreview} style={{
                            height: '150px',
                            borderRadius: '0.75rem',
                            overflow: 'hidden',
                            background: '#1e293b',
                            position: 'relative',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            {coverPreviewUrl ? (
                                <img src={coverPreviewUrl} alt="Cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500">
                                    <ImageIcon size={32} />
                                </div>
                            )}
                            <label className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                                <span className="text-white font-medium flex items-center gap-2">
                                    <Upload size={16} /> Update Cover
                                </span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleCoverSelect}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    </div>
                </div>

                {/* Right Column: Main Form */}
                <div className={styles.mainForm}>
                    {/* Basic Info */}
                    <div className={styles.sectionTitle}>Basic Information</div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Business Name</label>
                        <input
                            type="text"
                            name="business_name"
                            value={formData.business_name || ''}
                            onChange={handleInputChange}
                            className={styles.input}
                            placeholder="e.g. Luxe Hair Studio"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Category</label>
                        <input
                            type="text"
                            name="category"
                            value={formData.category || ''}
                            onChange={handleInputChange}
                            className={styles.input}
                            placeholder="e.g. Beauty Salon"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Description</label>
                        <textarea
                            name="description"
                            value={formData.description || ''}
                            onChange={handleInputChange}
                            className={styles.textarea}
                            placeholder="Tell customers about your business..."
                        />
                    </div>

                    {/* Portfolio */}
                    <div className={styles.sectionTitle}>Portfolio Gallery</div>
                    <div className="mb-8">
                        <div className="grid grid-cols-4 gap-4 mb-4">
                            {business?.portfolio_urls?.map((url, index) => (
                                <div key={index} className="relative aspect-square rounded-lg overflow-hidden group border border-gray-700">
                                    <img src={url} alt={`Portfolio ${index}`} className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removePortfolioImage(url)}
                                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                            <label className="aspect-square rounded-lg border-2 border-dashed border-gray-700 hover:border-primary hover:bg-primary/5 flex flex-col items-center justify-center cursor-pointer transition-colors">
                                <Upload size={24} className="text-gray-400 mb-2" />
                                <span className="text-sm text-gray-400">Add Photos</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handlePortfolioSelect}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.sectionTitle}>Contact & Location</div>

                    <div className={styles.row}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Phone</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone || ''}
                                onChange={handleInputChange}
                                className={styles.input}
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email || ''}
                                onChange={handleInputChange}
                                className={styles.input}
                                placeholder="contact@business.com"
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Website</label>
                        <input
                            type="url"
                            name="website"
                            value={formData.website || ''}
                            onChange={handleInputChange}
                            className={styles.input}
                            placeholder="https://"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Address</label>
                        <input
                            type="text"
                            name="address"
                            value={formData.address || ''}
                            onChange={handleInputChange}
                            className={styles.input}
                            placeholder="123 Main St, City, Country"
                        />
                    </div>

                    {/* Business Hours */}
                    <div className={styles.sectionTitle}>Business Hours</div>
                    <div className={styles.hoursGrid}>
                        {DAYS.map(day => {
                            const hours = formData.business_hours?.[day] || { open: '09:00', close: '17:00', closed: false };
                            return (
                                <div key={day} className={styles.dayRow}>
                                    <span className={styles.dayLabel}>{day}</span>
                                    <div className={styles.timeInputs}>
                                        {!hours.closed ? (
                                            <>
                                                <input
                                                    type="time"
                                                    value={hours.open}
                                                    onChange={(e) => handleHoursChange(day, 'open', e.target.value)}
                                                    className={styles.timeInput}
                                                />
                                                <span>to</span>
                                                <input
                                                    type="time"
                                                    value={hours.close}
                                                    onChange={(e) => handleHoursChange(day, 'close', e.target.value)}
                                                    className={styles.timeInput}
                                                />
                                            </>
                                        ) : (
                                            <span className={styles.closedBadge}>Closed</span>
                                        )}
                                    </div>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={hours.closed}
                                            onChange={(e) => handleHoursChange(day, 'closed', e.target.checked)}
                                        />
                                        <span className="text-sm text-gray-400">Closed</span>
                                    </label>
                                </div>
                            );
                        })}
                    </div>

                    <div className={styles.actions}>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className={styles.saveButton}
                        >
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};
