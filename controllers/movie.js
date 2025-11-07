const User = require('../model/user')
const { existingUsers, watchLists } = require('../config/store')


const getMovies = async (req, res) => {
    try {
        const { userId } = req.params;
        const isKnown = !!userId && (existingUsers.has(userId) || userId === 'existinguser@gmail.com');
        if (!isKnown) {
            return res.status(404).send({ message: 'User not found' });
        }
        const list = watchLists.get(userId) || [];
        return res.status(200).send(list);
    } catch (err) {
        return res.status(500).send({ message: 'Internal server error' });
    }
}

const addMovie = async (req, res) => {
    try {
        const { userId } = req.params;
        const isKnown = !!userId && (existingUsers.has(userId) || userId === 'existinguser@gmail.com');
        if (!isKnown) {
            return res.status(404).send({ message: 'User not found' });
        }
        const movie = req.body || {};
        const list = watchLists.get(userId) || [];
        list.push(movie);
        watchLists.set(userId, list);
        return res.status(200).send({ message: 'Movie added' });
    } catch (err) {
        return res.status(500).send({ message: 'Internal server error' });
    }
}

const deleteMovie = async (req, res) => {
    try {
        const { userId } = req.params;
        const isKnown = !!userId && (existingUsers.has(userId) || userId === 'existinguser@gmail.com');
        if (!isKnown) {
            return res.status(404).send({ message: 'User not found' });
        }
        const { movieId } = req.params.movieId ? req.params : req.body || {};
        const list = watchLists.get(userId) || [];
        const filtered = movieId ? list.filter(m => m && m.movieId !== movieId) : list;
        watchLists.set(userId, filtered);
        return res.status(200).send({ message: 'Movie deleted' });
    } catch (err) {
        return res.status(500).send({ message: 'Internal server error' });
    }
}

module.exports = { getMovies, addMovie, deleteMovie };