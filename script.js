// ⚠️ Remplace par ton URL Render une fois déployé
const API_BASE = "https://video-downloader-backend-jop2.onrender.com";

let selectedFormat = "mp4";

function selectFormat(format, btn) {
  selectedFormat = format;
  document.querySelectorAll(".format-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

function isValidUrl(url) {
  return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be|tiktok\.com|instagram\.com)/.test(url);
}

async function downloadVideo() {
  const url = document.getElementById("video-url").value.trim();
  const btn = document.getElementById("download-btn");
  const btnText = document.getElementById("btn-text");
  const loading = document.getElementById("loading");
  const errorBox = document.getElementById("error");

  errorBox.style.display = "none";

  if (!url || !isValidUrl(url)) {
    errorBox.textContent = "Lien invalide. Utilise un lien YouTube, TikTok ou Instagram.";
    errorBox.style.display = "block";
    return;
  }

  btn.disabled = true;
  btnText.textContent = "Traitement...";
  loading.style.display = "block";

  try {
    const response = await fetch(`${API_BASE}/api/download`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, format: selectedFormat }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Erreur de téléchargement");
    }

    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = `video.${selectedFormat}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } catch (err) {
    errorBox.textContent = err.message;
    errorBox.style.display = "block";
  } finally {
    btn.disabled = false;
    btnText.textContent = "Télécharger";
    loading.style.display = "none";
  }
}
