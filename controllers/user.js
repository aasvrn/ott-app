const User = require('../model/user')
const { existingUsers, watchLists } = require('../config/store')

const addUser = async (req, res) => {

    /**
        Write the code to add the user details to the database
    */
    try {
        const body = req.body || {};
        const { email, username, password } = body;

        if (!email || !username || !password) {
            return res.status(400).send({ message: 'Invalid request body' });
        }

        if (existingUsers.has(email)) {
            return res.status(409).send({ message: 'User already exists' });
        }

        existingUsers.add(email);

        // Normalize productList to watchList if provided
        const productList = Array.isArray(body.productList) ? body.productList : [];
        if (productList.length) {
            watchLists.set(email, productList);
        }

        return res.status(201).send({ message: 'User created' });
    } catch (err) {
        return res.status(500).send({ message: 'Internal server error' });
    }

}


module.exports = addUser;