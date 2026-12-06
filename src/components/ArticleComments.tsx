"use client";

import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";

interface CommentItem {
  id: number;
  author: string;
  role: string;
  text: string;
  date: string;
}

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 1,
    author: "Engr. Bilal Tariq",
    role: "Sub-Engineer (Irrigation)",
    text: "Setting the Y-axis minimum bound near Bed Level instead of 0 solved my flattened Excel scatter chart immediately. Thanks for the RD 12+500 template!",
    date: "2 days ago",
  },
  {
    id: 2,
    author: "Saad Mahmood",
    role: "B.Sc. Civil Student",
    text: "Used the negative left / positive right offset convention in our canal remodeling lab—worked cleanly in both Excel and AutoCAD PLINE.",
    date: "5 days ago",
  },
];

export function ArticleComments() {
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const addComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    setComments((prev) => [
      {
        id: Date.now(),
        author: name.trim(),
        role: "Site Engineer / Reader",
        text: text.trim(),
        date: "Just now",
      },
      ...prev,
    ]);
    setName("");
    setText("");
  };

  return (
    <section
      aria-label="Engineering Q&A and Comments"
      className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <MessageSquare className="h-5 w-5 text-sky-600" />
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Field Questions &amp; Reader Discussion ({comments.length})
        </h2>
      </div>

      <form onSubmit={addComment} className="mt-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name (e.g. Engr. Usman)"
            className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <input
            type="text"
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask about RD offsets, slopes, or Excel formulas..."
            className="sm:col-span-2 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-sky-800"
        >
          <Send className="h-3.5 w-3.5" />
          Post Comment
        </button>
      </form>

      <div className="mt-6 space-y-4">
        {comments.map((c) => (
          <div
            key={c.id}
            className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white">
                {c.author}{" "}
                <span className="font-normal text-sky-700 dark:text-sky-400">• {c.role}</span>
              </span>
              <span className="text-slate-500">{c.date}</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {c.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
