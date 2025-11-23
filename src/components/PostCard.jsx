import "../post.css";

function Post({ post }) {
  return (
    <div className="post-card">
      <h3 className="post-title">{post.title}</h3>
      <p className="post-body">{post.body}</p>
    </div>
  );
}

export default Post;
