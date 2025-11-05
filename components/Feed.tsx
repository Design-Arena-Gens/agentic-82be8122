"use client";

import { useEffect, useState } from "react";
import { getAllPosts, Post } from "@/lib/storage";
import PostComposer from "./PostComposer";
import PostItem from "./PostItem";

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);

  function refresh() {
    setPosts(getAllPosts());
  }

  useEffect(() => {
    refresh();
    const i = setInterval(refresh, 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="space-y-4">
      <PostComposer onPost={refresh} />
      {posts.length === 0 && (
        <p className="text-sm text-gray-500">No posts yet. Be the first!</p>
      )}
      {posts.map((p) => (
        <PostItem key={p.id} post={p} />
      ))}
    </div>
  );
}
