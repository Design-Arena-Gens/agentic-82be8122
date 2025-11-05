"use client";

import { getCurrentUser, getPostsForUser } from "@/lib/storage";
import PostItem from "@/components/PostItem";
import UsernameGate from "@/components/UsernameGate";

export default function ProfilePage() {
  const user = getCurrentUser();
  const posts = user ? getPostsForUser(user.id) : [];
  return (
    <div className="space-y-6">
      <UsernameGate />
      <div>
        <h1 className="text-2xl font-semibold">Your Profile</h1>
        {user && (
          <p className="text-sm text-gray-600 mt-1">@{user.username}</p>
        )}
      </div>
      <div className="space-y-4">
        {posts.length === 0 && (
          <p className="text-gray-500 text-sm">You haven&apos;t posted yet.</p>
        )}
        {posts.map((p) => (
          <PostItem key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}
