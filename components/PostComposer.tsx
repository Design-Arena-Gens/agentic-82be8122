"use client";

import { createPost, getCurrentUser } from "@/lib/storage";
import Avatar from "./Avatar";
import { useState } from "react";

export default function PostComposer({ onPost }: { onPost?: () => void }) {
  const user = getCurrentUser();
  const [text, setText] = useState("");

  if (!user) return null;

  function submit() {
    const content = text.trim();
    if (!content) return;
    createPost(content);
    setText("");
    onPost?.();
  }

  return (
    <div className="bg-white rounded-xl border p-4 flex gap-3">
      <Avatar name={user.username} color={user.avatarColor} />
      <div className="flex-1 space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind?"
          rows={3}
          className="w-full resize-none border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex justify-end">
          <button onClick={submit} className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:opacity-50" disabled={!text.trim()}>
            Post
          </button>
        </div>
      </div>
    </div>
  );
}
