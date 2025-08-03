
class UnauthorizedError extends Error {

    constructor(errors = null, message = 'Unauthorized!') {

        super();

        Error.captureStackTrace(this, this.constructor);

        this.name = this.constructor.name;

        this.status = 401;

        this.message = message;

        this.errors = errors

    }
}

module.exports = UnauthorizedError;