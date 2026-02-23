
const jwt = require('jsonwebtoken');
const Admin = require('../model/admin');

const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;

  // check json web token exist and verified
  if (header) {
    const token = header.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, decodedToken) => {
      if (err) {
        console.log(err.message);
        res.status(401).json({ message: 'Not authorized' });
      } else {
        next();
      }
    })
  } else {
    res.status(401).json({ message: 'Not authorized' });
  }
}

// check user
const checkUser = (req, res, next) => {
  const header = req.headers.authorization;

  if (header) {
    const token = header.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, async (err, decodedToken) => {
      if (err) {
        console.log(err.message);
        res.locals.user = null;
        next();
      } else {
        let user = await Admin.findById(decodedToken.id);
        res.locals.user = user;
        next();
      }
    })
  } else {
    res.locals.user = null;
    next();
  }
}

module.exports = { requireAuth, checkUser };
