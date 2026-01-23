const blogModel = require("../../models/blogModels/blogModel");

const defaultRouter = async (req, res) => {
    try {
        const blogs = await blogModel.find();
        res.render('index', { blogs });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "somthing Problem while fetching blogs" });
    }
}

const addBlog = (req, res) => {
    res.render('pages/addBlog');
}

const addBlogs = async (req, res) => {
    try {
        const { blogTitle, blogAuthor, blogContent } = req.body;
        const blog = new blogModel({ blogTitle, blogAuthor, blogContent });
        await blog.save();
        req.flash('success', 'Blog added successfully');
        res.redirect('/');
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

const editBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await blogModel.findById(id);
        res.render('pages/editBlog', { blog });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong while Editing blog" });
    }
}

const updateBlog = async (req, res) => {
    try {
        const { id } = req.body;
        await blogModel.findByIdAndUpdate(id, req.body);
        req.flash('success', 'Blog updated successfully');
        res.redirect('/');
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong while Editing blog" });
    }
}

const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;
        await blogModel.findByIdAndDelete(id);
        req.flash('error', 'Blog deleted successfully');
        res.redirect('/');
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong while Deleting blog" });
    }
}

module.exports = { defaultRouter, addBlog, addBlogs, editBlog, updateBlog, deleteBlog };