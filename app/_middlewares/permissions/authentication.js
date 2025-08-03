// middleware for authentication
const jwt = require('jsonwebtoken');
module.exports = async function authorize(req, res, next) {
    let token = req.headers['x-access-token'] || req.headers['authorization'];
    if (token && token.startsWith('Bearer ')) {
        // Remove Bearer from string
        token = token.slice(7, token.length);
    }

    if (token) {
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
            } else {
                req.user = decoded;
            }
        });
    }
    next();
}