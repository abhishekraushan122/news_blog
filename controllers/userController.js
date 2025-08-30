const userModel = require("../models/User");
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv');
dotenv.config()
const loginPage = async (req, res) => {
  res.render('admin/login', {
      layout:false
    })
}
const adminLogin = async (req, res) => { 
  const { username, password } = req.body
  try {
    const user = await userModel.findOne({ username });
    if (!user) {
      return res.status(401).send('Invalid username or password');
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).send('Invalid username or password');
    }
    const jwtData = { id:user._id,fullname:user.fullname,role:user.role }
    const token = jwt.sign(jwtData, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.cookie('token', token, { httpOnly: true, maxAge: 606 * 60 * 1000 });
    res.redirect('admin/dashboard');
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error')
  }
};
const logout = async (req, res) => { 
  res.clearCookie('token')
  res.redirect('admin/login')
};

const allUser = async (req, res) => {
    res.render("admin/users");

};
const addUserPage = async (req, res) => { 
    res.render("admin/users/create");

};
const addUser = async (req, res) => { };
const updateUserPage = async (req, res) => {
    res.render("admin/users/update");

};
const updateUser = async (req, res) => { };
const deleteUser = async (req, res) => { };

module.exports = {
  loginPage,
  adminLogin,
  logout,
  allUser,
  addUserPage,
  addUser,
  updateUserPage,
  updateUser,
  deleteUser,
};



