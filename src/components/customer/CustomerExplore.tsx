import React from 'react';
import { Search, MapPin, Star, Heart } from 'lucide-react';
import styles from './CustomerExplore.module.css';
import clsx from 'clsx';

import { useCustomerExplore } from './CustomerExplore.logic';
import Link from 'next/link';

export const CustomerExplore = () => {
    const { businesses, isLoading, error } = useCustomerExplore();


    const categories = ['All', 'Beauty Salon', 'Spa', 'Barbershop', 'Massage', 'Nails'];

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.container}>
                <div className="text-center text-red-500 p-4">
                    Error loading businesses: {error}
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Hero Section */}
            <div className={styles.heroSection}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Discover Amazing Services</h1>
                    <p className={styles.heroSubtitle}>Find and book the best local businesses near you</p>

                    {/* Search Bar */}
                    <div className={styles.searchWrapper}>
                        <Search className={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search for services, businesses..."
                            className={styles.searchInput}
                        />
                    </div>
                </div>
            </div>

            {/* Category Filters */}
            <div className={styles.categoryFilter}>
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={clsx(
                            styles.categoryBtn,
                            cat === 'All' ? styles.categoryBtnActive : styles.categoryBtnInactive
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Results Header */}
            <div className={styles.resultsHeader}>
                <p className={styles.resultsCount}>Found <span className={styles.countValue}>{businesses.length}</span> businesses</p>
                <select className={styles.sortSelect}>
                    <option>Most Popular</option>
                    <option>Highest Rated</option>
                    <option>Nearest</option>
                    <option>Price: Low to High</option>
                </select>
            </div>

            {/* Business Cards Grid */}
            <div className={styles.businessGrid}>
                {businesses.map((business) => (
                    <div key={business.id} className={styles.businessCard}>
                        {/* Image */}
                        <div className={styles.cardImage} style={{ backgroundImage: `url(${business.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                            <div className={styles.cardHeader}>
                                <span
                                    className={clsx(
                                        styles.statusBadge,
                                        business.status === 'open' ? styles.statusOpen : styles.statusClosed
                                    )}
                                >
                                    {business.status === 'open' ? '● Open Now' : '● Closed'}
                                </span>
                                <button className={styles.favoriteBtn}>
                                    <Heart size={16} color="white" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className={styles.cardContent}>
                            <Link href={`/shop/${business.id}`} className="hover:text-primary transition-colors">
                                <h3 className={styles.businessName}>{business.name}</h3>
                            </Link>
                            <p className={styles.businessCategory}>{business.category}</p>

                            <div className={styles.businessMeta}>
                                <div className={styles.ratingWrapper}>
                                    <Star size={14} className={styles.starIcon} />
                                    <span className={styles.ratingValue}>{business.rating}</span>
                                    <span className={styles.reviewsCount}>({business.reviews})</span>
                                </div>
                                <div className={styles.metaItem}>
                                    <MapPin size={14} />
                                    <span>{business.distance}</span>
                                </div>
                                <span className={styles.priceLevel}>{business.price}</span>
                            </div>

                            <div className={styles.cardActions}>
                                <Link href={`/shop/${business.id}`} className={styles.bookBtn}>
                                    Book Now
                                </Link>
                                <Link href={`/shop/${business.id}`} className={styles.viewBtn}>
                                    View
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
