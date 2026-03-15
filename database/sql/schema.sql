-- ===========================================
-- MINI SPOTIFY - COMPLETE DATABASE SCHEMA
-- ===========================================

-- Create and use database
CREATE DATABASE IF NOT EXISTS mini_spotify;
USE mini_spotify;

-- ===========================================
-- TABLE 1: users (stores user accounts)
-- ===========================================
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===========================================
-- TABLE 2: songs (stores music metadata)
-- ===========================================
CREATE TABLE songs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    artist VARCHAR(100) NOT NULL,
    album VARCHAR(100),
    duration INT NOT NULL,
    song_url VARCHAR(255),
    cover_image VARCHAR(255),
    genre VARCHAR(50)
);

-- ===========================================
-- TABLE 3: playlists (user-created collections)
-- ===========================================
CREATE TABLE playlists (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ===========================================
-- TABLE 4: playlist_songs (connects playlists to songs)
-- ===========================================
CREATE TABLE playlist_songs (
    playlist_id INT NOT NULL,
    song_id INT NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (playlist_id, song_id),
    FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
    FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
);

-- ===========================================
-- SAMPLE DATA: Add some songs
-- ===========================================
INSERT INTO songs (title, artist, album, duration, genre) VALUES
('Blinding Lights', 'The Weeknd', 'After Hours', 200, 'Pop'),
('Shape of You', 'Ed Sheeran', '÷', 233, 'Pop'),
('Bohemian Rhapsody', 'Queen', 'A Night at the Opera', 354, 'Rock'),
('Dance Monkey', 'Tones and I', 'The Kids Are Coming', 209, 'Pop'),
('Believer', 'Imagine Dragons', 'Evolve', 204, 'Rock'),
('Someone Like You', 'Adele', '21', 285, 'Pop'),
('Hotel California', 'Eagles', 'Hotel California', 391, 'Rock'),
('Rolling in the Deep', 'Adele', '21', 228, 'Soul'),
('Smells Like Teen Spirit', 'Nirvana', 'Nevermind', 301, 'Grunge'),
('Uptown Funk', 'Mark Ronson ft. Bruno Mars', 'Uptown Special', 270, 'Funk');