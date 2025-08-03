


class UnprocessableEntityError extends Error {

    constructor(errors = null, message = 'Record Already Exists') {

        super();

        Error.captureStackTrace(this, this.constructor);

        this.name = this.constructor.name;

        this.status = 422;

        this.message = message;

        this.errors = errors

    }
}

module.exports = UnprocessableEntityError;