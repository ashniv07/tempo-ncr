const fs   = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const YAML_PATH = path.join(__dirname, "accountTaskMapping.yaml");

const ACCOUNT_TASK_MAP = yaml.load(fs.readFileSync(YAML_PATH, "utf8"));

module.exports = ACCOUNT_TASK_MAP;
