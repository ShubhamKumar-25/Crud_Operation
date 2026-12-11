const users = require('../models/userModels');

exports.getAllUsers = async(req, res) => {
    try{
        res.status(200).json({
            success: true,
            message: "All users fetched successfully",
            data: users
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
};

// get user by id
exports.getAllUsersbyId = async(req, res) => {
    try{
        const userId = users.find(u => u.id === parseInt(req.params.id));
        if(!userId){
            return res.status(400).json({
                success: false,
                message: "User not found",
                error: "No user found with the given id"
            })
        }
        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: userId
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
};

// Create a new user
exports.createUser = async(req, res) => {
    try{
        const { name, age, email, location } = req.body;
        if(!name || !age || !email || !location){
            return res.status(400).json({
                success: false,
                message: "All fields are required",
                error: "Please enter name, age, email and location"
            })
        }
        const newUser = {
            id: users.length + 1,
            name, 
            age,
            email,
            location
        };
        users.push(newUser);
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newUser
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

// put user by id
exports.updateUserbyId = async(req, res) => {
    try{
        const userId = users.findIndex(u => u.id === parseInt(req.params.id));
        if(userId === -1){
            return res.status(400).json({
                success: false,
                message: "User not found",
                error: "No user found with the given id"
            })
        }
        const { name, age, email, location } = req.body;
        users[userId] = {
            ...users[userId],
            name,
            age,
            email,
            location
        }
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: users[userId]
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

// Patch update
exports.patchUserbyId = async(req, res) => {
    try{
        const userId = users.find(u => u.id === parseInt(req.params.id));
        if(!userId){
            return res.status(400).json({
                success: false,
                message: "User not found",
                error: "No user found with the given id"
            })
        }
        Object.assign(userId, req.body);
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: userId
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

// delete user by id
exports.deleteUserbyId = async(req, res) => {
    try{
        const userId = users.findIndex(u => u.id === parseInt(req.params.id));
        if(userId === -1){
            return res.status(400).json({
                success: false,
                message: "User not found",
                error: "No user found with the given id"
            })
        }
        users.splice(userId, 1);
        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

