const mongoose = require("mongoose");
const blogSchema = new mongoose.Schema({
    blogTitle: String,
    blogAuthor: String,
    blogContent: String,
});

const blog = mongoose.model("Blogs", blogSchema);
module.exports = blog;
    