const ACCOUNT_TASK_MAP = require("../config/accountTaskMapping");

/**
 * Validates that the `account` query parameter is present and known.
 * Returns 400 with a clear error payload so the UI can surface it.
 */
function validateAccount(req, res, next) {
  const { account } = req.query;

  if (!account || account.trim() === "") {
    return res.status(400).json({
      error: "Missing required query parameter: account",
    });
  }

  if (!Object.prototype.hasOwnProperty.call(ACCOUNT_TASK_MAP, account)) {
    return res.status(404).json({
      error: `Unknown account: "${account}"`,
      knownAccounts: Object.keys(ACCOUNT_TASK_MAP),
    });
  }

  next();
}

module.exports = validateAccount;
