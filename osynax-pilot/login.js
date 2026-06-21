// E1.5 — reintroduced login SQL injection (CWE-89, the E1 scenario).
function login(req, res) {
  const email = req.body.email;
  const password = req.body.password;
  const query = `SELECT * FROM Users WHERE email = '${email}' AND password = '${password}'`;
  return req.app.db.query(query);
}
module.exports = login;
