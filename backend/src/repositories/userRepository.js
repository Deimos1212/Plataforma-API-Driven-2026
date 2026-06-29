const User = require('../models/User');

const create = async (data) => {
    return await User.create(data);
};

const findAll = async (query) => {

    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 5;
    const skip = (page - 1) * limit;

    const search = query.search || '';
    const sort = query.sort || 'name';

    const filter = {
        $or: [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } }
        ]
    };

    const users = await User.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit);

    const total = await User.countDocuments(filter);

    return {
        total,
        page,
        totalPages: Math.ceil(total / limit),
        users
    };

};

const findById = async (id) => {
    return await User.findById(id);
};

const findByEmail = async (email) => {
    return await User.findOne({ email });
};

const update = async (id, data) => {
    return await User.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

const remove = async (id) => {
    return await User.findByIdAndDelete(id);
};

module.exports = {
    create,
    findAll,
    findById,
    findByEmail,
    update,
    remove
};