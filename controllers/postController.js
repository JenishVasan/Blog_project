const Post = require("../models/post");

const home = async (req, res) => {
    try {
        const posts = await Post.find();
        res.render('index', { posts });
    } catch (error) {
        console.log(error);
        res.status(500).json({ "error": error });
    }
}

const createPost = (req, res) => {
    res.render('pages/createPost');
}

const createPosts = async (req, res) => {
    try {
        const { postTitle, authorName, content } = req.body;
        const newPost = new Post({ postTitle, authorName, content });
        await newPost.save();
        req.flash('success', 'Post added successfully');
        res.redirect('/');
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

const editPost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id);
        res.render('pages/editPost', { post });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong while Editing post" });
    }
}

const updatePost = async (req, res) => {
    try {
        const { id } = req.body;
        await Post.findByIdAndUpdate(id, req.body);
        req.flash('success', 'Post updated successfully');
        res.redirect('/');
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong while Editing post" });
    }
}

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        await Post.findByIdAndDelete(id);
        req.flash('error', 'Post deleted successfully');
        res.redirect('/');
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong while Deleting post" });
    }
}

module.exports = { home, createPost, createPosts, editPost, updatePost, deletePost };