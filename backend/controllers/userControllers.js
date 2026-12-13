const users = require('../models/userModels');

// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: "All users fetched successfully",
            data: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get user by id
exports.getAllUsersbyId = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const user = users.find(u => u.id === id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
                error: "No user found with the given id"
            });
        }

        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Create a new user
exports.createUser = async (req, res) => {
    try {
        const { name, age, email, location } = req.body;

        if (!name || age === undefined || age === null || age === "" || !email || !location) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
                error: "Please enter name, age, email and location"
            });
        }

        const nextId = users.length > 0
            ? Math.max(...users.map(u => u.id)) + 1
            : 1;

        const newUser = {
            id: nextId,
            name: String(name).trim(),
            age: Number(age),
            email: String(email).trim(),
            location: String(location).trim()
        };

        users.push(newUser);

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newUser
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Full update (PUT) user by id
exports.updateUserbyId = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userIndex = users.findIndex(u => u.id === id);

        if (userIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "User not found",
                error: "No user found with the given id"
            });
        }

        const { name, age, email, location } = req.body;
        if (!name || age === undefined || age === null || age === "" || !email || !location) {
            return res.status(400).json({
                success: false,
                message: "All fields are required for PUT update",
                error: "Please provide name, age, email and location"
            });
        }

        users[userIndex] = {
            id: users[userIndex].id,
            name: String(name).trim(),
            age: Number(age),
            email: String(email).trim(),
            location: String(location).trim()
        };

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: users[userIndex]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Partial update (PATCH) user by id
exports.patchUserbyId = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const user = users.find(u => u.id === id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
                error: "No user found with the given id"
            });
        }

        const { id: _ignoredId, ...updates } = req.body;
        if (updates.age !== undefined) {
            updates.age = Number(updates.age);
        }

        Object.assign(user, updates);

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Delete user by id
exports.deleteUserbyId = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userIndex = users.findIndex(u => u.id === id);
        if (userIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "User not found",
                error: "No user found with the given id"
            });
        }

        users.splice(userIndex, 1);

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};