"use client";

import { useEffect, useState } from "react";
import { ensureUser, getCurrentUser } from "@/lib/storage";

export default function UsernameGate() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const user = getCurrentUser();
    setOpen(!user);
  }, []);

  function submit() {
    const trimmed = name.trim().slice(0, 24);
    if (!trimmed) return;
    ensureUser(trimmed);
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold">Pick a username</h2>
        <p className="text-sm text-gray-600">We&apos;ll keep it in your browser.</p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. alex"
          className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex justify-end gap-2">
          <button onClick={submit} className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:opacity-50" disabled={!name.trim()}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
