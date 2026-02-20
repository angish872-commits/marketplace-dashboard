
import React, { useState } from 'react';
import { Plus, DollarSign, Clock, Star, MoreVertical, Edit, Trash2, X, Upload, MonitorPlay } from 'lucide-react';
import styles from './BusinessServices.module.css';
import { Button } from '@/components/common/Button';
import clsx from 'clsx';
import { useBusinessServices, Service } from './BusinessServices.logic';

// Mock Business ID for now - should come from context/auth
const BUSINESS_ID = 1;

export const BusinessServices = () => {
    const { services, isLoading, error, addService, uploadServiceImage, deleteService } = useBusinessServices(BUSINESS_ID);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        duration: '',
        demo_url: '',
    });
    const [selectedImages, setSelectedImages] = useState<File[]>([]);
    const [previewUrls, setPreviewUrls] = useState<string[]>([]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            // Limit to 9 images total
            const totalImages = selectedImages.length + files.length;
            if (totalImages > 9) {
                alert('You can only upload up to 9 images.');
                return;
            }

            setSelectedImages(prev => [...prev, ...files]);

            // Create preview URLs
            const newPreviewUrls = files.map(file => URL.createObjectURL(file));
            setPreviewUrls(prev => [...prev, ...newPreviewUrls]);
        }
    };

    const removeImage = (index: number) => {
        setSelectedImages(prev => prev.filter((_, i) => i !== index));
        setPreviewUrls(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const imageUrls: string[] = [];

            // Upload images first
            for (const file of selectedImages) {
                const result = await uploadServiceImage(file);
                if (result.success && result.url) {
                    imageUrls.push(result.url);
                }
            }

            const serviceData = {
                name: formData.name,
                category: formData.category,
                price: parseFloat(formData.price),
                duration_minutes: parseInt(formData.duration),
                buffer_time_minutes: 0, // Default for now
                demo_url: formData.demo_url,
                image_urls: imageUrls,
            };

            const result = await addService(serviceData);

            if (result.success) {
                setIsModalOpen(false);
                resetForm();
            } else {
                alert('Failed to add service: ' + result.error);
            }
        } catch (err) {
            console.error('Submit error:', err);
            alert('An error occurred while adding the service.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            category: '',
            price: '',
            duration: '',
            demo_url: '',
        });
        setSelectedImages([]);
        setPreviewUrls([]);
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this service?')) {
            await deleteService(id);
        }
    }

    if (isLoading) return <div className="text-white">Loading services...</div>;
    if (error) return <div className="text-red-500">Error: {error}</div>;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Services</h1>
                    <p className={styles.subtitle}>Manage your service offerings</p>
                </div>
                <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setIsModalOpen(true)}>
                    Add Service
                </Button>
            </div>

            {/* Services Grid */}
            <div className={styles.servicesGrid}>
                {services.map((service) => (
                    <div key={service.service_id} className={styles.serviceCard}>
                        <div>
                            <div className={styles.cardHeader}>
                                <div>
                                    <h3 className={styles.serviceName}>{service.name}</h3>
                                    <span className={styles.serviceCategory}>{service.category || 'General'}</span>
                                </div>
                                <button className={styles.moreBtn}>
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            {service.image_urls && service.image_urls.length > 0 && (
                                <div className={styles.cardImages}>
                                    {service.image_urls.map((url, idx) => (
                                        <img key={idx} src={url} alt={`${service.name} ${idx + 1}`} className={styles.cardImage} />
                                    ))}
                                </div>
                            )}

                            <div className={styles.statsGrid}>
                                <div className={styles.statItem}>
                                    <div className={clsx(styles.statIcon, styles.priceIcon)}>
                                        <DollarSign size={16} />
                                    </div>
                                    <div>
                                        <span className={styles.statLabel}>Price</span>
                                        <span className={styles.statValue}>${service.price}</span>
                                    </div>
                                </div>
                                <div className={styles.statItem}>
                                    <div className={clsx(styles.statIcon, styles.durationIcon)}>
                                        <Clock size={16} />
                                    </div>
                                    <div>
                                        <span className={styles.statLabel}>Duration</span>
                                        <span className={styles.statValue}>{service.duration_minutes} min</span>
                                    </div>
                                </div>
                                {service.demo_url && (
                                    <div className={styles.statItem} style={{ gridColumn: 'span 2' }}>
                                        <div className={clsx(styles.statIcon, styles.demoIcon)}>
                                            <MonitorPlay size={16} />
                                        </div>
                                        <div>
                                            <span className={styles.statLabel}>Demo Video</span>
                                            <a href={service.demo_url} target="_blank" rel="noopener noreferrer" className={styles.statLink}>
                                                Watch Demo
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className={styles.cardFooter}>
                            <div className={styles.rating}>
                                {service.rating ? (
                                    <>
                                        <Star size={14} className={styles.starIcon} />
                                        <span className={styles.ratingValue}>{service.rating}</span>
                                        <span className={styles.bookingsCount}>({service.bookings || 0} bookings)</span>
                                    </>
                                ) : (
                                    <span className={styles.bookingsCount}>New</span>
                                )}
                            </div>
                            <div className={styles.actions}>
                                <button className={styles.actionBtn}>
                                    <Edit size={16} />
                                </button>
                                <button className={clsx(styles.actionBtn, styles.deleteBtn)} onClick={() => handleDelete(service.service_id)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Service Modal */}
            {isModalOpen && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.modalTitle}>Add New Service</h2>
                            <button className={styles.closeBtn} onClick={() => setIsModalOpen(false)}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Service Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className={styles.input}
                                    required
                                    placeholder="e.g. Luxury Facial"
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Category</label>
                                <input
                                    type="text"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                    className={styles.input}
                                    placeholder="e.g. Skincare"
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Price ($)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        className={styles.input}
                                        required
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Duration (min)</label>
                                    <input
                                        type="number"
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleInputChange}
                                        className={styles.input}
                                        required
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Demo URL</label>
                                <input
                                    type="url"
                                    name="demo_url"
                                    value={formData.demo_url}
                                    onChange={handleInputChange}
                                    className={styles.input}
                                    placeholder="https://youtube.com/..."
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Images (Max 9)</label>
                                <label className={styles.imageUpload}>
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleImageSelect}
                                        style={{ display: 'none' }}
                                    />
                                    <Upload className={styles.uploadIcon} size={32} />
                                    <div className={styles.uploadText}>Click to upload images</div>
                                    <div className={styles.uploadSubtext}>{selectedImages.length} / 9 images selected</div>
                                </label>

                                {previewUrls.length > 0 && (
                                    <div className={styles.imageGrid}>
                                        {previewUrls.map((url, idx) => (
                                            <div key={idx} className={styles.imagePreview}>
                                                <img src={url} alt="Preview" className={styles.previewImg} />
                                                <button
                                                    type="button"
                                                    className={styles.removeImageBtn}
                                                    onClick={() => removeImage(idx)}
                                                >
                                                    <X size={12} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className={styles.modalActions}>
                                <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary" isLoading={isSubmitting}>
                                    Create Service
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
