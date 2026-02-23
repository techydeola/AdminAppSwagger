
const jwt = require('jsonwebtoken');
const Admin = require('../model/admin');

//error handler
const handleError = (err) => {
  let errors = { email: '', password: '' }

  // login error
  if (err.message == 'incorrect email') {
    errors.email = 'email does not exist';
  }
  if (err.message == 'incorrect password') {
    errors.password = 'password is incorrect';
  }

  // duplicate erroe
  if (err.code == 11000) {
    errors.email = 'email already exist';
    return errors;
  }

  // field validator error handler
  if (err.message.includes('admin validation failed')) {
    (Object.values(err.errors)).forEach(({properties}) => {
      errors[properties.path] = properties.message; 
    });
  }
  return errors;
}

// create web token
const maxAge = 3 * 24 * 60 * 60
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: maxAge
  });
}

const register = async (req, res) => {
  const { email, password, rePassword } = req.body;

  // password mismatch
  if (password !== rePassword) {
    errors = { password: 'password does not match', rePassword: 'password does not match' };
    res.status(401).json({ errors });
    return;
  }

  try {
    const admin = new Admin({ email, password });
    await admin.save();
    const token = createToken(admin._id);

    // Return token in response (JWT received on admin login/register)
    res.status(201).json({ admin: admin._id, token });
  }
  catch(err) {
    console.log(err);
    const errors = handleError(err);
    res.status(400).json({ errors });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.login(email, password);
    const token = createToken(admin._id);
    res.status(200).json({ admin: admin._id, token });
  }
  catch (err) {
    const errors = handleError(err);
    res.status(400).json({ errors });
  }
}

module.exports = {
  register,
  login
}
