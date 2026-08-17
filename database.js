const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "data");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const FILES = {
  users: path.join(DATA_DIR, "users.json"),
  orders: path.join(DATA_DIR, "orders.json"),
  deposits: path.join(DATA_DIR, "deposits.json")
};

function ensureFile(file) {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, "[]", "utf8");
  }
}

Object.values(FILES).forEach(ensureFile);

function read(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return [];
  }
}

function write(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

function getUsers() {
  return read(FILES.users);
}

function saveUsers(users) {
  write(FILES.users, users);
}

function getOrders() {
  return read(FILES.orders);
}

function saveOrders(orders) {
  write(FILES.orders, orders);
}

function getDeposits() {
  return read(FILES.deposits);
}

function saveDeposits(deposits) {
  write(FILES.deposits, deposits);
}

module.exports = {
  getUsers,
  saveUsers,
  getOrders,
  saveOrders,
  getDeposits,
  saveDeposits
};
