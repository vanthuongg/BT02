const bcrypt = require('bcrypt');
const db = require('../models');

const salt = bcrypt.genSaltSync(10);

const createUser = async (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            const hashedPasswordFromBcrypt = await hashedPassword(data.password);
            await db.User.create({
                email: data.email,
                password: hashedPasswordFromBcrypt,
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1' ? true : false,
                roleId: data.roleId,
            });
            resolve("Create user success!");
        }
        catch (error) {
            reject(error);
        }
    });

    
};

const hashedPassword = (password) => {
    return new Promise((resolve, reject) => {
        try {
            const hashed = bcrypt.hashSync(password, salt);
            resolve(hashed);
        } catch (error) {
            reject(error);
        }
    });
}

// lấy tất cả user
const getAllUsers = () => {
    return new Promise(async (resolve, reject) => {
        try {
            const users = await db.User.findAll({
                raw: true,
            });
            resolve(users);
        } catch (error) {
            reject(error);
        }
    });
};

// lấy user theo id

const getUserById = (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            const user = await db.User.findOne({
                where: { id: userId },
                raw: true,
            });
            resolve(user);
        } catch (error) {
            reject(error);
        }
    });
}

// cập nhật user
const updateUser = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            const user = await db.User.findOne({
                where: { id: data.id },
            });
            if (user) {
                user.firstName = data.firstName;
                user.lastName = data.lastName;
                user.address = data.address;
                await user.save();
                const allUsers = await db.User.findAll();
                resolve(allUsers);
            } else {
                resolve();
            }  
        } catch (error) {
            reject(error);
        }
    });
};

// xóa user
const deleteUserById = (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            const user = await db.User.findOne({
                where: { id: userId },
            });
            if (user) {
                await user.destroy();
            }
            resolve();
        } catch (error) {
            reject(error);
        }
    });
};

module.exports = {
    createUser: createUser,
    getAllUsers: getAllUsers,
    getUserById: getUserById,
    updateUser: updateUser,
    deleteUserById: deleteUserById
};