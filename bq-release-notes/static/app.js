const state = {
  items: [],
  selectedIndex: -1,
};

const releaseList = document.querySelector("#release-list");
const statusText = document.querySelector("#status");
const postText = document.querySelector("#post-text");
const tweetLink = document.querySelector("#tweet-link");
const refreshButton = document.querySelector("#refresh-button");
const exportButton = document.querySelector("#export-button");
const copyPostButton = document.querySelector("#copy-post-button");
const themeToggle = document.querySelector("#theme-toggle");

refreshButton.addEventListener("click", loadReleaseNotes);
exportButton.addEventListener("click", exportCsv);
copyPostButton.addEventListener("click", () => copyText(postText.value));
postText.addEventListener("input", updateTweetLink);
themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", themeToggle.checked);
  localStorage.setItem("bqReleaseTheme", themeToggle.checked ? "dark" : "light");
});

restoreTheme();
loadReleaseNotes();

async function loadReleaseNotes() {
  setLoading(true);

  try {
    const response = await fetch("/api/releases", { cache: "no-store" });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "Could not load release notes.");
    }

    state.items = payload.items || [];
    state.selectedIndex = state.items.length ? 0 : -1;
    renderItems();

    if (state.selectedIndex >= 0) {
      composePost(state.items[state.selectedIndex], state.selectedIndex);
    }

    const fetchedAt = payload.fetchedAt ? new Date(payload.fetchedAt).toLocaleString() : "just now";
    statusText.textContent = `${payload.count} release notes loaded. Last refresh: ${fetchedAt}.`;
  } catch (error) {
    releaseList.innerHTML = "";
    statusText.textContent = error.message;
  } finally {
    setLoading(false);
  }
}

function renderItems() {
  releaseList.innerHTML = "";

  state.items.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "release-card";
    article.dataset.selected = String(index === state.selectedIndex);

    const date = document.createElement("p");
    date.className = "date";
    date.textContent = formatDate(item.published);

    const title = document.createElement("h2");
    title.textContent = item.title;

    const summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = item.summary || "No summary was included in this feed item.";

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const composeButton = document.createElement("button");
    composeButton.type = "button";
    composeButton.textContent = "Compose";
    composeButton.addEventListener("click", () => composePost(item, index));

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy";
    copyButton.addEventListener("click", () => copyText(buildPost(item)));

    const link = document.createElement("a");
    link.href = item.link || "#";
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "Source";

    actions.append(composeButton, copyButton, link);
    article.append(date, title, summary, actions);
    releaseList.append(article);
  });
}

function composePost(item, index) {
  state.selectedIndex = index;
  postText.value = buildPost(item);
  updateTweetLink();
  renderSelection();
}

function buildPost(item) {
  const summary = item.summary ? trimToSentence(item.summary) : "A new BigQuery release note is available.";
  const link = item.link || "";
  return `BigQuery update: ${item.title}\n\n${summary}\n\n${link}`.trim();
}

function trimToSentence(text) {
  const maxLength = 180;
  if (text.length <= maxLength) {
    return text;
  }

  const truncated = text.slice(0, maxLength);
  const sentenceEnd = Math.max(
    truncated.lastIndexOf("."),
    truncated.lastIndexOf("!"),
    truncated.lastIndexOf("?")
  );

  return `${truncated.slice(0, sentenceEnd > 80 ? sentenceEnd + 1 : maxLength).trim()}...`;
}

function renderSelection() {
  document.querySelectorAll(".release-card").forEach((card, index) => {
    card.dataset.selected = String(index === state.selectedIndex);
  });
}

function updateTweetLink() {
  tweetLink.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(postText.value)}`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    statusText.textContent = "Copied to clipboard.";
  } catch (error) {
    postText.value = text;
    postText.focus();
    postText.select();
    statusText.textContent = "Clipboard access was blocked. The text is selected and ready to copy.";
  }
}

function exportCsv() {
  if (!state.items.length) {
    statusText.textContent = "No release notes are available to export.";
    return;
  }

  const rows = [["Title", "Published", "Summary", "Link"], ...state.items.map((item) => [
    item.title,
    item.published,
    item.summary,
    item.link,
  ])];

  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = "bigquery-release-notes.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  return `"${String(value || "").replaceAll('"', '""')}"`;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value || "Undated";
  }
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function setLoading(isLoading) {
  refreshButton.disabled = isLoading;
  refreshButton.textContent = isLoading ? "Loading..." : "Refresh";
}

function restoreTheme() {
  const savedTheme = localStorage.getItem("bqReleaseTheme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  themeToggle.checked = savedTheme ? savedTheme === "dark" : prefersDark;
  document.body.classList.toggle("dark", themeToggle.checked);
}
