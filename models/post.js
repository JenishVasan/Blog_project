const mongoose = require("mongoose");
const postSchema = new mongoose.Schema({
    postTitle: String,
    authorName: String,
    content: String,
});

const post = mongoose.model("Posts", postSchema);
module.exports = post;