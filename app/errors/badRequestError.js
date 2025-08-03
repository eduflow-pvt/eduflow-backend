
class BadRequestError extends Error {

    constructor(errors = null, message = 'Bad request') {

        super();

        Error.captureStackTrace(this, this.constructor);

        this.name = this.constructor.name;

        this.status = 400;

        this.message = message;

        this.errors = errors

    }
}

module.exports = BadRequestError;