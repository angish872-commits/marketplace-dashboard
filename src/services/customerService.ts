
import { DataService } from '../services/dataService';
import type { Booking, User } from '../types/models/types';

// Global State
let currentUser: User | null = null;
let currentBookings: Booking[] = [];

// Initialize Dashboard
async function initDashboard() {
    try {
        // 1. Get user ID from session storage
        const userId = sessionStorage.getItem('currentUserId');

        if (!userId) {
            console.warn("No user found in session storage. Falling back to prototype.");
            currentUser = await DataService.getPrototypeUser('customer');
        } else {
            currentUser = await DataService.getUserById(parseInt(userId, 10)); // Fixed: Parse as number
        }

        if (currentUser) {
            updateUIWithUser(currentUser);
            loadBookings(currentUser.user_id);
            loadInsights();
        }

        // Remove Loader
        const loader = document.getElementById('global-loader');
        const appContainer = document.querySelector('.app-container') as HTMLElement;

        if (loader && appContainer) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                appContainer.style.opacity = '1';
            }, 500);
        }

    } catch (error) {
        console.error("Dashboard Init Error:", error);
    }
}

function updateUIWithUser(user: User) {
    // Update Welcome Message
    const welcomeMsg = document.getElementById('welcomeMessage');
    if (welcomeMsg) welcomeMsg.textContent = `Welcome back, ${user.full_name.split(' ')[0]}! 👋`;

    // Update Sidebar User Info
    const sidebarName = document.getElementById('userName');
    if (sidebarName) sidebarName.textContent = user.full_name;

    const sidebarEmail = document.getElementById('userEmail');
    if (sidebarEmail) sidebarEmail.textContent = user.email;

    const userAvatar = document.getElementById('userAvatar');
    if (userAvatar) {
        // Get initials
        const initials = user.full_name.split(' ').map((n: string) => n[0]).join('').toUpperCase();
        userAvatar.textContent = initials;
    }
}

async function loadBookings(userId: number) {
    const listContainer = document.getElementById('bookings-list-container');
    if (!listContainer) return;

    listContainer.innerHTML = '<div class="loading-state"><i class="fas fa-spinner fa-spin"></i> Loading bookings...</div>';

    currentBookings = await DataService.getCustomerBookings(userId);

    renderBookings(currentBookings);

    // Update Stats
    const totalBookingsEl = document.querySelector('.stats-tile h3');
    if (totalBookingsEl) totalBookingsEl.textContent = currentBookings.length.toString();
}

function renderBookings(bookings: Booking[]) {
    const listContainer = document.getElementById('bookings-list-container');
    if (!listContainer) return;

    if (bookings.length === 0) {
        listContainer.innerHTML = '<div class="empty-state">No bookings found. Time to explore!</div>';
        return;
    }

    listContainer.innerHTML = bookings.map(booking => `
        <div class="booking-card">
            <div class="booking-info">
                <h3>${(booking as any).businesses?.business_name || 'Business Name'}</h3>
                <p>${(booking as any).services?.name || 'Service'} • $${(booking as any).services?.price || '0'}</p>
                <span class="status-badge ${booking.status}">${booking.status}</span>
            </div>
            <div class="booking-date">
                ${new Date(booking.created_at).toLocaleDateString()}
            </div>
        </div>
    `).join('');
}

async function loadInsights() {
    // Placeholder logic for prototype
    const grid = document.getElementById('insights-grid');
    if (!grid) return;

    const insights = [
        { icon: 'fa-wallet', value: '$120', label: 'Saved this month' },
        { icon: 'fa-fire', value: '3', label: 'Streak days' },
        { icon: 'fa-star', value: '4.9', label: 'Average Rating' }
    ];

    grid.innerHTML = insights.map(i => `
        <div class="insight-card">
            <div class="insight-icon"><i class="fas ${i.icon}"></i></div>
            <div class="insight-value">${i.value}</div>
            <div class="insight-label">${i.label}</div>
        </div>
    `).join('');
}


// --- Global Window Bindings ---

(window as any).toggleNotifications = () => {
    const panel = document.getElementById('notifications-panel');
    if (panel) panel.classList.toggle('active');
};

(window as any).quickBookAgain = () => {
    alert("Re-booking feature coming soon!");
};

(window as any).exploreNearby = () => {
    window.location.hash = '#explore';
    document.getElementById('home-view')?.classList.add('hidden');
    document.getElementById('explore-view')?.classList.remove('hidden');
};

(window as any).viewHistory = () => {
    window.location.hash = '#bookings';
};

(window as any).filterBookings = (filterType: string) => {
    if (filterType === 'upcoming') {
        const filtered = currentBookings.filter(b => b.status === 'confirmed' || b.status === 'pending');
        renderBookings(filtered);
    } else if (filterType === 'past') {
        const filtered = currentBookings.filter(b => b.status === 'completed');
        renderBookings(filtered);
    } else if (filterType === 'cancelled') {
        const filtered = currentBookings.filter(b => b.status === 'cancelled');
        renderBookings(filtered);
    }

    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
};

document.addEventListener('DOMContentLoaded', initDashboard);

window.addEventListener('hashchange', () => {
    const view = window.location.hash.replace('#', '') || 'home';
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
    document.getElementById(`${view}-view`)?.classList.remove('hidden');
    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
    document.querySelector(`.nav-link[href="#${view}"]`)?.classList.add('active');
});

if (window.location.hash) {
    const view = window.location.hash.replace('#', '');
    document.getElementById(`${view}-view`)?.classList.remove('hidden');
    document.getElementById('home-view')?.classList.add('hidden');
}
