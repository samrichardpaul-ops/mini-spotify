// backend/routes/songRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all songs
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM songs ORDER BY id');
        res.json({
            success: true,
            count: rows.length,
            data: rows
        });
    } catch (error) {
        console.error('Error fetching songs:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to fetch songs' 
        });
    }
});

// GET song by ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM songs WHERE id = ?',
            [req.params.id]
        );
        
        if (rows.length === 0) {
            return res.status(404).json({ 
                success: false, 
                error: 'Song not found' 
            });
        }
        
        res.json({
            success: true,
            data: rows[0]
        });
    } catch (error) {
        console.error('Error fetching song:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to fetch song' 
        });
    }
});

// GET search songs
router.get('/search', async (req, res) => {
    try {
        const searchTerm = req.query.q;
        
        if (!searchTerm) {
            return res.status(400).json({ 
                success: false, 
                error: 'Search term (q) is required' 
            });
        }
        
        const [rows] = await db.query(
            'SELECT * FROM songs WHERE title LIKE ? OR artist LIKE ?',
            [`%${searchTerm}%`, `%${searchTerm}%`]
        );
        
        res.json({
            success: true,
            count: rows.length,
            data: rows
        });
    } catch (error) {
        console.error('Error searching songs:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Search failed' 
        });
    }
});

module.exports = router;