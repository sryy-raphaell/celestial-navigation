const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const media = mediaDatabase.find((item) => item.id === id);

if (media) {
  document.getElementById("media-title").textContent = media.title;
  document.getElementById("media-date").textContent = media.date;
  document.getElementById("media-source").textContent = media.source;
  document.getElementById("media-type").textContent = media.type;
  document.getElementById("media-description").textContent = media.description;

  const container = document.getElementById("media-container");

  let element;

  if (media.type === "image" || media.type === "gif") {
    element = document.createElement("img");
    element.src = media.src;
  } else if (media.type === "video") {
    element = document.createElement("video");
    element.src = media.src;
    element.controls = true;
  } else if (media.type === "audio") {
    element = document.createElement("audio");
    element.src = media.src;
    element.controls = true;
  }

  element.style.maxWidth = "100%";
  container.appendChild(element);

  // Download button
  const downloadBtn = document.getElementById("download-btn");
  downloadBtn.href = media.src;
  downloadBtn.setAttribute("download", "");

  // Related media
  const relatedContainer = document.getElementById("related-container");
  media.related.forEach((relId) => {
    const rel = mediaDatabase.find((item) => item.id === relId);
    if (rel) {
      const link = document.createElement("a");
      link.href = `media.html?id=${rel.id}`;
      link.textContent = rel.title;
      link.style.display = "block";
      link.style.margin = "0.5rem 0";
      relatedContainer.appendChild(link);
    }
  });
} else {
  document.body.innerHTML = "<h1>Media Not Found</h1>";
}
