class NotFoundError extends Error {
  constructor(errors = null, message = "Not found") {
    super();

    Error.captureStackTrace(this, this.constructor);

    this.name = this.constructor.name;

    this.status = 404;

    this.message = message;

    this.errors = errors;
  }
}

module.exports = NotFoundError;
