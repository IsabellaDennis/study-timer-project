const crypto = require("crypto");
const db = require("../config/db");

// Hash password using crypto
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return salt + ":" + hash;
}

// Compare password
function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  const newHash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return newHash === hash;
}

module.exports = {
  createUser: (username, password) => {
    const hashed = hashPassword(password);
    return db.promise().query(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username, hashed]
    );
  },

  findByUsername: (username) =>
    db.promise().query("SELECT * FROM users WHERE username = ?", [username]),

  verifyPassword,
};
