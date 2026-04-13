const express = require("express");
const router = express.Router();
const ACCOUNT_TASK_MAP = require("../config/accountTaskMapping");
const validateAccount = require("../middleware/validateAccount");

/**
 * GET /api/accounts
 * Returns the list of all available accounts.
 * Used to populate the Account dropdown on page load.
 */
router.get("/accounts", (req, res) => {
  const accounts = Object.keys(ACCOUNT_TASK_MAP).map((key) => ({
    value: key,
    label: key,
  }));

  res.json({ accounts });
});

/**
 * GET /api/tasks?account=<accountName>
 * Returns only the tasks that belong to the given account.
 * Used to re-populate the Task dropdown whenever Account changes.
 */
router.get("/tasks", validateAccount, (req, res) => {
  const { account } = req.query;
  const tasks = ACCOUNT_TASK_MAP[account];

  res.json({ account, tasks });
});

/**
 * GET /api/validate?account=<accountName>&task=<taskValue>
 * Validates that a submitted (account, task) pair is a legal combination.
 * Useful for server-side validation before saving a timesheet entry.
 */
router.get("/validate", validateAccount, (req, res) => {
  const { account, task } = req.query;

  if (!task || task.trim() === "") {
    return res.status(400).json({ error: "Missing required query parameter: task" });
  }

  const tasks = ACCOUNT_TASK_MAP[account];
  const isValid = tasks.some((t) => t.value === task);

  if (!isValid) {
    return res.status(422).json({
      valid: false,
      error: `Task "${task}" is not allowed for account "${account}"`,
      allowedTasks: tasks,
    });
  }

  res.json({ valid: true, account, task });
});

module.exports = router;
