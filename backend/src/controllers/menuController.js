const asyncHandler = require('express-async-handler');

const MenuItem = require('../models/MenuItem');

const getMenuItems = asyncHandler(async (req, res) => {
    const items = await MenuItem.find({}).sort({ createdAt: -1 });
    res.json(items);
});
const getMenuItem = asyncHandler(async (req, res) => res.json({}));
const createMenuItem = asyncHandler(async (req, res) => {
    const { name, category, isVeg, imageUrl, description, availableFor, isActive } = req.body;

    // Check if item exists
    const itemExists = await MenuItem.findOne({ name });
    if (itemExists) {
        res.status(400);
        throw new Error('Menu item already exists');
    }

    const menuItem = await MenuItem.create({
        name,
        category,
        isVeg,
        imageUrl: imageUrl || '', // optional
        description,
        availableFor: availableFor || [],
        isActive: isActive !== undefined ? isActive : true
    });

    res.status(201).json(menuItem);
});

const updateMenuItem = asyncHandler(async (req, res) => {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
        menuItem.name = req.body.name || menuItem.name;
        menuItem.category = req.body.category || menuItem.category;
        if (req.body.isVeg !== undefined) menuItem.isVeg = req.body.isVeg;
        menuItem.imageUrl = req.body.imageUrl || menuItem.imageUrl;
        menuItem.description = req.body.description || menuItem.description;
        if (req.body.availableFor) menuItem.availableFor = req.body.availableFor;
        if (req.body.isActive !== undefined) menuItem.isActive = req.body.isActive;

        const updatedMenuItem = await menuItem.save();
        res.json(updatedMenuItem);
    } else {
        res.status(404);
        throw new Error('Menu item not found');
    }
});

const deleteMenuItem = asyncHandler(async (req, res) => {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
        await menuItem.deleteOne();
        res.json({ message: 'Menu item removed' });
    } else {
        res.status(404);
        throw new Error('Menu item not found');
    }
});
const uploadMenuImage = asyncHandler(async (req, res) => res.json({ url: "http://example.com" }));

module.exports = {
    getMenuItems,
    getMenuItem,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
    uploadMenuImage
};
