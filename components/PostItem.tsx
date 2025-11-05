"use client";

import Avatar from "./Avatar";
import { Post, addComment, getCurrentUser, toggleLike } from "@/lib/storage";
import { timeAgo } from "@/lib/time";
import { useState } from "react";

export default function PostItem({ post }: { post: Post }) {
  const user = getCurrentUser();
  const [comment, setComment] = useState("");
  const liked = !!(user && post.likes.includes(user.id));

  function like() {
    toggleLike(post.id);
  }

  function submitComment() {
    const content = comment.trim();
    if (!content) return;
    addComment(post.id, content);
    setComment("");
  }

  return (
    <div className="bg-white rounded-xl border p-4">
      <div className="flex items-start gap-3">
        <Avatar name={post.author.username} color={post.author.avatarColor} />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-medium">{post.author.username}</span>
            <span className="text-xs text-gray-500">{timeAgo(post.createdAt)}</span>
          </div>
          <p className="mt-2 whitespace-pre-wrap">{post.content}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-4 text-sm">
        <button onClick={like} className={`px-3 py-1 rounded-md border ${liked ? "bg-blue-50 text-blue-700 border-blue-200" : "hover:bg-gray-50"}`}>
          {liked ? "Liked" : "Like"} ? {post.likes.length}
        </button>
        <span className="text-gray-500">Comments ? {post.comments.length}</span>
      </div>
      <div className="mt-3 space-y-3">
        {post.comments.map((c) => (
          <div key={c.id} className="flex items-start gap-3">
            <Avatar name={c.author.username} color={c.author.avatarColor} size={28} />
            <div className="bg-gray-50 rounded-xl px-3 py-2">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="font-medium text-gray-700">{c.author.username}</span>
                <span>{timeAgo(c.createdAt)}</span>
              </div>
              <p className="text-sm mt-0.5 whitespace-pre-wrap">{c.content}</p>
            </div>
          </div>
        ))}
        {user && (
          <div className="flex items-start gap-3">
            <Avatar name={user.username} color={user.avatarColor} size={28} />
            <div className="flex-1 flex items-center gap-2">
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write a comment..."
                className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button onClick={submitComment} className="px-3 py-2 rounded-md bg-gray-900 text-white disabled:opacity-50" disabled={!comment.trim()}>
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
