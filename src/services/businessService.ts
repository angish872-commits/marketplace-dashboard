
import { DataService } from '../services/dataService';
import type { Booking, Business, User } from '../types/models/types';

// Global Chart
declare const Chart: any;

// State
let currentUser: User | null = null;
let currentBusiness: Business | null = null;
let businessBookings: Booking[] = [];

// Init
async function initDashboard() {
    try {
        const userId = sessionStorage.getItem('currentUserId');

        if (!userId) {
            console.warn("No user found in session storage. Falling back to prototype.");
            currentUser = await DataService.getPrototypeUser('business');
        } else {
            currentUser = await DataService.getUserById(parseInt(userId, 10)); // Fixed: Parse as number
        }

        if (!currentUser) return;

        updateUserInfo(currentUser);

        // Get Business
        currentBusiness = await DataService.getBusinessByOwner(currentUser.user_id);
        if (!currentBusiness) {
            // Create if first time
            currentBusiness = await DataService.createBusiness(currentUser.user_id);
        }

        if (currentBusiness) {
            updateBusinessInfo(currentBusiness);
            loadStats(currentBusiness.business_id);
            loadBookings(currentBusiness.business_id);
            initCharts();
        }

        // Hide overlay if present
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.style.display = 'none';

    } catch (e) {
        console.error(e);
    }
}

function updateUserInfo(user: User) {
    const nameEl = document.getElementById('userName');
    if (nameEl) nameEl.textContent = user.full_name;
}

function updateBusinessInfo(business: Business) {
    const nameEl = document.getElementById('businessNameDisplay');
    if (nameEl) nameEl.textContent = business.business_name;

    const emailEl = document.getElementById('businessEmail');
    if (emailEl) emailEl.textContent = currentUser?.email || '';
}

async function loadStats(businessId: number) {
    const stats = await DataService.getBusinessStats(businessId);

    // Update Stats UI
    const todayBookingsEl = document.getElementById('statTodayBookings');
    if (todayBookingsEl) todayBookingsEl.textContent = stats.total_bookings?.toString() || '0';

    const revenueEl = document.getElementById('statTodayRevenue');
    if (revenueEl) revenueEl.textContent = `रू ${stats.revenue || 0}`;

    // Sidebar Stats
    const sidebarToday = document.getElementById('sidebarTodayCount');
    if (sidebarToday) sidebarToday.textContent = stats.total_bookings?.toString() || '0';
}

async function loadBookings(businessId: number) {
    businessBookings = await DataService.getBusinessBookings(businessId);
    renderBookingsTable(businessBookings);

    // Update Upcoming Count
    const upcomingCount = businessBookings.filter(b => b.status === 'confirmed').length;
    const upcomingEl = document.getElementById('sidebarUpcomingCount');
    if (upcomingEl) upcomingEl.textContent = upcomingCount.toString();
}

function renderBookingsTable(bookings: Booking[]) {
    const list = document.getElementById('bookingsList');
    if (!list) return;

    if (bookings.length === 0) {
        list.innerHTML = '<div class="empty-state">No bookings yet.</div>';
        return;
    }

    // Simplified list rendering for prototype
    list.innerHTML = `<table class="bookings-table">
        <thead>
            <tr>
                <th>Date</th>
                <th>Customer</th>
                <th>Service</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            ${bookings.map(b => `
                <tr>
                    <td>${new Date(b.created_at).toLocaleDateString()}</td>
                    <td>${(b as any).users?.full_name || 'N/A'}</td>
                    <td>${(b as any).services?.name || 'Service'}</td>
                    <td><span class="badge ${b.status}">${b.status}</span></td>
                </tr>
            `).join('')}
        </tbody>
    </table>`;
}

async function initCharts() {
    // Prototype: Mock Chart Data
    const ctxRevenue = document.getElementById('revenueChart') as HTMLCanvasElement;
    if (ctxRevenue && typeof Chart !== 'undefined') {
        new Chart(ctxRevenue, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Revenue',
                    data: [1200, 1900, 3000, 5000, 2300, 3400, 4500],
                    borderColor: '#7c3aed',
                    tension: 0.4
                }]
            }
        });
    }
}

// Global Window Bindings
(window as any).toggleNotifications = () => {
    // alert("Notifications");
};

// Listeners
document.addEventListener('DOMContentLoaded', initDashboard);

// Handle Navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        item.classList.add('active');

        const sectionId = item.getAttribute('data-section');
        document.querySelectorAll('.dashboard-section').forEach(el => el.classList.add('hidden'));
        document.getElementById(`${sectionId}Section`)?.classList.remove('hidden');
    });
});
