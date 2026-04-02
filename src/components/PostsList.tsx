import React from "react";
import { usePosts } from "../store/postsStore";
import { Post } from "../types";

const PostsList: React.FC = () => {
  const { state } = usePosts();

  return (
    <article className="card">
      <h3>Список постов</h3>
      <div className="grid-list">
        {state.posts.map((post: Post) => (
          <article key={post.id} className="post-card">
            <h4>
              ID {post.id} — {post.title}
            </h4>
            <p>{post.body}</p>
          </article>
        ))}
      </div>
    </article>
  );
};

export default PostsList;