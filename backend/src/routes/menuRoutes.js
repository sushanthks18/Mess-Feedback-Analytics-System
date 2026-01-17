const express = require('express');
const {
    getMenuItems,
    getMenuItem,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
    uploadMenuImage
} = require('../controllers/menuController');
const { protect, owner } = require('../middleware/authMiddleware');

const router = express.Router();

// Public get for menu items
router.get('/', getMenuItems);
router.get('/:id', getMenuItem);

// Protected Owner Routes
router.post('/', protect, owner, createMenuItem);
router.put('/:id', protect, owner, updateMenuItem);
router.delete('/:id', protect, owner, deleteMenuItem);
router.post('/upload-image', protect, owner, uploadMenuImage);

module.exports = router;
