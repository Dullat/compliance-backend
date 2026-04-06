import CustomError from "./custom.error.js";

class BadRequest extends CustomError {
  constructor(message = "Bad Request") {
    super(400, message);
  }
}

class NotFound extends CustomError {
  constructor(message = "Not Found") {
    super(404, message);
  }
}

class Unauthorized extends CustomError {
  constructor(message = "Unauthorized") {
    super(401, message);
  }
}

class Forbidden extends CustomError {
  constructor(message = "Forbidden") {
    super(403, message);
  }
}

class InternalServer extends CustomError {
  constructor(message = "Internal Server Error") {
    super(500, message);
  }
}

class Conflict extends CustomError {
  constructor(message = "Conflict") {
    super(409, message);
  }
}

class UnprocessableEntity extends CustomError {
  constructor(message = "Validation Failed") {
    super(422, message);
  }
}

class TooManyRequests extends CustomError {
  constructor(message = "Too Many Requests") {
    super(429, message);
  }
}

class InvalidKeyError extends CustomError {
  constructor(message = "Invalid Key") {
    super(422, message);
  }
}

export {
  BadRequest,
  NotFound,
  Unauthorized,
  Forbidden,
  InternalServer,
  Conflict,
  UnprocessableEntity,
  TooManyRequests,
  InvalidKeyError,
};
