responseProvider = (req, res, next) => {
    res.success = ({ code, message, data }) => {
        res.status(code).send({ code, message, data });
    }
    res.error = ({ code, message = "Some error occured", errors = null }) => {
        res.status(code).send({ code, message, errors });
    }
    next();
}

module.exports = responseProvider;