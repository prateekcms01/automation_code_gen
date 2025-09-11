// Set the API base URL depending on how you serve the files
// const BASE_URL = "http://localhost:7000"; // Change to "" if served by the same server
// const BASE_URL = "https://automation-code-gen-2.onrender.com/";

const dotenv = require("dotenv");
dotenv.config();

const BASE_URL =
  process.env.BASE_URL || "https://automation-code-gen-2.onrender.com";

let active = {
  path: `${BASE_URL}/api/automation/generate-code`,
  resultKey: "code",
};

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const path = btn.dataset.path;
    active = { path: `${BASE_URL}${path}`, resultKey: btn.dataset.result };
  });
});

const desc = document.getElementById("desc");
const out = document.getElementById("out");
const errBox = document.getElementById("err");
const status = document.getElementById("status");
const genBtn = document.getElementById("gen");
const clrBtn = document.getElementById("clr");
const cpyBtn = document.getElementById("cpy");
const dlBtn = document.getElementById("download");

function setStatus(text) {
  status.textContent = text || "";
}

async function postJSON(url, payload) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json();
}

genBtn.addEventListener("click", async () => {
  errBox.style.display = "none";
  errBox.textContent = "";
  setStatus("Generating...");
  out.textContent = "Generating...";

  try {
    const data = await postJSON(active.path, { description: desc.value || "" });
    out.textContent = data[active.resultKey] || "";
    setStatus("Done");
  } catch (e) {
    out.textContent = "";
    errBox.textContent = e?.message || "Request failed";
    errBox.style.display = "block";
    setStatus("Failed");
  }
});

clrBtn.addEventListener("click", () => {
  out.textContent = "";
  errBox.style.display = "none";
  errBox.textContent = "";
  setStatus("");
});

cpyBtn.addEventListener("click", async () => {
  const text = out.textContent || "";
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    setStatus("Copied");
    setTimeout(() => setStatus(""), 1200);
  } catch (e) {
    console.error("Copy failed", e);
    setStatus("Copy failed");
  }
});

dlBtn.addEventListener("click", () => {
  const text = out.textContent || "";
  if (!text) return;
  const ext =
    active.resultKey === "apiSpec"
      ? "yaml"
      : active.resultKey === "query"
      ? "sql"
      : "txt";
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `automation-${active.resultKey}.${ext}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});
