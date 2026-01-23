const express = require('express');
const router = express.Router();
const passport = require('passport');

const { defaultRouter, addBlog, addBlogs,editBlog,updateBlog,deleteBlog } = require('../controllers/mainController/mainControllers')
const { login, register, submitRegister, submitLogin,loOut} = require('../controllers/authController/authControllers');
const { IsUser, checkAuth } = require('../middleWares/middlewares');


router.get('/', checkAuth, defaultRouter);
router.get('/login', IsUser, login);
router.post('/login', passport.authenticate('local', { failureRedirect: '/login', failureFlash: true }), submitLogin);
router.get('/register', register);
router.post('/register', submitRegister);
router.get('/addBlog', checkAuth, addBlog);
router.post('/addBlog', checkAuth, addBlogs);
router.get('/logout',loOut)
router.get('/editBlog/:id',checkAuth,editBlog);
router.post('/updateBlog',checkAuth,updateBlog);
router.get('/deleteBlog/:id',checkAuth,deleteBlog);

module.exports = router;