// ===========================================
// MINI SPOTIFY - WORKING VERSION
// ===========================================

const API_URL = 'http://localhost:3000/api';

// ===========================================
// DOM Elements
// ===========================================
const authSection = document.getElementById('auth-section');
const appSection = document.getElementById('app-section');
const songsGrid = document.getElementById('songs-grid');

// ===========================================
// Force hide login and show app immediately
// ===========================================
window.onload = function() {
    console.log('Window loaded - forcing app to show');
    
    // Hide login, show app
    if (authSection) authSection.style.display = 'none';
    if (appSection) appSection.style.display = 'grid';
    
    // Load songs
    loadSongs();
};

// ===========================================
// Load songs from backend
// ===========================================
async function loadSongs() {
    console.log('Loading songs from API...');
    
    if (!songsGrid) {
        console.error('songs-grid not found!');
        return;
    }
    
    songsGrid.innerHTML = '<div class="loading">Loading songs...</div>';
    
    try {
        const response = await fetch(`${API_URL}/songs`);
        const data = await response.json();
        console.log('Songs received:', data);
        
        if (data.success && data.data.length > 0) {
            displaySongs(data.data);
        } else {
            songsGrid.innerHTML = '<div class="loading">No songs found</div>';
        }
    } catch (error) {
        console.error('Error loading songs:', error);
        songsGrid.innerHTML = '<div class="loading">Error: Make sure backend is running on port 3000</div>';
    }
}

// ===========================================
// Display songs in grid
// ===========================================
function displaySongs(songs) {
    songsGrid.innerHTML = '';
    
    songs.forEach(song => {
        const card = document.createElement('div');
        card.className = 'song-card';
        
        const firstLetter = song.title.charAt(0).toUpperCase();
        const coverImage = `https://via.placeholder.com/180/1DB954/ffffff?text=${firstLetter}`;
        
        card.innerHTML = `
            <img src="${coverImage}" alt="${song.title}">
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
        `;
        
        songsGrid.appendChild(card);
    });
}