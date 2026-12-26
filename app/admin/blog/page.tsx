"use client";

import Glyph from '@/components/Glyph'
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import IgboTranslationEditor from "@/components/IgboTranslationEditor";
import { normaliseGoogleDocsPaste, prepareBlogPaste } from "@/lib/blog-editor-paste";
import ArticleContent from "@/components/ArticleContent";
import PostEmailReport, { EmailSummaryLine } from "@/components/PostEmailReport";
import type { PostEmailSummary } from "@/lib/newsletter-queue";
import type { CmsPost } from "@/lib/blog-cms";
import {
  maxQuizOptions,
  newQuizId,
  quizBlockHtml,
  quizLetters,
  readQuizAttribute,
  type BlogQuiz,
} from "@/lib/blog-quiz";
import { newsletterTopics } from "@/lib/newsletter";
import { compressBlogImage, MAX_IMAGE_BYTES } from "@/lib/compress-blog-image";

const fieldClass =
  "w-full rounded-xl border border-ink-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary";
const toolbarButtonClass =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-parchment transition hover:bg-surface hover:text-primary focus-visible:ring-2 focus-visible:ring-primary";
const POSTS_PER_PAGE = 5;

/** Largest article body the save endpoint accepts, in bytes. */
const MAX_ARTICLE_BYTES = 900000;

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
type PostState = "draft" | "published" | "scheduled";
type PublicationMode = "now" | "schedule";

function postState(post: Pick<CmsPost, "status" | "published_at">): PostState {
  if (post.status === "draft") return "draft";
  return post.published_at && new Date(post.published_at).getTime() > Date.now()
    ? "scheduled"
    : "published";
}

function dateTimeInputValue(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

type IconName =
  | "left"
  | "centre"
  | "right"
  | "justify"
  | "quote"
  | "code"
  | "bullets"
  | "numbers"
  | "checklist"
  | "link"
  | "table"
  | "image"
  | "quiz"
  | "clear";

type QuizDraft = BlogQuiz & { editing: boolean };

type NewsletterSendResult = {
  count: number;
  sent: number;
  waiting: number;
  scheduled?: boolean;
  problem?: string;
};

function deliveryMessage(result: NewsletterSendResult) {
  let message = `${result.sent} of ${result.count} subscribers received it now.`;
  if (result.waiting)
    message += ` The other ${result.waiting} are queued and will receive it automatically once the daily email limit resets (usually within a day).`;
  if (result.problem) message += ` Sending paused: ${result.problem}`;
  return message;
}

function EditorIcon({ name }: { name: IconName }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "left")
    return (
      <svg {...common}>
        <path d="M4 6h16M4 10h11M4 14h16M4 18h9" />
      </svg>
    );
  if (name === "centre")
    return (
      <svg {...common}>
        <path d="M4 6h16M7 10h10M4 14h16M8 18h8" />
      </svg>
    );
  if (name === "right")
    return (
      <svg {...common}>
        <path d="M4 6h16M9 10h11M4 14h16M11 18h9" />
      </svg>
    );
  if (name === "justify")
    return (
      <svg {...common}>
        <path d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    );
  if (name === "quote")
    return (
      <svg {...common}>
        <path d="M9.5 11H5.8A1.8 1.8 0 0 0 4 12.8v3.4A1.8 1.8 0 0 0 5.8 18h1.9a1.8 1.8 0 0 0 1.8-1.8V10A4 4 0 0 0 5.5 6M20 11h-3.7a1.8 1.8 0 0 0-1.8 1.8v3.4a1.8 1.8 0 0 0 1.8 1.8h1.9a1.8 1.8 0 0 0 1.8-1.8V10A4 4 0 0 0 16 6" />
      </svg>
    );
  if (name === "code")
    return (
      <svg {...common}>
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
      </svg>
    );
  if (name === "bullets")
    return (
      <svg {...common}>
        <path d="M9 6h11M9 12h11M9 18h11" />
        <circle cx="4.5" cy="6" r="1" fill="currentColor" stroke="none" />
        <circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="4.5" cy="18" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  if (name === "numbers")
    return (
      <svg {...common}>
        <path d="M10 6h10M10 12h10M10 18h10M4 5h1v3M4 11h2l-2 3h2M4 17h2l-2 2h2" />
      </svg>
    );
  if (name === "checklist")
    return (
      <svg {...common}>
        <rect x="3" y="4" width="5" height="5" rx="1" />
        <path d="m4.5 6.5 1.2 1.2L8 5.2M11 6.5h10" />
        <rect x="3" y="14" width="5" height="5" rx="1" />
        <path d="M11 16.5h10" />
      </svg>
    );
  if (name === "link")
    return (
      <svg {...common}>
        <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" />
      </svg>
    );
  if (name === "table")
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="16" rx="1.5" />
        <path d="M3 9h18M9 4v16M15 4v16" />
      </svg>
    );
  if (name === "image")
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="m4 17 5-5 4 4 2-2 5 5" />
      </svg>
    );
  if (name === "quiz")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.6 9.3a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1.1.9-1.1 1.7v.4" />
        <circle cx="12" cy="16.8" r=".7" fill="currentColor" stroke="none" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="m5 5 14 14M19 5 5 19" />
    </svg>
  );
}

function ToolbarButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={toolbarButtonClass}
    >
      {children}
    </button>
  );
}

