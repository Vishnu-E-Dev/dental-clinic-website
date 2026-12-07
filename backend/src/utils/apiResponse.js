export function success(res, data = null, meta = undefined, statusCode = 200) {
  const body = { success: true, data };
  if (meta !== undefined) body.meta = meta;
  return res.status(statusCode).json(body);
}

export function created(res, data) {
  return success(res, data, undefined, 201);
}

export function fail(res, statusCode, message, errors = null) {
  const body = { success: false, message };
  if (errors) body.errors = errors;
  return res.status(statusCode).json(body);
}