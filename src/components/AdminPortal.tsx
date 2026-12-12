"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  Bold,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Globe,
  ImagePlus,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Link2,
  List,
  ListOrdered,
  Lock,
  LogOut,
  Minus,
  MoreHorizontal,
  PenLine,
  Plus,
  Quote,
  Redo2,
  RemoveFormatting,
  Send,
  Strikethrough,
  Trash2,
  Type,
  Underline,
  Undo2,
  Upload,
  Video,
  X,
  Youtube,
} from "lucide-react";

const FONT_FAMILIES = [
  { label: "Default Font", value: "inherit", previewStyle: "inherit" },
  { label: "Arial", value: "Arial, Helvetica, sans-serif", previewStyle: "Arial, sans-serif" },
  { label: "Courier", value: "'Courier New', Courier, monospace", previewStyle: "'Courier New', monospace" },
  { label: "Georgia", value: "Georgia, serif", previewStyle: "Georgia, serif" },
  { label: "Helvetica", value: "Helvetica, Arial, sans-serif", previewStyle: "Helvetica, sans-serif" },
  { label: "Times", value: "'Times New Roman', Times, serif", previewStyle: "'Times New Roman', serif" },
  { label: "Trebuchet", value: "'Trebuchet MS', sans-serif", previewStyle: "'Trebuchet MS', sans-serif" },
  { label: "Verdana", value: "Verdana, Geneva, sans-serif", previewStyle: "Verdana, sans-serif" },
] as const;

const FONT_SIZES = [
  { label: "Smallest", value: "1", css: "10px" },
  { label: "Small", value: "2", css: "13px" },
  { label: "Normal", value: "3", css: "16px" },
  { label: "Medium", value: "4", css: "18px" },
  { label: "Large", value: "5", css: "24px" },
  { label: "Largest", value: "6", css: "32px" },
] as const;

const HEADING_OPTIONS = [
  { label: "Major Heading", tag: "h1" },
  { label: "Heading", tag: "h2" },
  { label: "Subheading", tag: "h3" },
  { label: "Minor Heading", tag: "h4" },
  { label: "Paragraph", tag: "p" },
  { label: "Normal", tag: "div" },
] as const;

interface AdminPostSummary {
  slug: string;
  title: string;
  published: string;
  updated: string;
  labels: string[];
  thumbnail: string;
  excerpt: string;
}

interface AdminPortalProps {
  initialAuthenticated: boolean;
  initialUsername: string;
  existingLabels: string[];
}

function slugifyClient(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/
  );
  return match?.[1] ?? null;
}

