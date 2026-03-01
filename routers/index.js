const express = require("express")
const router = express.Router();

const { home, createPost, createPosts, editPost, updatePost, deletePost } = require("../controllers/postController")
const { login, register, registerUser, loginUser, logOut } = require("../controllers/accountController")

const { auth } = require("../middleWare/middlewares");

router.get('/', auth, home);
router.get('/login', login);
router.post('/login', loginUser);
router.get('/register', register);
router.post('/register', registerUser);
router.get('/create-post', auth, createPost);
router.post('/create-post', auth, createPosts);
router.get('/logout', logOut)
router.get('/edit-post/:id', auth, editPost);
router.post('/update-post', auth, updatePost);
router.get('/delete-post/:id', auth, deletePost);

module.exports = router;