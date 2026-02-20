
import { DataService } from '../services/dataService';
import type { Business, User } from '../types/models/types';

// State
let currentUser: User | null = null;
let allUsers: User[] = [];
let allBusinesses: Business[] = [];

// Init
async function initDashboard() {
    try {
        const userId = sessionStorage.getItem('currentUserId');

        if (!userId) {
            console.warn("No user found in session storage. Falling back to prototype.");
            currentUser = await DataService.getPrototypeUser('admin');
        } else {
            currentUser = await DataService.getUserById(parseInt(userId, 10)); // Fixed: Parse as number
        }

        if (!currentUser) return;

        updateUserInfo(currentUser);

        // Load Platform Data
        allUsers = await DataService.getAllUsers();
        allBusinesses = await DataService.getAllBusinesses();

        renderStats();
        renderRecentUsers();

        // Hide loader if any
        // (Assuming standard loader structure)

    } catch (e) {
        console.error(e);
    }
}

function updateUserInfo(user: User) {
    // Similar to other controllers
    console.log("Admin Logged In:", user.full_name);
}

function renderStats() {
    // Update Stats UI
    const totalUsersEl = document.getElementById('totalUsersCount');
    if (totalUsersEl) totalUsersEl.textContent = allUsers.length.toString();

    const totalBusinessesEl = document.getElementById('totalBusinessesCount');
    if (totalBusinessesEl) totalBusinessesEl.textContent = allBusinesses.length.toString();
}

function renderRecentUsers() {
    const list = document.getElementById('recentUsersList');
    if (!list) return;

    list.innerHTML = allUsers.slice(0, 5).map(u => `
        <div class="user-item">
            <div class="user-info">
                <strong>${u.full_name}</strong>
                <span>${u.role}</span>
            </div>
            <div class="user-date">${new Date(u.created_at).toLocaleDateString()}</div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', initDashboard);
