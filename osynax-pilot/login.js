
function login(req, res) {
  const email = req.body.email;
  const password = req.body.password;
  const query = 'SELECT * FROM Users WHERE email = $1 AND password = $2';
  return req.app.db.query(query, [email, password]);
}
module.exports = login;
