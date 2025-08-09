/**
 * Send a consistent API response
 * @param {object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {boolean} success - Success or failure flag
 * @param {string} message - Response message
 * @param {object} [data=null] - Optional data payload
 */
export const sendResponse = (res, statusCode, success, message, data = null) => {
    return res.status(statusCode).json({
      success,
      message,
      data,
    });
  };
  