const express        = require("express");
const router         = express.Router();
const ACCOUNT_TASK_MAP = require("../config/accountTaskMapping");

/**
 * GET /tempo/tasks?accountKey=<accountName>
 *
 * Called by Tempo's dynamic-dropdown feature.
 * Tempo substitutes {_account1_} with the value the user picked in the
 * Account field, then fetches this URL and renders the returned array
 * as the Task dropdown options.
 *
 * Response shape expected by Tempo: a JSON array of { value, label } objects.
 */
router.get("/tasks", (req, res) => {
  const { accountKey } = req.query;

  if (!accountKey || accountKey.trim() === "") {
    return res.status(400).json({ error: "Missing required query parameter: accountKey" });
  }

  const tasks = ACCOUNT_TASK_MAP[accountKey];

  if (!tasks) {
    return res.status(404).json({
      error: `Unknown account: "${accountKey}"`,
      knownAccounts: Object.keys(ACCOUNT_TASK_MAP),
    });
  }

  // Tempo dynamic dropdown expects a flat array — no wrapper object.
  res.json(tasks);
});

module.exports = router;
