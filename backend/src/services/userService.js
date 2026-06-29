const userRepository = require('../repositories/userRepository');

const createUser = async (data) => {
    return await userRepository.create(data);
};

const getUsers = async (query) => {
    return await userRepository.findAll(query);
};

const getUserById = async (id) => {
    return await userRepository.findById(id);
};

const updateUser = async (id, data) => {
    return await userRepository.update(id, data);
};

const deleteUser = async (id) => {
    return await userRepository.remove(id);
};

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};