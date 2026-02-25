import React from "react";
import { useLocation, useParams } from "react-router-dom";
import projects from "../../data/data.json";

export default function BlogDetails() {
  const { slug } = useParams();

  const post = projects.posts.find(
    (p) => p.slug === slug
  );

  if (!post) {
    return <h2>Post not found</h2>;
  }

  return (
    <div className="container" style={{ paddingTop: "150px" }}>
      <h1>{post.title}</h1>
      <img src={post.image} alt={post.title} />
      <p>{post.content}</p>
    </div>
  );
}