function toLocalDateTimeInput(iso?: string): string {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function AdminPortal({
  initialAuthenticated,
  initialUsername,
  existingLabels,
}: AdminPortalProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [currentUser, setCurrentUser] = useState(initialUsername);

  // Login state
  const [loginUsername, setLoginUsername] = useState("admin");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Editor state
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [contentHtml, setContentHtml] = useState("");
  const [editorMode, setEditorMode] = useState<"compose" | "html">("compose");
  const [labelsInput, setLabelsInput] = useState("");
  const [publishedAt, setPublishedAt] = useState(() => toLocalDateTimeInput());
  const [thumbnail, setThumbnail] = useState("");
  const [excerpt, setExcerpt] = useState("");

  // Settings accordion state (matching Blogger right sidebar)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    labels: true,
    published: false,
    links: false,
    thumbnail: false,
    description: false,
  });

  // UI modals & feedback
  const [publishing, setPublishing] = useState(false);
  const [statusError, setStatusError] = useState("");
  const [publishedPost, setPublishedPost] = useState<{ slug: string; title: string } | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showPostsManager, setShowPostsManager] = useState(false);
  const [postsList, setPostsList] = useState<AdminPostSummary[]>([]);
  const [postsSearch, setPostsSearch] = useState("");
  const [loadingPosts, setLoadingPosts] = useState(false);

  // Toolbar insert dialogs & dropdowns
  const [openToolbarMenu, setOpenToolbarMenu] = useState<
    "font" | "size" | "heading" | "image" | "video" | "align" | "more" | null
  >(null);
  const [activeAlign, setActiveAlign] = useState<"left" | "center" | "right" | "justify">("left");
  const [editorDir, setEditorDir] = useState<"ltr" | "rtl">("ltr");
  const [activeHeadingLabel, setActiveHeadingLabel] = useState("Normal");
  const [activeFontLabel, setActiveFontLabel] = useState("Default Font");
  const [activeFontSizeLabel, setActiveFontSizeLabel] = useState("Normal");
  const [textColor, setTextColor] = useState("#1e293b");
  const [activeMarks, setActiveMarks] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikeThrough: false,
  });
  const [insertDialog, setInsertDialog] = useState<"link" | "image" | "video" | null>(null);
  const [linkText, setLinkText] = useState("");
  const [linkUrl, setLinkUrl] = useState("https://");
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [setAsThumbnail, setSetAsThumbnail] = useState(true);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [videoInput, setVideoInput] = useState("");

  const editorRef = useRef<HTMLDivElement>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const directImageInputRef = useRef<HTMLInputElement>(null);
  const directVideoInputRef = useRef<HTMLInputElement>(null);
  const historyStackRef = useRef<string[]>([""]);
  const historyIndexRef = useRef<number>(0);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pushHistorySnapshot = (html: string) => {
    const stack = historyStackRef.current;
    const idx = historyIndexRef.current;
    if (stack[idx] === html) return;
    const nextStack = stack.slice(0, idx + 1);
    nextStack.push(html);
    if (nextStack.length > 60) {
      nextStack.shift();
    }
    historyStackRef.current = nextStack;
    historyIndexRef.current = nextStack.length - 1;
  };

  const resetHistory = (html: string) => {
    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    historyStackRef.current = [html];
    historyIndexRef.current = 0;
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setOpenToolbarMenu(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Sync compose editor DOM when switching to compose mode or loading a post
  useEffect(() => {
    savedRangeRef.current = null;
    if (editorMode === "compose" && editorRef.current) {
      if (editorRef.current.innerHTML !== contentHtml) {
        editorRef.current.innerHTML = contentHtml;
      }
    }
  }, [editorMode, editingSlug]); // eslint-disable-line react-hooks/exhaustive-deps

  const effectiveSlug = slugTouched
    ? slugifyClient(customSlug)
    : editingSlug || slugifyClient(title);

  const loadPosts = async () => {
    setLoadingPosts(true);
    try {
      const res = await fetch("/api/admin/posts");
      if (res.ok) {
        const data = (await res.json()) as { posts: AdminPostSummary[] };
        setPostsList(data.posts);
      }
    } finally {
      setLoadingPosts(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUsername, password: loginPassword }),
      });
      const data = (await res.json()) as { ok?: boolean; username?: string; error?: string };
      if (!res.ok) {
        setLoginError(data.error || "Login failed.");
        return;
      }
      setCurrentUser(data.username || loginUsername);
      setAuthenticated(true);
      setLoginPassword("");
    } catch {
      setLoginError("Network error while logging in.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const syncActiveToolbarState = () => {
    if (editorMode !== "compose" || !editorRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !editorRef.current.contains(sel.anchorNode)) return;

    try {
      setActiveMarks({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        strikeThrough: document.queryCommandState("strikeThrough"),
      });
    } catch {
      // Ignore queryCommandState errors in unsupported ranges
    }

    let node: Node | null = sel.anchorNode;
    while (node && node !== editorRef.current) {
      if (node instanceof HTMLElement) {
        const tag = node.tagName.toLowerCase();
        const headingMatch = HEADING_OPTIONS.find((opt) => opt.tag === tag);
        if (headingMatch) {
          setActiveHeadingLabel(headingMatch.label);
          break;
        }
      }
      node = node.parentNode;
    }
  };

  useEffect(() => {
    const handleSelectionChange = () => {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
        savedRangeRef.current = sel.getRangeAt(0).cloneRange();
        syncActiveToolbarState();
      }
    };
    document.addEventListener("selectionchange", handleSelectionChange);
    return () => document.removeEventListener("selectionchange", handleSelectionChange);
  });

  const ensureEditorSelection = (): Range | null => {
    const editor = editorRef.current;
    if (!editor) return null;

    editor.focus({ preventScroll: true });
    const sel = window.getSelection();
    if (!sel) return null;

    if (
      savedRangeRef.current &&
      editor.contains(savedRangeRef.current.commonAncestorContainer)
    ) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
      return savedRangeRef.current;
    }

    if (sel.rangeCount > 0 && editor.contains(sel.anchorNode)) {
      return sel.getRangeAt(0);
    }

    const fallbackRange = document.createRange();
    fallbackRange.selectNodeContents(editor);
    fallbackRange.collapse(false);
    sel.removeAllRanges();
    sel.addRange(fallbackRange);
    savedRangeRef.current = fallbackRange.cloneRange();
    return fallbackRange;
  };

  const commitEditorHtml = (recordHistory = true) => {
    if (!editorRef.current) return;
    const html = editorRef.current.innerHTML;
    setContentHtml(html);
    if (recordHistory) {
      pushHistorySnapshot(html);
    }
    saveSelection();
    syncActiveToolbarState();
  };

  const getSelectedBlockElements = (): HTMLElement[] => {
    const editor = editorRef.current;
    if (!editor) return [];
    const range = ensureEditorSelection();
    if (!range) return [];

    const blockRegex = /^(P|DIV|H1|H2|H3|H4|H5|H6|BLOCKQUOTE|LI)$/;
    const findBlock = (n: Node | null): HTMLElement | null => {
      let curr = n;
      while (curr && curr !== editor) {
        if (curr instanceof HTMLElement && blockRegex.test(curr.tagName)) {
          return curr;
        }
        curr = curr.parentNode;
      }
      return null;
    };

    const blocks = new Set<HTMLElement>();
    const startBlock = findBlock(range.startContainer);
    const endBlock = findBlock(range.endContainer);
    if (startBlock) blocks.add(startBlock);
    if (endBlock) blocks.add(endBlock);

    if (blocks.size === 0) {
      // Selection is directly on text/inline node inside editor root
      document.execCommand("formatBlock", false, "<p>");
      const sel = window.getSelection();
      const created = sel?.rangeCount ? findBlock(sel.getRangeAt(0).startContainer) : null;
      if (created) blocks.add(created);
    }

    return [...blocks];
  };

  const handleUndo = () => {
    if (historyIndexRef.current > 0) {
      historyIndexRef.current -= 1;
      const prevHtml = historyStackRef.current[historyIndexRef.current] ?? "";
      setContentHtml(prevHtml);
      if (editorMode === "compose" && editorRef.current) {
        editorRef.current.innerHTML = prevHtml;
      }
      return;
    }
    if (editorMode === "compose") {
      ensureEditorSelection();
      document.execCommand("undo");
      if (editorRef.current) {
        setContentHtml(editorRef.current.innerHTML);
      }
    }
  };

  const handleRedo = () => {
    if (historyIndexRef.current < historyStackRef.current.length - 1) {
      historyIndexRef.current += 1;
      const nextHtml = historyStackRef.current[historyIndexRef.current] ?? "";
      setContentHtml(nextHtml);
      if (editorMode === "compose" && editorRef.current) {
        editorRef.current.innerHTML = nextHtml;
      }
      return;
    }
    if (editorMode === "compose") {
      ensureEditorSelection();
      document.execCommand("redo");
      if (editorRef.current) {
        setContentHtml(editorRef.current.innerHTML);
      }
    }
  };

  const runExec = (command: string, value?: string) => {
    if (editorMode !== "compose") return;
    ensureEditorSelection();
    try {
      document.execCommand("styleWithCSS", false, "false");
    } catch {
      // Ignore if unsupported
    }
    document.execCommand(command, false, value);
    commitEditorHtml(true);
  };

  const applyFontFamily = (label: string, value: string) => {
    setActiveFontLabel(label);
    setOpenToolbarMenu(null);
    if (editorMode !== "compose" || !editorRef.current) return;
    const range = ensureEditorSelection();
    if (!range) return;

    if (label === "Default Font") {
      editorRef.current.querySelectorAll("font[face]").forEach((el) => {
        if (range.intersectsNode(el)) {
          el.removeAttribute("face");
        }
      });
      editorRef.current.querySelectorAll<HTMLElement>("[style*='font-family']").forEach((el) => {
        if (range.intersectsNode(el)) {
          el.style.fontFamily = "";
        }
      });
      commitEditorHtml(true);
      return;
    }

    document.execCommand("fontName", false, value);
    editorRef.current.querySelectorAll("font[face]").forEach((fontEl) => {
      const span = document.createElement("span");
      span.style.fontFamily = fontEl.getAttribute("face") || value;
      while (fontEl.firstChild) {
        span.appendChild(fontEl.firstChild);
      }
      fontEl.replaceWith(span);
    });
    commitEditorHtml(true);
  };

  const applyFontSize = (label: string, sizeValue: string, cssSize: string) => {
    setActiveFontSizeLabel(label);
    setOpenToolbarMenu(null);
    if (editorMode !== "compose" || !editorRef.current) return;
    const range = ensureEditorSelection();
    if (!range) return;

    if (range.collapsed) {
      const span = document.createElement("span");
      span.style.fontSize = cssSize;
      span.innerHTML = "&#8203;";
      range.insertNode(span);
      const sel = window.getSelection();
      if (sel) {
        const nextRange = document.createRange();
        nextRange.selectNodeContents(span);
        nextRange.collapse(false);
        sel.removeAllRanges();
        sel.addRange(nextRange);
      }
      commitEditorHtml(true);
      return;
    }

    document.execCommand("fontSize", false, sizeValue);
    editorRef.current.querySelectorAll("font[size]").forEach((fontEl) => {
      const span = document.createElement("span");
      span.style.fontSize = cssSize;
      while (fontEl.firstChild) {
        const child = fontEl.firstChild;
        if (child instanceof HTMLElement) {
          child.style.fontSize = "";
          child.querySelectorAll<HTMLElement>("[style*='font-size']").forEach((nested) => {
            nested.style.fontSize = "";
          });
        }
        span.appendChild(child);
      }
      fontEl.replaceWith(span);
    });
    commitEditorHtml(true);
  };

  const applyHeadingBlock = (label: string, tag: string) => {
    setActiveHeadingLabel(label);
    setOpenToolbarMenu(null);
    if (editorMode !== "compose") return;
    ensureEditorSelection();
    document.execCommand("formatBlock", false, `<${tag}>`);
    const blocks = getSelectedBlockElements();
    blocks.forEach((block) => {
      block.style.fontSize = "";
    });
    commitEditorHtml(true);
  };

  const applyAlignment = (align: "left" | "center" | "right" | "justify") => {
    setActiveAlign(align);
    setOpenToolbarMenu(null);
    if (editorMode !== "compose") return;
    const blocks = getSelectedBlockElements();
    if (blocks.length > 0) {
      blocks.forEach((block) => {
        block.removeAttribute("align");
        block.style.textAlign = align;
      });
      commitEditorHtml(true);
      return;
    }
    const cmdMap = {
      left: "justifyLeft",
      center: "justifyCenter",
      right: "justifyRight",
      justify: "justifyFull",
    } as const;
    runExec(cmdMap[align]);
  };

  const applyIndent = (deltaPx: number) => {
    if (editorMode !== "compose") return;
    const blocks = getSelectedBlockElements();
    const hasListItem = blocks.some((b) => b.tagName === "LI");
    if (hasListItem) {
      runExec(deltaPx > 0 ? "indent" : "outdent");
      return;
    }
    blocks.forEach((block) => {
      const current = parseInt(block.style.marginLeft || "0", 10) || 0;
      const next = Math.max(0, Math.min(240, current + deltaPx));
      block.style.marginLeft = next > 0 ? `${next}px` : "";
    });
    commitEditorHtml(true);
  };

  const applyClearFormatting = () => {
    if (editorMode !== "compose" || !editorRef.current) return;
    const range = ensureEditorSelection();
    if (!range) return;

    document.execCommand("removeFormat", false);
    document.execCommand("formatBlock", false, "<p>");

    const blocks = getSelectedBlockElements();
    blocks.forEach((block) => {
      block.removeAttribute("style");
      block.removeAttribute("class");
      block.querySelectorAll<HTMLElement>("[style], font").forEach((el) => {
        if (el.tagName === "FONT") {
          const text = document.createTextNode(el.textContent || "");
          el.replaceWith(text);
        } else {
          el.removeAttribute("style");
        }
      });
    });

    commitEditorHtml(true);
  };

  const applyTextDirection = (dir: "ltr" | "rtl") => {
    setEditorDir(dir);
    setOpenToolbarMenu(null);
    if (editorMode !== "compose" || !editorRef.current) return;
    const blocks = getSelectedBlockElements();
    if (blocks.length > 0) {
      blocks.forEach((block) => {
        block.setAttribute("dir", dir);
        block.style.textAlign = dir === "rtl" ? "right" : "left";
      });
    } else if (editorRef.current.innerHTML.trim() === "") {
      editorRef.current.innerHTML = `<p dir="${dir}" style="text-align:${
        dir === "rtl" ? "right" : "left"
      }"><br></p>`;
    }
    commitEditorHtml(true);
  };

  const insertHtmlAtCursor = (htmlSnippet: string) => {
    if (editorMode === "html") {
      const updated = `${contentHtml}\n${htmlSnippet}`;
      setContentHtml(updated);
      pushHistorySnapshot(updated);
      return;
    }
    const range = ensureEditorSelection();
    if (!editorRef.current) return;
    const before = editorRef.current.innerHTML;
    const inserted = document.execCommand("insertHTML", false, htmlSnippet);
    if (!inserted || editorRef.current.innerHTML === before) {
      if (range) {
        range.deleteContents();
        const fragment = range.createContextualFragment(htmlSnippet);
        const lastChild = fragment.lastChild;
        range.insertNode(fragment);
        if (lastChild) {
          const nextRange = document.createRange();
          nextRange.setStartAfter(lastChild);
          nextRange.collapse(true);
          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(nextRange);
        }
      } else {
        editorRef.current.insertAdjacentHTML("beforeend", htmlSnippet);
      }
    }
    commitEditorHtml(true);
  };

  const handleOpenDialog = (type: "link" | "image" | "video") => {
    saveSelection();
    setStatusError("");
    if (type === "link") {
      const selText = window.getSelection()?.toString() || "";
      setLinkText(selText);
      setLinkUrl("https://");
    } else if (type === "image") {
      setImageUrl("");
      setImageAlt("");
    } else {
      setVideoInput("");
    }
    setInsertDialog(type);
  };

  const handleInsertLink = (e: React.FormEvent) => {
    e.preventDefault();
    const url = linkUrl.trim();
    if (!url) return;
    const safeUrl = /^https?:\/\//i.test(url) || url.startsWith("/") ? url : `https://${url}`;
    const label = (linkText.trim() || safeUrl)
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    insertHtmlAtCursor(
      `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`
    );
    setInsertDialog(null);
  };

  const handleMediaFileUpload = async (
    file: File,
    target: "body-image-modal" | "body-image-direct" | "body-video-direct" | "thumbnail"
  ) => {
    setUploadingMedia(true);
    setStatusError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; kind?: "image" | "video"; error?: string };
      if (!res.ok || !data.url) {
        setStatusError(data.error || "File upload failed.");
        return;
      }
      if (target === "thumbnail") {
        setThumbnail(data.url);
      } else if (target === "body-image-modal") {
        setImageUrl(data.url);
      } else if (target === "body-image-direct") {
        const alt = title.trim() || file.name.replace(/\.[^/.]+$/, "");
        insertHtmlAtCursor(
          `<p><img src="${data.url}" alt="${alt.replace(/"/g, "&quot;")}" class="my-4 h-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-700" /></p>`
        );
        if (!thumbnail.trim()) {
          setThumbnail(data.url);
        }
      } else if (target === "body-video-direct") {
        insertHtmlAtCursor(
          `<div class="my-5 overflow-hidden rounded-xl border border-slate-200 bg-black dark:border-slate-700"><video controls class="w-full max-h-[480px]"><source src="${data.url}" /></video></div>`
        );
      }
    } catch {
      setStatusError("Media upload failed.");
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleInsertImage = (e: React.FormEvent) => {
    e.preventDefault();
    const src = imageUrl.trim();
    if (!src) return;
    const alt = imageAlt.trim().replace(/"/g, "&quot;") || title.trim() || "Engineering diagram";
    insertHtmlAtCursor(
      `<p><img src="${src}" alt="${alt}" class="my-4 h-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-700" /></p>`
    );
    if (setAsThumbnail && !thumbnail.trim()) {
      setThumbnail(src);
    }
    setInsertDialog(null);
  };

  const handleInsertVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const videoId = extractYouTubeId(videoInput);
    if (!videoId) {
      setStatusError("Please enter a valid YouTube URL or 11-character video ID.");
      return;
    }
    insertHtmlAtCursor(
      `<div class="my-5 aspect-video w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"><iframe class="h-full w-full" src="https://www.youtube.com/embed/${videoId}" loading="lazy" allowfullscreen></iframe></div>`
    );
    if (!thumbnail.trim()) {
      setThumbnail(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
    }
    setInsertDialog(null);
  };

  const toggleLabelChip = (label: string) => {
    const current = labelsInput
      .split(",")
      .map((l) => l.trim())
      .filter(Boolean);
    const exists = current.some((l) => l.toLowerCase() === label.toLowerCase());
    const next = exists
      ? current.filter((l) => l.toLowerCase() !== label.toLowerCase())
      : [...current, label];
    setLabelsInput(next.join(", "));
  };

  const resetEditorToNewPost = () => {
    setEditingSlug(null);
    setTitle("");
    setCustomSlug("");
    setSlugTouched(false);
    setContentHtml("");
    setLabelsInput("");
    setPublishedAt(toLocalDateTimeInput());
    setThumbnail("");
    setExcerpt("");
    setPublishedPost(null);
    setStatusError("");
    savedRangeRef.current = null;
    resetHistory("");
    if (editorRef.current) {
      editorRef.current.innerHTML = "";
    }
  };

  const handleEditExistingPost = async (slug: string) => {
    setStatusError("");
    const res = await fetch(`/api/admin/posts/${encodeURIComponent(slug)}`);
    if (!res.ok) {
      setStatusError("Failed to load post for editing.");
      return;
    }
    const data = (await res.json()) as {
      post: {
        slug: string;
        title: string;
        published: string;
        labels: string[];
        thumbnail: string;
        excerpt: string;
        contentHtml: string;
      };
    };
    const p = data.post;
    setEditingSlug(p.slug);
    setTitle(p.title);
    setCustomSlug(p.slug);
    setSlugTouched(false);
    setContentHtml(p.contentHtml);
    setLabelsInput(p.labels.join(", "));
    setPublishedAt(toLocalDateTimeInput(p.published));
    setThumbnail(p.thumbnail);
    setExcerpt(p.excerpt);
    setPublishedPost(null);
    setShowPostsManager(false);
    savedRangeRef.current = null;
    resetHistory(p.contentHtml);
    if (editorRef.current) {
      editorRef.current.innerHTML = p.contentHtml;
    }
  };

  const handleDeletePost = async (slug: string) => {
    if (!window.confirm(`Delete post "${slug}" permanently?`)) return;
    const res = await fetch(`/api/admin/posts/${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setPostsList((prev) => prev.filter((p) => p.slug !== slug));
      if (editingSlug === slug) {
        resetEditorToNewPost();
      }
    }
  };

  const handlePublish = async () => {
    setStatusError("");
    setPublishedPost(null);

    const htmlToSave =
      editorMode === "compose" && editorRef.current
        ? editorRef.current.innerHTML
        : contentHtml;

    if (!title.trim()) {
      setStatusError("Please enter a post Title before publishing.");
      return;
    }
    if (!htmlToSave.trim() || htmlToSave.trim() === "<br>") {
      setStatusError("Please write some post content before publishing.");
      return;
    }

    setPublishing(true);
    try {
      const endpoint = editingSlug
        ? `/api/admin/posts/${encodeURIComponent(editingSlug)}`
        : "/api/admin/posts";
      const method = editingSlug ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          slug: effectiveSlug,
          contentHtml: htmlToSave,
          labels: labelsInput,
          excerpt: excerpt.trim(),
          thumbnail: thumbnail.trim(),
          published: publishedAt ? new Date(publishedAt).toISOString() : undefined,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        post?: { slug: string; title: string };
      };
      if (!res.ok || !data.post) {
        setStatusError(data.error || "Could not publish post.");
        return;
      }

      setPublishedPost({ slug: data.post.slug, title: data.post.title });
      setEditingSlug(data.post.slug);
      setContentHtml(htmlToSave);
    } catch {
      setStatusError("Network error while publishing post.");
    } finally {
      setPublishing(false);
    }
  };

  // --- LOGIN SCREEN ---
  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[72vh] max-w-md items-center px-4 py-12">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-7 shadow-lg dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Admin Blog Editor Login
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sign in to write &amp; publish posts on IRFAN SBE
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                required
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Password
              </label>
              <div className="relative mt-1">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-60"
            >
              {loginLoading ? "Signing in..." : "Login to Post Editor"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredPosts = postsList.filter(
    (p) =>
      !postsSearch.trim() ||
      p.title.toLowerCase().includes(postsSearch.trim().toLowerCase()) ||
      p.labels.some((l) => l.toLowerCase().includes(postsSearch.trim().toLowerCase()))
  );

  // --- BLOGGER-STYLE EDITOR ---
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      {/* 1. Top Admin Bar */}
      <div className="border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              title="Back to Website"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white shadow-sm">
              <FileText className="h-4 w-4" />
            </span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-white">
              IRFAN SBE Post Studio
            </span>
            <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 sm:inline-block dark:bg-slate-800 dark:text-slate-300">
              {currentUser}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowPostsManager(true);
                void loadPosts();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <FileText className="h-3.5 w-3.5" />
              All Posts
            </button>
            <button
              type="button"
              onClick={resetEditorToNewPost}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Plus className="h-3.5 w-3.5" />
              New Post
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-rose-950/40"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* 2. Title Bar + Preview / Publish Buttons (Matching Blogger) */}
      <div className="border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            aria-label="Post Title"
            className="w-full border-b-2 border-orange-500/80 bg-transparent pb-1.5 text-xl font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-orange-600 focus:outline-none dark:text-white"
          />

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Eye className="h-4 w-4" />
              Preview
            </button>
            <button
              type="button"
              disabled={publishing}
              onClick={handlePublish}
              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {publishing ? "Saving..." : editingSlug ? "Update" : "Publish"}
            </button>
          </div>
        </div>

        {/* Status Feedback Banner */}
        {statusError && (
          <div className="mx-auto mt-3 flex max-w-[1440px] items-center justify-between rounded-lg bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
            <span>{statusError}</span>
            <button type="button" onClick={() => setStatusError("")}>
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {publishedPost && (
          <div className="mx-auto mt-3 flex max-w-[1440px] flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200">
            <span className="inline-flex items-center gap-2 font-bold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Post published live: &ldquo;{publishedPost.title}&rdquo;
            </span>
            <div className="flex items-center gap-3">
              <Link
                href={`/posts/${publishedPost.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1 font-bold text-emerald-700 underline dark:text-emerald-300"
              >
                View Live Post
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <Link href="/archive" className="font-semibold underline">
                View in Archive
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* 3. Main Blogger Workspace (Left/Center Toolbar + Paper | Right Post Settings) */}
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        {/* Left/Center Editor Area */}
        <div className="flex min-w-0 flex-col lg:col-span-9">
          {/* Rich Text Formatting Toolbar */}
          <div
            ref={toolbarRef}
            className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-white px-4 py-2 dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Hidden direct upload inputs for Blogger-style "Upload from computer" */}
            <input
              ref={directImageInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void handleMediaFileUpload(file, "body-image-direct");
              }}
            />
            <input
              ref={directVideoInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void handleMediaFileUpload(file, "body-video-direct");
              }}
            />

            <button
              type="button"
              onClick={() => {
                if (editorMode === "compose" && editorRef.current) {
                  const html = editorRef.current.innerHTML;
                  setContentHtml(html);
                  pushHistorySnapshot(html);
                  setEditorMode("html");
                } else {
                  pushHistorySnapshot(contentHtml);
                  setEditorMode("compose");
                }
              }}
              title={editorMode === "compose" ? "Switch to HTML view" : "Switch to Compose view"}
              className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-bold transition ${
                editorMode === "html"
                  ? "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {editorMode === "compose" ? (
                <>
                  <PenLine className="h-3.5 w-3.5" />
                  Compose
                </>
              ) : (
                <>
                  <Code2 className="h-3.5 w-3.5" />
                  HTML
                </>
              )}
            </button>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleUndo}
              title="Undo"
              aria-label="Undo"
              className="rounded p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleRedo}
              title="Redo"
              aria-label="Redo"
              className="rounded p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Redo2 className="h-4 w-4" />
            </button>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />

            {/* Font Type Dropdown */}
            <div className="relative">
              <button
                type="button"
                title="Font type"
                aria-label="Font type"
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                }}
                onClick={() =>
                  setOpenToolbarMenu((prev) => (prev === "font" ? null : "font"))
                }
                className="inline-flex h-7 items-center gap-1 rounded px-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-slate-600 text-[10px] font-extrabold text-white dark:bg-slate-300 dark:text-slate-900">
                  A
                </span>
                <ChevronDown className="h-3 w-3 opacity-70" />
              </button>
              {openToolbarMenu === "font" && (
                <div className="absolute left-0 top-full z-40 mt-1 w-48 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  {FONT_FAMILIES.map((f) => (
                    <button
                      key={f.label}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => applyFontFamily(f.label, f.value)}
                      style={{ fontFamily: f.previewStyle }}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800 ${
                        activeFontLabel === f.label
                          ? "bg-slate-100 font-bold text-slate-900 dark:bg-slate-800 dark:text-white"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      <span>{f.label}</span>
                      {activeFontLabel === f.label && <span className="text-[10px]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Font Size Dropdown */}
            <div className="relative">
              <button
                type="button"
                title="Font size"
                aria-label="Font size"
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                }}
                onClick={() =>
                  setOpenToolbarMenu((prev) => (prev === "size" ? null : "size"))
                }
                className="inline-flex h-7 items-center gap-1 rounded px-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Type className="h-4 w-4" />
                <ChevronDown className="h-3 w-3 opacity-70" />
              </button>
              {openToolbarMenu === "size" && (
                <div className="absolute left-0 top-full z-40 mt-1 w-40 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  {FONT_SIZES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => applyFontSize(s.label, s.value, s.css)}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800 ${
                        activeFontSizeLabel === s.label
                          ? "bg-slate-100 font-bold text-slate-900 dark:bg-slate-800 dark:text-white"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      <span>{s.label}</span>
                      {activeFontSizeLabel === s.label && <span className="text-[10px]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Normal / Heading Size Dropdown */}
            <div className="relative">
              <button
                type="button"
                title="Paragraph & heading style"
                aria-label="Paragraph format"
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                }}
                onClick={() =>
                  setOpenToolbarMenu((prev) => (prev === "heading" ? null : "heading"))
                }
                className="inline-flex h-7 items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <span>{activeHeadingLabel}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
              {openToolbarMenu === "heading" && (
                <div className="absolute left-0 top-full z-40 mt-1 w-44 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  {HEADING_OPTIONS.map((h) => (
                    <button
                      key={h.label}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => applyHeadingBlock(h.label, h.tag)}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800 ${
                        activeHeadingLabel === h.label
                          ? "bg-slate-100 font-bold text-slate-900 dark:bg-slate-800 dark:text-white"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      <span>{h.label}</span>
                      {activeHeadingLabel === h.label && <span className="text-[10px]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => runExec("bold")}
              title="Bold"
              aria-label="Bold"
              aria-pressed={activeMarks.bold}
              className={`rounded p-1.5 transition ${
                activeMarks.bold
                  ? "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              <Bold className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => runExec("italic")}
              title="Italic"
              aria-label="Italic"
              aria-pressed={activeMarks.italic}
              className={`rounded p-1.5 transition ${
                activeMarks.italic
                  ? "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              <Italic className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => runExec("underline")}
              title="Underline"
              aria-label="Underline"
              aria-pressed={activeMarks.underline}
              className={`rounded p-1.5 transition ${
                activeMarks.underline
                  ? "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              <Underline className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => runExec("strikeThrough")}
              title="Strikethrough"
              aria-label="Strikethrough"
              aria-pressed={activeMarks.strikeThrough}
              className={`rounded p-1.5 transition ${
                activeMarks.strikeThrough
                  ? "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              <Strikethrough className="h-4 w-4" />
            </button>

            <input
              type="color"
              aria-label="Text color"
              title="Text color"
              value={textColor}
              onMouseDown={saveSelection}
              onFocus={saveSelection}
              onChange={(e) => {
                const nextColor = e.target.value;
                setTextColor(nextColor);
                runExec("foreColor", nextColor);
              }}
              className="h-6 w-6 cursor-pointer rounded border border-slate-200 bg-transparent p-0.5 dark:border-slate-700"
            />

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />

            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
              }}
              onClick={() => {
                setOpenToolbarMenu(null);
                handleOpenDialog("link");
              }}
              title="Insert link"
              className="rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Link2 className="h-4 w-4" />
            </button>

            {/* Insert Image Dropdown */}
            <div className="relative">
              <button
                type="button"
                title="Insert image"
                aria-label="Insert image"
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                }}
                onClick={() =>
                  setOpenToolbarMenu((prev) => (prev === "image" ? null : "image"))
                }
                className="inline-flex items-center gap-0.5 rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ImagePlus className="h-4 w-4" />
                <ChevronDown className="h-3 w-3 opacity-70" />
              </button>
              {openToolbarMenu === "image" && (
                <div className="absolute left-0 top-full z-40 mt-1 w-52 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      directImageInputRef.current?.click();
                    }}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Upload className="h-4 w-4 text-slate-500" />
                    <span>Upload from computer</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      handleOpenDialog("image");
                    }}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Link2 className="h-4 w-4 text-slate-500" />
                    <span>By URL</span>
                  </button>
                </div>
              )}
            </div>

            {/* Insert Video Dropdown */}
            <div className="relative">
              <button
                type="button"
                title="Insert video"
                aria-label="Insert video"
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                }}
                onClick={() =>
                  setOpenToolbarMenu((prev) => (prev === "video" ? null : "video"))
                }
                className="inline-flex items-center gap-0.5 rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Video className="h-4 w-4" />
                <ChevronDown className="h-3 w-3 opacity-70" />
              </button>
              {openToolbarMenu === "video" && (
                <div className="absolute left-0 top-full z-40 mt-1 w-52 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      directVideoInputRef.current?.click();
                    }}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Upload className="h-4 w-4 text-slate-500" />
                    <span>Upload from computer</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      handleOpenDialog("video");
                    }}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Youtube className="h-4 w-4 text-rose-600" />
                    <span>YouTube</span>
                  </button>
                </div>
              )}
            </div>

            {uploadingMedia && (
              <span className="ml-2 text-[11px] font-semibold text-orange-600">
                Uploading media...
              </span>
            )}

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />

            {/* Alignment Dropdown */}
            <div className="relative">
              <button
                type="button"
                title="Text alignment"
                aria-label="Text alignment"
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                }}
                onClick={() =>
                  setOpenToolbarMenu((prev) => (prev === "align" ? null : "align"))
                }
                className="inline-flex items-center gap-0.5 rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {activeAlign === "center" ? (
                  <AlignCenter className="h-4 w-4" />
                ) : activeAlign === "right" ? (
                  <AlignRight className="h-4 w-4" />
                ) : activeAlign === "justify" ? (
                  <AlignJustify className="h-4 w-4" />
                ) : (
                  <AlignLeft className="h-4 w-4" />
                )}
                <ChevronDown className="h-3 w-3 opacity-70" />
              </button>
              {openToolbarMenu === "align" && (
                <div className="absolute left-0 top-full z-40 mt-1 w-40 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => applyAlignment("left")}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <AlignLeft className="h-4 w-4" />
                    <span>Left align</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => applyAlignment("center")}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <AlignCenter className="h-4 w-4" />
                    <span>Center align</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => applyAlignment("right")}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <AlignRight className="h-4 w-4" />
                    <span>Right align</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => applyAlignment("justify")}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <AlignJustify className="h-4 w-4" />
                    <span>Justify</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => applyIndent(32)}
              title="Increase indent"
              aria-label="Increase indent"
              className="rounded p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <IndentIncrease className="h-4 w-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => applyIndent(-32)}
              title="Decrease indent"
              aria-label="Decrease indent"
              className="rounded p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <IndentDecrease className="h-4 w-4" />
            </button>

            <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />

            {/* More Options (...) Popover Toolbar */}
            <div className="relative">
              <button
                type="button"
                title="More formatting options"
                aria-label="More formatting options"
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                }}
                onClick={() =>
                  setOpenToolbarMenu((prev) => (prev === "more" ? null : "more"))
                }
                className={`rounded p-1.5 transition ${
                  openToolbarMenu === "more"
                    ? "bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>

              {openToolbarMenu === "more" && (
                <div className="absolute left-0 top-full z-40 mt-1.5 flex w-max max-w-[calc(100vw-2rem)] flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 shadow-xl sm:left-auto sm:right-0 sm:flex-nowrap dark:border-slate-700 dark:bg-slate-900">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      runExec("insertUnorderedList");
                    }}
                    title="Bulleted list"
                    aria-label="Bulleted list"
                    className="rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <List className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      runExec("insertOrderedList");
                    }}
                    title="Numbered list"
                    aria-label="Numbered list"
                    className="rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ListOrdered className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      applyHeadingBlock("Quote", "blockquote");
                    }}
                    title="Quote text"
                    aria-label="Quote text"
                    className="rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Quote className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      insertHtmlAtCursor(
                        `<hr class="my-6 border-slate-300 dark:border-slate-700" />`
                      );
                    }}
                    title="Insert jump break / horizontal line"
                    aria-label="Insert horizontal line"
                    className="rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />

                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => applyTextDirection("ltr")}
                    title="Left-to-right layout (English)"
                    aria-label="Left-to-right layout"
                    className={`rounded px-2 py-1 text-[11px] font-bold transition ${
                      editorDir === "ltr"
                        ? "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    LTR
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => applyTextDirection("rtl")}
                    title="Right-to-left layout (Urdu / Arabic)"
                    aria-label="Right-to-left layout"
                    className={`rounded px-2 py-1 text-[11px] font-bold transition ${
                      editorDir === "rtl"
                        ? "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    RTL
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => applyTextDirection(editorDir === "ltr" ? "rtl" : "ltr")}
                    title="Toggle input language direction (LTR / RTL)"
                    aria-label="Toggle input direction"
                    className="inline-flex items-center gap-0.5 rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Globe className="h-4 w-4" />
                    <ChevronDown className="h-3 w-3 opacity-70" />
                  </button>

                  <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />

                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpenToolbarMenu(null);
                      applyClearFormatting();
                    }}
                    title="Clear formatting"
                    aria-label="Clear formatting"
                    className="rounded p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <RemoveFormatting className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Paper Canvas */}
          <div className="flex-1 p-4 sm:p-8">
            <div className="mx-auto min-h-[540px] max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
              {editorMode === "compose" ? (
                <div
                  ref={editorRef}
                  dir={editorDir}
                  contentEditable
                  suppressContentEditableWarning
                  onInput={() => {
                    if (editorRef.current) {
                      const nextHtml = editorRef.current.innerHTML;
                      setContentHtml(nextHtml);
                      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
                      typingTimerRef.current = setTimeout(() => {
                        pushHistorySnapshot(nextHtml);
                      }, 350);
                    }
                  }}
                  onBlur={saveSelection}
                  aria-label="Post content editor"
                  className="min-h-[460px] text-base leading-relaxed text-slate-800 focus:outline-none dark:text-slate-100
                    [&_h1]:mt-6 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-extrabold
                    [&_h2]:mt-5 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold
                    [&_h3]:mt-4 [&_h3]:mb-1.5 [&_h3]:text-lg [&_h3]:font-bold
                    [&_h4]:mt-3 [&_h4]:mb-1 [&_h4]:text-base [&_h4]:font-bold
                    [&_p]:my-2.5 [&_ul]:my-2.5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-2.5 [&_ol]:list-decimal [&_ol]:pl-6
                    [&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-orange-400 [&_blockquote]:pl-4 [&_blockquote]:italic
                    [&_a]:font-semibold [&_a]:text-sky-700 [&_a]:underline dark:[&_a]:text-sky-400"
                />
              ) : (
                <textarea
                  value={contentHtml}
                  onChange={(e) => {
                    const nextHtml = e.target.value;
                    setContentHtml(nextHtml);
                    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
                    typingTimerRef.current = setTimeout(() => {
                      pushHistorySnapshot(nextHtml);
                    }, 350);
                  }}
                  placeholder="<p>Write or paste HTML here...</p>"
                  aria-label="HTML post source"
                  className="min-h-[460px] w-full resize-y bg-transparent font-mono text-xs leading-relaxed text-slate-800 focus:outline-none dark:text-slate-100"
                />
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Post Settings (Matching Blogger) */}
        <aside className="border-t border-slate-200 bg-white p-4 lg:col-span-3 lg:border-l lg:border-t-0 dark:border-slate-800 dark:bg-slate-900">
          <p className="border-b border-slate-100 pb-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
            Post settings
          </p>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {/* Labels */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => setOpenSections((s) => ({ ...s, labels: !s.labels }))}
                className="flex w-full items-center justify-between text-left text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                <span>Labels</span>
                {openSections.labels ? (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {openSections.labels && (
                <div className="mt-2.5 space-y-2.5">
                  <input
                    type="text"
                    value={labelsInput}
                    onChange={(e) => setLabelsInput(e.target.value)}
                    placeholder="Separate labels by commas"
                    className="w-full border-b border-slate-300 bg-transparent pb-1.5 text-xs text-slate-800 focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:text-slate-100"
                  />
                  {existingLabels.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {existingLabels.slice(0, 12).map((lbl) => {
                        const active = labelsInput
                          .split(",")
                          .map((x) => x.trim().toLowerCase())
                          .includes(lbl.toLowerCase());
                        return (
                          <button
                            key={lbl}
                            type="button"
                            onClick={() => toggleLabelChip(lbl)}
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                              active
                                ? "bg-orange-500 text-white"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                            }`}
                          >
                            {lbl}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Published on */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => setOpenSections((s) => ({ ...s, published: !s.published }))}
                className="flex w-full items-center justify-between text-left text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                <span>Published on</span>
                {openSections.published ? (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {openSections.published && (
                <div className="mt-2.5">
                  <input
                    type="datetime-local"
                    value={publishedAt}
                    onChange={(e) => setPublishedAt(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              )}
            </div>

            {/* Links / Permalink */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => setOpenSections((s) => ({ ...s, links: !s.links }))}
                className="flex w-full items-center justify-between text-left text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                <span>Links (Permalink)</span>
                {openSections.links ? (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {openSections.links && (
                <div className="mt-2.5 space-y-1.5">
                  <input
                    type="text"
                    disabled={Boolean(editingSlug)}
                    value={slugTouched ? customSlug : effectiveSlug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setCustomSlug(e.target.value);
                    }}
                    placeholder="custom-post-url-slug"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-800 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <p className="truncate text-[11px] text-slate-500">
                    URL: /posts/{effectiveSlug || "your-post-slug"}
                  </p>
                </div>
              )}
            </div>

            {/* Thumbnail */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => setOpenSections((s) => ({ ...s, thumbnail: !s.thumbnail }))}
                className="flex w-full items-center justify-between text-left text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                <span>Thumbnail Image</span>
                {openSections.thumbnail ? (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {openSections.thumbnail && (
                <div className="mt-2.5 space-y-2">
                  <input
                    type="text"
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    placeholder="https://... or /images/uploads/..."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingMedia ? "Uploading..." : "Upload Cover Image"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleMediaFileUpload(file, "thumbnail");
                      }}
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Search Description */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => setOpenSections((s) => ({ ...s, description: !s.description }))}
                className="flex w-full items-center justify-between text-left text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                <span>Search Description</span>
                {openSections.description ? (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {openSections.description && (
                <div className="mt-2.5">
                  <textarea
                    rows={3}
                    maxLength={240}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Short summary for search & cards (auto-filled if empty)"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Insert Link / Image / Video Modal */}
      {insertDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {insertDialog === "link" && "Insert Link"}
                {insertDialog === "image" && "Insert Image"}
                {insertDialog === "video" && "Insert YouTube Video"}
              </h2>
              <button
                type="button"
                onClick={() => setInsertDialog(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {insertDialog === "link" && (
              <form onSubmit={handleInsertLink} className="mt-4 space-y-3">
                <input
                  type="text"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  placeholder="Text to display"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <input
                  type="text"
                  required
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setInsertDialog(null)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-bold text-white hover:bg-orange-600"
                  >
                    Apply
                  </button>
                </div>
              </form>
            )}

            {insertDialog === "image" && (
              <form onSubmit={handleInsertImage} className="mt-4 space-y-3">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-xs font-bold text-slate-700 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Upload className="h-4 w-4" />
                  {uploadingMedia ? "Uploading image..." : "Upload Image from Computer"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleMediaFileUpload(file, "body-image-modal");
                    }}
                  />
                </label>
                <input
                  type="text"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Or paste Image URL (/images/... or https://...)"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Alt text (optional)"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={setAsThumbnail}
                    onChange={(e) => setSetAsThumbnail(e.target.checked)}
                  />
                  Use as post thumbnail if empty
                </label>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setInsertDialog(null)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-bold text-white hover:bg-orange-600"
                  >
                    Insert Image
                  </button>
                </div>
              </form>
            )}

            {insertDialog === "video" && (
              <form onSubmit={handleInsertVideo} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  value={videoInput}
                  onChange={(e) => setVideoInput(e.target.value)}
                  placeholder="Paste YouTube URL or Video ID"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setInsertDialog(null)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-bold text-white hover:bg-orange-600"
                  >
                    Insert Video
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 p-4 sm:p-8">
          <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                Post Preview
              </span>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <X className="h-4 w-4" />
                Close
              </button>
            </div>
            <h1 className="mt-5 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              {title || "Untitled Post"}
            </h1>
            <div
              className="mt-5 text-base leading-relaxed text-slate-800 dark:text-slate-200 [&_h1]:mt-6 [&_h1]:text-2xl [&_h1]:font-extrabold [&_h2]:mt-5 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-bold [&_h4]:mt-3 [&_h4]:text-base [&_h4]:font-bold [&_p]:my-3 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:font-semibold [&_a]:text-sky-700 [&_a]:underline"
              dangerouslySetInnerHTML={{
                __html:
                  editorMode === "compose" && editorRef.current
                    ? editorRef.current.innerHTML
                    : contentHtml,
              }}
            />
          </div>
        </div>
      )}

      {/* All Posts Manager Modal */}
      {showPostsManager && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 p-4 sm:p-8">
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Manage Published Posts ({postsList.length})
              </h2>
              <div className="flex items-center gap-2">
                <input
                  type="search"
                  value={postsSearch}
                  onChange={(e) => setPostsSearch(e.target.value)}
                  placeholder="Filter posts..."
                  className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPostsManager(false)}
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {loadingPosts ? (
              <p className="py-10 text-center text-sm text-slate-500">Loading posts...</p>
            ) : (
              <div className="mt-4 max-h-[65vh] divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
                {filteredPosts.map((post) => (
                  <div
                    key={post.slug}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {post.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {new Date(post.published).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        • {post.labels.join(", ")}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleEditExistingPost(post.slug)}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <Link
                        href={`/posts/${post.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => void handleDeletePost(post.slug)}
                        className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