export default function BlogCmsPage() {
  const [password, setPassword] = useState("");
  const [posts, setPosts] = useState<CmsPost[]>([]);
  const [id, setId] = useState("");
  const [view, setView] = useState<"list" | "editor">("list");
  // /admin/blog?new=1 (the "New post" button on the admin home) opens the editor straight away.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("new")) setView("editor");
  }, []);
  const [title, setTitle] = useState("");
  const [titleIg, setTitleIg] = useState("");
  const [excerptIg, setExcerptIg] = useState("");
  const [bodyIg, setBodyIg] = useState("");
  const [igboApproved, setIgboApproved] = useState(false);
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("Insights");
  const [coverImage, setCoverImage] = useState("");
  const [contentHtml, setContentHtml] = useState("");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadMode, setUploadMode] = useState<"cover" | "article">("cover");
  const [postSearch, setPostSearch] = useState("");
  const [postFilter, setPostFilter] = useState<"all" | PostState>(
    "all",
  );
  const [postPage, setPostPage] = useState(1);
  const [editingStatus, setEditingStatus] = useState<PostState | "">("");
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [publicationMode, setPublicationMode] = useState<PublicationMode>("now");
  const [newsletterTopic, setNewsletterTopic] = useState("Web3");
  const [subscriberTier, setSubscriberTier] = useState<"all" | "free" | "paid">(
    "all",
  );
  const [notifySubscribers, setNotifySubscribers] = useState(true);
  const [testEmail, setTestEmail] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [emailSummaries, setEmailSummaries] = useState<
    Record<string, PostEmailSummary>
  >({});
  const [reportPostId, setReportPostId] = useState("");
  const [quizDraft, setQuizDraft] = useState<QuizDraft | null>(null);
  const [quizError, setQuizError] = useState("");
  const quizBlockRef = useRef<HTMLElement | null>(null);
  const quizRangeRef = useRef<Range | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const categoryOptions = useMemo(
    () => Array.from(new Set(["Web3", "AI", "Technology", "Business", "Lifestyle", ...posts.map((post) => post.category), category].filter(Boolean))).sort(),
    [posts, category],
  );

  useEffect(() => {
    const saved = sessionStorage.getItem("ladyprowess_admin_password") || "";
    setPassword(saved);
    if (saved) {
      loadEmailSummaries(saved);
      fetch("/api/blog-posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "list", password: saved }),
      })
        .then(async (response) => ({
          response,
          data: await parseResponse(response),
        }))
        .then(({ response, data }) =>
          response.ok
            ? setPosts(data.posts || [])
            : setStatus(data.error || "Open the admin dashboard first."),
        )
        .catch(() => setStatus("Could not load blog posts."));
    }
    // The initial load intentionally runs once with the password stored by the admin login.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function parseResponse(response: Response) {
    const text = await response.text();
    try {
      return text ? JSON.parse(text) : {};
    } catch {
      if (response.status === 413 || /request entity too large/i.test(text))
        throw new Error(
          "The server rejected this request for being too large. If you were adding an image, use one under 3 MB; otherwise the article needs to be shorter.",
        );
      throw new Error(
        text.trim().slice(0, 180) || "The server returned an invalid response.",
      );
    }
  }

  async function request(payload: Record<string, unknown>) {
    const response = await fetch("/api/blog-posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, password }),
    });
    const data = await parseResponse(response);
    if (!response.ok)
      throw new Error(data.error || "The request could not be completed.");
    return data;
  }

  async function loadEmailSummaries(value = password) {
    try {
      const response = await fetch("/api/newsletter/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "email-summaries", password: value }),
      });
      const data = await parseResponse(response);
      if (response.ok) setEmailSummaries(data.summaries || {});
    } catch {
      // Email stats are optional; the post list works without them.
    }
  }

  async function loadPosts(value = password) {
    const response = await fetch("/api/blog-posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "list", password: value }),
    });
    const data = await parseResponse(response);
    if (response.ok) {
      setPosts(data.posts || []);
      loadEmailSummaries(value);
    } else
      setStatus(data.error || "Enter your password from the admin dashboard.");
  }

  function format(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    setContentHtml(editorRef.current?.innerHTML || "");
  }

  function clearArticle() {
    const hasContent = Boolean((editorRef.current?.textContent || "").trim() || contentHtml);
    if (!hasContent) return;
    if (!window.confirm("Clear the entire article? This cannot be undone.")) return;
    if (editorRef.current) editorRef.current.innerHTML = "";
    setContentHtml("");
    setStatus("Article content cleared.");
  }

  function addLink() {
    const url = window.prompt("Paste the link");
    if (!url) return;
    format("createLink", /^https?:\/\//i.test(url) ? url : `https://${url}`);
  }

  function addTable() {
    const rowAnswer = window.prompt("How many rows?", "3");
    if (rowAnswer === null) return;
    const columnAnswer = window.prompt("How many columns?", "3");
    if (columnAnswer === null) return;

    const rows = Math.min(Math.max(Number.parseInt(rowAnswer, 10) || 3, 2), 12);
    const columns = Math.min(
      Math.max(Number.parseInt(columnAnswer, 10) || 3, 2),
      8,
    );
    const headingCells = Array.from(
      { length: columns },
      (_, index) => `<th scope="col">Heading ${index + 1}</th>`,
    ).join("");
    const bodyRows = Array.from(
      { length: rows - 1 },
      () =>
        `<tr>${Array.from({ length: columns }, () => "<td>Text</td>").join("")}</tr>`,
    ).join("");
    const table = `<div class="blog-table-wrap"><table><thead><tr>${headingCells}</tr></thead><tbody>${bodyRows}</tbody></table></div><p><br></p>`;

    format("insertHTML", table);
  }

  function addChecklist() {
    editorRef.current?.focus();
    const selection = window.getSelection();
    if (!selection?.rangeCount) return;
    if (selection.isCollapsed) {
      setStatus(
        "Highlight the lines you want to turn into a checklist, then select the checklist icon.",
      );
      return;
    }

    const lines = selection
      .toString()
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (!lines.length) {
      setStatus("Highlight one or more complete lines first.");
      return;
    }

    const escapeText = (value: string) =>
      value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    const items = lines
      .map(
        (line) =>
          `<li><label><input type="checkbox" /><span>${escapeText(line)}</span></label></li>`,
      )
      .join("");
    document.execCommand(
      "insertHTML",
      false,
      `<ul class="blog-checklist">${items}</ul><p><br></p>`,
    );
    setStatus(
      `${lines.length} checklist ${lines.length === 1 ? "item" : "items"} created.`,
    );
    setContentHtml(editorRef.current?.innerHTML || "");
  }

  function openNewQuiz() {
    const selection = window.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    quizRangeRef.current =
      range && editorRef.current?.contains(range.commonAncestorContainer)
        ? range.cloneRange()
        : null;
    quizBlockRef.current = null;
    setQuizError("");
    setQuizDraft({
      id: newQuizId(),
      question: "",
      options: ["", "", "", ""],
      answer: 0,
      explanation: "",
      editing: false,
    });
  }

  function openQuizFromEditor(event: React.MouseEvent<HTMLDivElement>) {
    const block = (event.target as HTMLElement).closest<HTMLElement>(
      ".blog-quiz",
    );
    if (!block || !editorRef.current?.contains(block)) return;
    const quiz = readQuizAttribute(block.getAttribute("data-quiz") || "");
    if (!quiz) return;
    quizBlockRef.current = block;
    setQuizError("");
    setQuizDraft({ ...quiz, id: quiz.id || newQuizId(), editing: true });
  }

  function closeQuiz() {
    setQuizDraft(null);
    quizBlockRef.current = null;
    quizRangeRef.current = null;
  }

  function updateQuizOption(index: number, value: string) {
    if (!quizDraft) return;
    setQuizDraft({
      ...quizDraft,
      options: quizDraft.options.map((option, optionIndex) =>
        optionIndex === index ? value : option,
      ),
    });
  }

  function removeQuizOption(index: number) {
    if (!quizDraft) return;
    const answer =
      quizDraft.answer === index
        ? 0
        : quizDraft.answer > index
          ? quizDraft.answer - 1
          : quizDraft.answer;
    setQuizDraft({
      ...quizDraft,
      options: quizDraft.options.filter((_, optionIndex) => optionIndex !== index),
      answer,
    });
  }

  function saveQuiz() {
    const editor = editorRef.current;
    if (!quizDraft || !editor) return;
    const filled = quizDraft.options
      .map((text, index) => ({ text: text.trim(), index }))
      .filter((option) => option.text);
    const answer = filled.findIndex((option) => option.index === quizDraft.answer);
    if (!quizDraft.question.trim()) return setQuizError("Write the question first.");
    if (filled.length < 2) return setQuizError("Add at least two answer options.");
    if (answer < 0)
      return setQuizError("Select the circle next to the correct answer.");

    const html = quizBlockHtml({
      id: quizDraft.id,
      question: quizDraft.question.trim(),
      options: filled.map((option) => option.text),
      answer,
      explanation: quizDraft.explanation.trim(),
    });
    const block = quizBlockRef.current;
    if (block && editor.contains(block)) {
      block.outerHTML = html;
    } else if (quizRangeRef.current) {
      editor.focus();
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(quizRangeRef.current);
      document.execCommand("insertHTML", false, `${html}<p><br></p>`);
    } else {
      editor.insertAdjacentHTML("beforeend", `${html}<p><br></p>`);
    }
    setContentHtml(editor.innerHTML);
    setStatus(
      quizDraft.editing
        ? "Quiz updated."
        : "Quiz added. Click it in the article whenever you want to edit it.",
    );
    closeQuiz();
  }

  function deleteQuiz() {
    const editor = editorRef.current;
    if (!editor || !quizBlockRef.current) return;
    if (!window.confirm("Delete this quiz from the article?")) return;
    quizBlockRef.current.remove();
    setContentHtml(editor.innerHTML);
    setStatus("Quiz removed.");
    closeQuiz();
  }

  async function pasteFromDocument(event: React.ClipboardEvent<HTMLDivElement>) {
    const html = event.clipboardData.getData("text/html");
    const imageFiles = Array.from(event.clipboardData.items)
      .filter((item) => item.kind === "file" && item.type.startsWith("image/"))
      .map((item) => item.getAsFile())
      .filter((file): file is File => Boolean(file));
    const containsEmbeddedImages = /<img\b[^>]*src=["']data:image\//i.test(html);

    if (!html && !imageFiles.length) return;
    event.preventDefault();

    const selection = window.getSelection();
    const savedRange = selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : null;
    const restoreSelection = () => {
      if (!savedRange) return;
      const currentSelection = window.getSelection();
      currentSelection?.removeAllRanges();
      currentSelection?.addRange(savedRange);
    };

    try {
      setStatus(imageFiles.length || containsEmbeddedImages ? "Uploading pasted image..." : "Pasting article...");
      const cleanedHtml = await prepareBlogPaste(html, imageFiles, uploadBlogImage);
      restoreSelection();
      document.execCommand("insertHTML", false, `${cleanedHtml}<p><br></p>`);

      setContentHtml(editorRef.current?.innerHTML || "");
      setStatus(imageFiles.length || containsEmbeddedImages ? "Image pasted and uploaded." : "Article pasted.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not paste the image.");
    }
  }

  function syncEditor(event: React.FormEvent<HTMLDivElement>) {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      if (target.checked) target.setAttribute("checked", "");
      else target.removeAttribute("checked");
    }
    setContentHtml(editorRef.current?.innerHTML || "");
  }

  function edit(post: CmsPost) {
    setId(post.id);
    setTitle(post.title);
    setTitleIg(post.title_ig || "");
    setExcerptIg(post.excerpt_ig || "");
    setBodyIg(post.body_ig || "");
    setIgboApproved(post.igbo_approved === true);
    setSlug(post.slug);
    setExcerpt(post.excerpt);
    setCategory(post.category);
    setNewsletterTopic(post.newsletter_topic || "Web3");
    setCoverImage(post.cover_image || "");
    setContentHtml(post.content_html);
    setEditingStatus(postState(post));
    setPublishedAt(post.published_at);
    setPublicationMode(postState(post) === "scheduled" ? "schedule" : "now");
    if (editorRef.current) editorRef.current.innerHTML = post.content_html;
    setView("editor");
    window.scrollTo({ top: 0 });
  }

  function clearForm() {
    setId("");
    setTitle("");
    setTitleIg(""); setExcerptIg(""); setBodyIg(""); setIgboApproved(false);
    setSlug("");
    setExcerpt("");
    setCategory("Insights");
    setCoverImage("");
    setContentHtml("");
    setEditingStatus("");
    setPublishedAt(null);
    setPublicationMode("now");
    if (editorRef.current) editorRef.current.innerHTML = "";
  }

  async function sendNewsletter(
    action: "test" | "send" | "catch-up",
    postSlug?: string,
    articleHtml = contentHtml,
    extra: { postId?: string; publishedAt?: string | null } = {},
  ): Promise<NewsletterSendResult> {
    const response = await fetch("/api/newsletter/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        password,
        email: testEmail,
        title,
        excerpt,
        contentHtml: articleHtml,
        topic: newsletterTopic,
        tier: subscriberTier,
        slug: postSlug || slug,
        ...extra,
      }),
    });
    const data = await parseResponse(response);
    if (!response.ok)
      throw new Error(data.error || "Could not send the email.");
    return {
      count: Number(data.count || 0),
      sent: Number(data.sent || 0),
      waiting: Number(data.waiting || 0),
      scheduled: Boolean(data.scheduled),
      problem: data.problem ? String(data.problem) : undefined,
    };
  }

  async function emailMissedSubscribers() {
    if (
      !window.confirm(
        "Email this post to subscribers who have not received it yet? Anyone who already got it will be skipped.",
      )
    )
      return;
    setSaving(true);
    setStatus("Checking who has already received this post...");
    try {
      const compactContent = normaliseGoogleDocsPaste(
        editorRef.current?.innerHTML || contentHtml,
      );
      const result = await sendNewsletter("catch-up", slug, compactContent, {
        postId: id,
      });
      loadEmailSummaries();
      setStatus(
        result.count
          ? deliveryMessage(result)
          : "Every matching subscriber has already received this post.",
      );
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Could not email the subscribers who missed it.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function sendTest() {
    setSaving(true);
    setStatus("");
    try {
      const compactContent = normaliseGoogleDocsPaste(
        editorRef.current?.innerHTML || contentHtml,
      );
      await sendNewsletter("test", undefined, compactContent);
      setStatus(`Test email sent to ${testEmail}.`);
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Could not send the test email.",
      );
    } finally {
      setSaving(false);
    }
  }

  /**
   * Pasted documents can carry their pictures inline as data: URIs. Those
   * inflate the article past the request size limit, and the platform rejects
   * the save with a bare 413 before the app ever sees it. The paste handler
   * lifts them out, but anything reaching the editor another way - a
   * drag-and-drop, an image pasted on its own, a partial upload - would
   * otherwise leave the writer stuck being told to paste the whole document
   * again. Lift whatever is left at save time instead.
   */
  async function liftEmbeddedImages(html: string) {
    if (!/<img[^>]+src=["']data:image\//i.test(html)) return html;
    const parsed = new DOMParser().parseFromString(html, "text/html");
    const embedded = Array.from(parsed.querySelectorAll("img")).filter((image) =>
      /^data:image\//i.test(image.getAttribute("src") || ""),
    );
    if (!embedded.length) return html;

    for (let index = 0; index < embedded.length; index += 1) {
      setStatus(`Uploading pasted image ${index + 1} of ${embedded.length}...`);
      const source = embedded[index].getAttribute("src") || "";
      const blob = await fetch(source).then((response) => response.blob());
      const extension = blob.type.split("/")[1] || "png";
      const file = new File([blob], `pasted-image-${index + 1}.${extension}`, {
        type: blob.type,
      });
      embedded[index].setAttribute("src", await uploadBlogImage(file));
    }
    return parsed.body.innerHTML;
  }

  async function save(postStatus: PostState) {
    setSaving(true);
    setStatus("");
    try {
      // Lift first: normaliseGoogleDocsPaste deletes any img still holding a
      // data: URI, so running it first would silently drop the pictures.
      const compactContent = normaliseGoogleDocsPaste(
        await liftEmbeddedImages(editorRef.current?.innerHTML || contentHtml),
      );
      const articleBytes = new Blob([compactContent]).size;
      if (articleBytes > MAX_ARTICLE_BYTES)
        throw new Error(
          `This article is ${formatBytes(articleBytes)} of text, over the ${formatBytes(MAX_ARTICLE_BYTES)} limit. Split it into two posts, or shorten it.`,
        );
      // Put the lifted markup back in the editor so a retry does not re-upload.
      if (editorRef.current) editorRef.current.innerHTML = compactContent;
      setContentHtml(compactContent);
      if (publicationMode === "schedule" && !publishedAt)
        throw new Error("Choose a publication date and time.");
      const effectivePublishedAt = postStatus === "scheduled"
        ? publishedAt
        : postStatus === "published" && publicationMode === "schedule"
          ? publishedAt
          : postStatus === "published" && editingStatus === "published" && publishedAt
            ? publishedAt
          : postStatus === "published"
            ? new Date().toISOString()
            : null;
      const data = await request({
        action: "save",
        id,
        title,
        slug,
        excerpt,
        category,
        newsletterTopic,
        coverImage,
        contentHtml: compactContent,
        titleIg, excerptIg, bodyIg, igboApproved,
        status: postStatus === "draft" ? "draft" : "published",
        publishedAt: effectivePublishedAt,
      });
      let message =
        postStatus === "scheduled"
          ? `Post scheduled for ${new Date(effectivePublishedAt as string).toLocaleString()}.`
          : postStatus === "published"
          ? id
            ? "Live post updated."
            : "Post published."
          : "Draft saved.";
      // Scheduled posts are queued now and emailed automatically once they go live.
      if (
        (postStatus === "published" || postStatus === "scheduled") &&
        notifySubscribers &&
        editingStatus !== "published"
      ) {
        try {
          const result = await sendNewsletter(
            "send",
            data.post?.slug,
            compactContent,
            { postId: data.post?.id, publishedAt: effectivePublishedAt },
          );
          message += !result.count
            ? " No matching subscribers were found."
            : result.scheduled
              ? ` ${result.count} subscribers will be emailed automatically within a few hours of it going live.`
              : ` ${deliveryMessage(result)}`;
        } catch (emailError) {
          message += ` The post is saved, but the subscriber email failed: ${emailError instanceof Error ? emailError.message : "Unknown email error."}`;
        }
      }
      setStatus(message);
      clearForm();
      await loadPosts();
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not save the post.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function remove(post: CmsPost) {
    if (!window.confirm(`Delete “${post.title}”?`)) return;
    try {
      await request({ action: "delete", id: post.id });
      if (id === post.id) clearForm();
      await loadPosts();
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not delete the post.",
      );
    }
  }

  async function uploadBlogImage(file: File) {
    if (file.size > MAX_IMAGE_BYTES) setStatus("Compressing large image before uploading...");
    file = await compressBlogImage(file);
    const content = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(",")[1]);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
    const response = await fetch("/api/blog-images", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        password,
        name: file.name,
        type: file.type,
        content,
      }),
    });
    const data = await parseResponse(response);
    if (!response.ok) throw new Error(data.error || "Could not upload the image.");
    return String(data.url);
  }

  async function upload(file?: File) {
    if (!file) return;
    setStatus("Uploading image...");
    try {
      const imageUrl = await uploadBlogImage(file);
    if (uploadMode === "cover") setCoverImage(imageUrl);
    else {
      const next = `${editorRef.current?.innerHTML || contentHtml}<p><img src="${imageUrl}" alt="" /></p>`;
      setContentHtml(next);
      if (editorRef.current) editorRef.current.innerHTML = next;
    }
    setStatus("Image uploaded.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not upload the image.");
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  const matchingPosts = posts.filter((post) => {
    const query = postSearch.trim().toLowerCase();
    const matchesText =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query);
    return matchesText && (postFilter === "all" || postState(post) === postFilter);
  });
  const totalPostPages = Math.max(
    1,
    Math.ceil(matchingPosts.length / POSTS_PER_PAGE),
  );
  const safePostPage = Math.min(postPage, totalPostPages);
  const visiblePosts = matchingPosts.slice(
    (safePostPage - 1) * POSTS_PER_PAGE,
    safePostPage * POSTS_PER_PAGE,
  );

  if (!password)
    return (
      <main className="min-h-screen bg-bg">
        
        <div className="mx-auto max-w-lg px-5 py-20 text-center">
          <h1 className="font-display text-2xl font-semibold">
            Open the admin dashboard first
          </h1>
          <a
            href="/admin"
            className="mt-5 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary"
          >
            Go to admin login
          </a>
        </div>
      </main>
    );

  const counts = {
    all: posts.length,
    published: posts.filter((post) => postState(post) === "published").length,
    scheduled: posts.filter((post) => postState(post) === "scheduled").length,
    draft: posts.filter((post) => postState(post) === "draft").length,
  };
  const stateStyle: Record<PostState, string> = {
    published: "bg-[#E6F5EC] text-[#15753F] dark:bg-[#123224] dark:text-[#6FD59B]",
    scheduled: "bg-[#FFF3DC] text-[#8A5200] dark:bg-[#3A2A0E] dark:text-[#F3C26B]",
    draft: "bg-surface-2 text-muted",
  };
  const shortDate = (value: string | null) =>
    value ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
  const publishLabel = saving
    ? "Saving..."
    : publicationMode === "schedule"
      ? publishedAt && new Date(publishedAt).getTime() > Date.now()
        ? editingStatus === "scheduled" ? "Reschedule" : "Schedule"
        : "Publish with date"
      : editingStatus === "published"
        ? "Update"
        : "Publish";
  const sideLabel = "block text-[13px] font-medium text-parchment";
  const sideField = "mt-1.5 w-full rounded-lg border border-ink-border bg-bg px-3 py-2 text-sm outline-none focus:border-primary";

  return (
    <main className="min-h-screen bg-bg">
      {/* ───────── Posts list ───────── */}
      <div className={view === "list" ? "mx-auto max-w-[1180px] px-5 py-8 md:px-8 md:py-10" : "hidden"}>
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-[28px] font-semibold tracking-tight text-parchment md:text-[32px]">Posts</h1>
            <p className="mt-1 text-sm text-muted">Write, schedule and email your blog posts.</p>
          </div>
          <button
            type="button"
            onClick={() => { clearForm(); setView("editor"); window.scrollTo({ top: 0 }); }}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary hover:opacity-90"
          >
            <Glyph name="add" /> New post
          </button>
        </header>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-ink-border">
          <div role="tablist" aria-label="Filter posts" className="-mb-px flex gap-1 overflow-x-auto">
            {([["all", "All"], ["published", "Published"], ["scheduled", "Scheduled"], ["draft", "Drafts"]] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={postFilter === value}
                onClick={() => { setPostFilter(value); setPostPage(1); }}
                className={`flex min-h-11 items-center gap-2 whitespace-nowrap border-b-2 px-3 text-sm font-medium ${postFilter === value ? "border-primary text-parchment" : "border-transparent text-muted hover:text-parchment"}`}
              >
                {label}<span className="rounded-md bg-surface-2 px-1.5 text-xs tabular-nums text-muted">{counts[value]}</span>
              </button>
            ))}
          </div>
          <input
            value={postSearch}
            onChange={(event) => { setPostSearch(event.target.value); setPostPage(1); }}
            placeholder="Search posts"
            aria-label="Search posts"
            className="mb-2 w-full rounded-lg border border-ink-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary sm:w-64"
          />
        </div>

        {status && <p role="status" className="mt-5 rounded-lg border border-ink-border bg-surface px-4 py-3 text-sm text-parchment">{status}</p>}

        <div className="mt-5 overflow-hidden rounded-xl border border-ink-border bg-surface">
          <div className="hidden grid-cols-[minmax(0,1fr)_110px_130px_auto] gap-4 border-b border-ink-border bg-surface-2/60 px-5 py-2.5 text-xs font-medium text-muted md:grid">
            <span>Title</span><span>Status</span><span>Date</span><span className="w-[220px] text-right">Actions</span>
          </div>
          {visiblePosts.length ? (
            <ul>
              {visiblePosts.map((post) => {
                const state = postState(post);
                return (
                  <li key={post.id} className="grid gap-2 border-b border-ink-border px-5 py-4 last:border-b-0 md:grid-cols-[minmax(0,1fr)_110px_130px_auto] md:items-center md:gap-4">
                    <div className="min-w-0">
                      <button type="button" onClick={() => edit(post)} className="block max-w-full truncate text-left text-[15px] font-medium text-parchment hover:text-primary">
                        {post.title || "Untitled"}
                      </button>
                      <p className="mt-0.5 text-xs text-muted">{post.category}{post.newsletter_topic ? ` · ${post.newsletter_topic}` : ""}</p>
                      <EmailSummaryLine summary={emailSummaries[post.id]} scheduled={state === "scheduled"} />
                    </div>
                    <span><span className={`rounded-md px-2 py-0.5 text-xs font-medium capitalize ${stateStyle[state]}`}>{state}</span></span>
                    <span className="text-xs text-muted">{shortDate(state === "draft" ? post.updated_at : post.published_at)}</span>
                    <div className="flex flex-wrap gap-1 md:w-[220px] md:justify-end">
                      <button type="button" onClick={() => edit(post)} className="rounded-md px-2.5 py-1.5 text-xs font-medium text-parchment hover:bg-surface-2">Edit</button>
                      <button type="button" onClick={() => setReportPostId(post.id)} className="rounded-md px-2.5 py-1.5 text-xs font-medium text-parchment hover:bg-surface-2">Report</button>
                      {state === "published" && <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" className="rounded-md px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-surface-2">View</a>}
                      <button type="button" onClick={() => remove(post)} className="rounded-md px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40">Delete</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-5 py-14 text-center">
              <p className="text-sm text-muted">{posts.length ? "No posts match this filter." : "No posts yet."}</p>
              {!posts.length && <button type="button" onClick={() => { clearForm(); setView("editor"); }} className="mt-3 text-sm font-semibold text-primary">Write your first post</button>}
            </div>
          )}
        </div>
        {matchingPosts.length > POSTS_PER_PAGE && (
          <div className="mt-4 flex items-center justify-between">
            <button disabled={safePostPage === 1} onClick={() => setPostPage((page) => Math.max(1, page - 1))} className="rounded-lg border border-ink-border bg-surface px-3 py-1.5 text-sm font-medium disabled:opacity-35">Previous</button>
            <span className="text-sm text-muted">Page {safePostPage} of {totalPostPages}</span>
            <button disabled={safePostPage === totalPostPages} onClick={() => setPostPage((page) => Math.min(totalPostPages, page + 1))} className="rounded-lg border border-ink-border bg-surface px-3 py-1.5 text-sm font-medium disabled:opacity-35">Next</button>
          </div>
        )}
      </div>

      {/* ───────── Editor ───────── */}
      <div className={view === "editor" ? "" : "hidden"}>
        <div className="z-30 border-b border-ink-border bg-surface/95 backdrop-blur lg:sticky lg:top-0">
          <div className="flex min-h-16 flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 md:px-6">
            <button type="button" onClick={() => { setView("list"); window.scrollTo({ top: 0 }); }} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted hover:bg-surface-2 hover:text-parchment">
              <Glyph name="left" /> Posts
            </button>
            <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${editingStatus ? `capitalize ${stateStyle[editingStatus as PostState]}` : "bg-surface-2 text-muted"}`}>{editingStatus || "New post"}</span>
            <div className="ml-auto flex items-center gap-1 sm:gap-2">
              <IgboTranslationEditor uploadImage={uploadBlogImage} key={id || "new"} title={titleIg} excerpt={excerptIg} body={bodyIg} approved={igboApproved} onChange={value => { setTitleIg(value.title); setExcerptIg(value.excerpt); setBodyIg(value.body); setIgboApproved(value.approved); }} />
              <button disabled={saving || !title || !contentHtml} onClick={() => setShowPreview(true)} className="min-h-9 whitespace-nowrap rounded-lg px-2.5 text-sm font-medium text-parchment hover:bg-surface-2 disabled:opacity-40 sm:px-3">Preview</button>
              <button disabled={saving} onClick={() => save("draft")} className="min-h-9 whitespace-nowrap rounded-lg border border-ink-border bg-surface px-3 text-sm font-medium text-parchment hover:border-primary/50 disabled:opacity-50"><span className="sm:hidden">Save</span><span className="hidden sm:inline">Save draft</span></button>
              <button
                disabled={saving}
                onClick={() => save(publicationMode === "schedule" && publishedAt && new Date(publishedAt).getTime() > Date.now() ? "scheduled" : "published")}
                className="min-h-9 whitespace-nowrap rounded-lg bg-primary px-3.5 text-sm font-semibold text-on-primary hover:opacity-90 disabled:opacity-50 sm:px-4"
              >
                {publishLabel}
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="min-w-0 px-5 py-8 md:px-10 md:py-10">
            <div className="mx-auto max-w-[760px]">
              <textarea
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                rows={1}
                aria-label="Post title"
                placeholder="Post title"
                className="w-full resize-none overflow-hidden bg-transparent font-display text-[32px] font-semibold leading-tight tracking-tight text-parchment outline-none placeholder:text-muted/60 md:text-[40px]"
                onInput={(event) => { const el = event.currentTarget; el.style.height = "auto"; el.style.height = `${el.scrollHeight}px`; }}
              />
              <textarea
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
                rows={2}
                aria-label="Short summary"
                placeholder="Add a short summary. It shows on the blog page and in the email."
                className="mt-3 w-full resize-none bg-transparent text-lg leading-7 text-muted outline-none placeholder:text-muted/60"
              />
              <div className="mt-6 rounded-xl border border-ink-border bg-surface focus-within:border-primary/60">
              <div className="sticky top-14 z-20 flex flex-wrap items-center gap-1 rounded-t-xl border-b border-ink-border bg-surface/95 p-1.5 backdrop-blur-xl lg:top-16">
                <select
                  aria-label="Text style"
                  onChange={(event) =>
                    format("formatBlock", event.target.value)
                  }
                  className="h-9 rounded-lg border border-ink-border bg-surface px-2 text-xs"
                >
                  <option value="p">Paragraph</option>
                  <option value="h2">Heading 2</option>
                  <option value="h3">Heading 3</option>
                  <option value="blockquote">Blockquote</option>
                  <option value="pre">Code block</option>
                </select>
                <select
                  aria-label="Font"
                  onChange={(event) => format("fontName", event.target.value)}
                  className="h-9 rounded-lg border border-ink-border bg-surface px-2 text-xs"
                >
                  <option value="Inter">Sans</option>
                  <option value="Georgia">Serif</option>
                  <option value="monospace">Mono</option>
                </select>
                <ToolbarButton label="Bold" onClick={() => format("bold")}>
                  <span className="text-sm font-extrabold">B</span>
                </ToolbarButton>
                <ToolbarButton label="Italic" onClick={() => format("italic")}>
                  <span className="font-serif text-base font-bold italic">
                    I
                  </span>
                </ToolbarButton>
                <ToolbarButton
                  label="Underline"
                  onClick={() => format("underline")}
                >
                  <span className="text-sm font-bold underline underline-offset-2">
                    U
                  </span>
                </ToolbarButton>
                <ToolbarButton
                  label="Blockquote"
                  onClick={() => format("formatBlock", "blockquote")}
                >
                  <EditorIcon name="quote" />
                </ToolbarButton>
                <ToolbarButton
                  label="Code block"
                  onClick={() => format("formatBlock", "pre")}
                >
                  <EditorIcon name="code" />
                </ToolbarButton>
                <span className="mx-1 h-6 w-px bg-ink-border" aria-hidden />
                <ToolbarButton
                  label="Align left"
                  onClick={() => format("justifyLeft")}
                >
                  <EditorIcon name="left" />
                </ToolbarButton>
                <ToolbarButton
                  label="Align centre"
                  onClick={() => format("justifyCenter")}
                >
                  <EditorIcon name="centre" />
                </ToolbarButton>
                <ToolbarButton
                  label="Align right"
                  onClick={() => format("justifyRight")}
                >
                  <EditorIcon name="right" />
                </ToolbarButton>
                <ToolbarButton
                  label="Justify text"
                  onClick={() => format("justifyFull")}
                >
                  <EditorIcon name="justify" />
                </ToolbarButton>
                <span className="mx-1 h-6 w-px bg-ink-border" aria-hidden />
                <ToolbarButton
                  label="Bullet list"
                  onClick={() => format("insertUnorderedList")}
                >
                  <EditorIcon name="bullets" />
                </ToolbarButton>
                <ToolbarButton
                  label="Numbered list"
                  onClick={() => format("insertOrderedList")}
                >
                  <EditorIcon name="numbers" />
                </ToolbarButton>
                <ToolbarButton label="Checklist" onClick={addChecklist}>
                  <EditorIcon name="checklist" />
                </ToolbarButton>
                <ToolbarButton label="Add link" onClick={addLink}>
                  <EditorIcon name="link" />
                </ToolbarButton>
                <ToolbarButton label="Add table" onClick={addTable}>
                  <EditorIcon name="table" />
                </ToolbarButton>
                <ToolbarButton
                  label="Add image"
                  onClick={() => {
                    setUploadMode("article");
                    fileRef.current?.click();
                  }}
                >
                  <EditorIcon name="image" />
                </ToolbarButton>
                <ToolbarButton label="Add quiz" onClick={openNewQuiz}>
                  <EditorIcon name="quiz" />
                </ToolbarButton>
                <ToolbarButton
                  label="Clear article"
                  onClick={clearArticle}
                >
                  <EditorIcon name="clear" />
                </ToolbarButton>
              </div>
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onPaste={pasteFromDocument}
                onInput={syncEditor}
                onChange={syncEditor}
                onClick={openQuizFromEditor}
                data-placeholder="Start writing your article..."
                className="blog-editor min-h-[560px] px-5 py-6 text-[17px] leading-8 outline-none md:px-7"
              />
              </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(event) => upload(event.target.files?.[0])}
          />
          {status && (
            <p className="mt-4 rounded-lg border border-ink-border bg-surface px-4 py-3 text-sm text-parchment">
              {status}
            </p>
          )}
            </div>
          </section>

          <aside aria-label="Post settings" className="border-t border-ink-border bg-surface lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:border-l lg:border-t-0">
            <div className="flex flex-col gap-6 p-5 md:p-6">
              <section className="flex flex-col gap-4">
                <h2 className="text-sm font-semibold text-parchment">Post settings</h2>
                <label className={sideLabel}>URL name
                  <input value={slug} onChange={(event) => setSlug(event.target.value)} className={sideField} placeholder="Made from the title if empty" />
                </label>
                <label className={sideLabel}>Category
                  <input value={category} onChange={(event) => setCategory(event.target.value)} list="blog-category-options" className={sideField} placeholder="Type or choose one" />
                  <datalist id="blog-category-options">{categoryOptions.map((item) => <option key={item} value={item} />)}</datalist>
                </label>
                <div>
                  <label className={sideLabel}>Cover image
                    <input value={coverImage} onChange={(event) => setCoverImage(event.target.value)} className={sideField} placeholder="Image URL" />
                  </label>
                  {/* eslint-disable-next-line @next/next/no-img-element -- the cover can be any pasted URL */}
                  {coverImage && <img src={coverImage} alt="" className="mt-2 aspect-[16/9] w-full rounded-lg border border-ink-border object-cover" />}
                  <div className="mt-2 flex gap-2">
                    <button type="button" onClick={() => { setUploadMode("cover"); fileRef.current?.click(); }} className="rounded-lg border border-ink-border px-3 py-1.5 text-xs font-medium hover:border-primary/50">Upload image</button>
                    {coverImage && <button type="button" onClick={() => setCoverImage("")} className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted hover:bg-surface-2">Remove</button>}
                  </div>
                </div>
              </section>

              <div className="border-t border-ink-border pt-6">
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-semibold text-parchment">Publish</legend>
                {([
                  { value: "now", title: "Right away", copy: "Goes live when you press Publish" },
                  { value: "schedule", title: "On a date", copy: "Pick a future or earlier date" },
                ] as const).map((option) => (
                  <label key={option.value} className={`flex cursor-pointer gap-3 rounded-lg border p-3 ${publicationMode === option.value ? "border-primary bg-primary/[0.05]" : "border-ink-border hover:border-primary/40"}`}>
                    <input
                      type="radio"
                      name="publication-mode"
                      checked={publicationMode === option.value}
                      onChange={() => {
                        setPublicationMode(option.value);
                        if (option.value === "schedule" && !publishedAt)
                          setPublishedAt(new Date(Date.now() + 60 * 60 * 1000).toISOString());
                      }}
                      className="mt-0.5 h-4 w-4 accent-primary"
                    />
                    <span><b className="block text-sm font-medium text-parchment">{option.title}</b><span className="text-xs text-muted">{option.copy}</span></span>
                  </label>
                ))}
                {publicationMode !== "now" && (
                  <label className={`${sideLabel} mt-2`}>Date and time
                    <input type="datetime-local" value={dateTimeInputValue(publishedAt)} onChange={(event) => setPublishedAt(event.target.value ? new Date(event.target.value).toISOString() : null)} className={sideField} />
                  </label>
                )}
              </fieldset>
              </div>

              <section className="flex flex-col gap-4 border-t border-ink-border pt-6">
                <h2 className="text-sm font-semibold text-parchment">Newsletter</h2>
                <label className="flex items-start gap-3 text-sm text-parchment">
                  <input type="checkbox" checked={notifySubscribers} onChange={(event) => setNotifySubscribers(event.target.checked)} className="mt-0.5 h-4 w-4 accent-primary" />
                  Email subscribers when this post is first published
                </label>
                <label className={sideLabel}>Send to
                  <select value={newsletterTopic} onChange={(event) => setNewsletterTopic(event.target.value)} className={sideField}>
                    <option value="All">All subscribers</option>
                    {newsletterTopics.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>
                <label className={sideLabel}>Access
                  <select value={subscriberTier} onChange={(event) => setSubscriberTier(event.target.value as "all" | "free" | "paid")} className={sideField}>
                    <option value="all">Free and paid</option>
                    <option value="free">Free only</option>
                    <option value="paid">Paid only</option>
                  </select>
                </label>
                <p className="text-xs leading-5 text-muted">Web3 posts are sent from Lady Prowess from Decode Web3. Choose All subscribers when the post should go to every active email.</p>
                <div>
                  <label className={sideLabel}>Send a test to
                    <input type="email" value={testEmail} onChange={(event) => setTestEmail(event.target.value)} className={sideField} placeholder="Your email address" />
                  </label>
                  <button disabled={saving || !testEmail || !title || !contentHtml} onClick={sendTest} className="mt-2 w-full rounded-lg border border-ink-border px-3 py-2 text-sm font-medium text-parchment hover:border-primary/50 disabled:opacity-40">Send test email</button>
                </div>
                {editingStatus === "published" && (
                  <button disabled={saving || !title || !contentHtml} onClick={emailMissedSubscribers} className="w-full rounded-lg border border-ink-border px-3 py-2 text-sm font-medium text-parchment hover:border-primary/50 disabled:opacity-40">Email subscribers who missed it</button>
                )}
              </section>

              {editingStatus === "published" && slug && (
                <a href={`/blog/${slug}`} target="_blank" rel="noopener noreferrer" className="border-t border-ink-border pt-6 text-sm font-medium text-primary hover:underline">
                  View the live post <Glyph name="external" />
                </a>
              )}
            </div>
          </aside>
        </div>
          {showPreview && (
            <div
              className="fixed inset-0 z-[100] overflow-y-auto bg-black/55 p-4 md:p-10"
              role="dialog"
              aria-modal="true"
              aria-label="Blog post preview"
            >
              <div className="mx-auto max-w-4xl rounded-3xl bg-surface p-6 shadow-2xl md:p-10">
                <div className="flex items-center justify-between gap-4 border-b border-ink-border pb-5">
                  <p className="font-head text-xs font-bold uppercase tracking-wider text-primary">
                    Unpublished preview
                  </p>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="rounded-full border border-ink-border px-4 py-2 text-sm font-semibold"
                  >
                    Close
                  </button>
                </div>
                {coverImage && (
                  <img
                    src={coverImage}
                    alt=""
                    className="mt-7 aspect-[16/8] w-full rounded-2xl object-cover"
                  />
                )}
                <article className="mx-auto max-w-3xl py-10">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    {category}
                  </p>
                  <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight md:text-4xl">
                    {title || "Untitled post"}
                  </h1>
                  <p className="mt-5 text-lg leading-8 text-muted">{excerpt}</p>
                  <div className="mt-9 border-t border-ink-border pt-9">
                    <ArticleContent html={contentHtml} />
                  </div>
                </article>
              </div>
            </div>
          )}
          {reportPostId && (
            <PostEmailReport
              postId={reportPostId}
              password={password}
              onClose={() => setReportPostId("")}
            />
          )}
          {quizDraft && (
            <div
              className="fixed inset-0 z-[100] overflow-y-auto bg-black/55 p-4 md:p-10"
              role="dialog"
              aria-modal="true"
              aria-labelledby="quiz-dialog-title"
              onKeyDown={(event) => event.key === "Escape" && closeQuiz()}
            >
              <div className="mx-auto max-w-xl rounded-3xl bg-surface p-6 shadow-2xl md:p-8">
                <p className="font-head text-[11px] uppercase tracking-[.14em] text-primary">
                  Interactive quiz
                </p>
                <h2
                  id="quiz-dialog-title"
                  className="mt-2 font-display text-2xl font-semibold"
                >
                  {quizDraft.editing ? "Edit quiz" : "Add a quiz"}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Readers pick an answer on the website. A correct answer gets a
                  confetti celebration, and a wrong one shows the correct answer.
                  Email subscribers see the question with a button to answer it
                  on the website.
                </p>
                <label className="mt-6 block text-sm font-semibold">
                  Question
                  <textarea
                    autoFocus
                    value={quizDraft.question}
                    onChange={(event) =>
                      setQuizDraft({ ...quizDraft, question: event.target.value })
                    }
                    className={`mt-2 min-h-20 ${fieldClass}`}
                    placeholder="What question should readers answer?"
                  />
                </label>
                <fieldset className="mt-5">
                  <legend className="text-sm font-semibold">Answer options</legend>
                  <p className="mt-1 text-xs text-muted">
                    Select the circle next to the correct answer.
                  </p>
                  <div className="mt-3 space-y-2">
                    {quizDraft.options.map((option, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-2 rounded-xl border p-2 ${quizDraft.answer === index ? "border-emerald-500 bg-emerald-50" : "border-ink-border"}`}
                      >
                        <label className="flex shrink-0 cursor-pointer items-center gap-2 pl-1 text-xs font-semibold">
                          <input
                            type="radio"
                            name="quiz-correct-answer"
                            checked={quizDraft.answer === index}
                            onChange={() =>
                              setQuizDraft({ ...quizDraft, answer: index })
                            }
                            className="h-4 w-4 accent-emerald-600"
                          />
                          <span className="sr-only">
                            Mark option {quizLetters[index]} as the correct answer
                          </span>
                          <span aria-hidden className="w-4 text-center font-head">
                            {quizLetters[index]}
                          </span>
                        </label>
                        <input
                          value={option}
                          onChange={(event) =>
                            updateQuizOption(index, event.target.value)
                          }
                          aria-label={`Option ${quizLetters[index]}`}
                          placeholder={`Option ${quizLetters[index]}`}
                          className="min-w-0 flex-1 rounded-lg border border-transparent bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
                        />
                        {quizDraft.options.length > 2 && (
                          <button
                            type="button"
                            onClick={() => removeQuizOption(index)}
                            aria-label={`Remove option ${quizLetters[index]}`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-lg text-muted hover:bg-red-50 hover:text-red-600"
                          >
                            <Glyph name="close" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {quizDraft.options.length < maxQuizOptions && (
                    <button
                      type="button"
                      onClick={() =>
                        setQuizDraft({
                          ...quizDraft,
                          options: [...quizDraft.options, ""],
                        })
                      }
                      className="mt-3 rounded-full border border-ink-border px-4 py-2 text-xs font-semibold hover:border-primary"
                    >
                      <Glyph name="add" /> Add option
                    </button>
                  )}
                </fieldset>
                <label className="mt-5 block text-sm font-semibold">
                  Explanation <span className="font-normal text-muted">(optional)</span>
                  <textarea
                    value={quizDraft.explanation}
                    onChange={(event) =>
                      setQuizDraft({ ...quizDraft, explanation: event.target.value })
                    }
                    className={`mt-2 min-h-20 ${fieldClass}`}
                    placeholder="Shown after the reader answers, e.g. why this is the right answer"
                  />
                </label>
                {quizError && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {quizError}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={saveQuiz}
                    className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary"
                  >
                    {quizDraft.editing ? "Update quiz" : "Insert quiz"}
                  </button>
                  <button
                    type="button"
                    onClick={closeQuiz}
                    className="rounded-full border border-ink-border px-6 py-3 text-sm font-semibold hover:border-primary"
                  >
                    Cancel
                  </button>
                  {quizDraft.editing && (
                    <button
                      type="button"
                      onClick={deleteQuiz}
                      className="ml-auto rounded-full px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      Delete quiz
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
      </div>
    </main>
  );
}
