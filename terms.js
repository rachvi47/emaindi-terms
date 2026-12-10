// Follow the theme chosen in emaindi Settings (saved as "theme")
try { document.documentElement.dataset.theme = localStorage.getItem("theme") || "light"; } catch (e) {}

// Build the numbered contents list from the section headings
const list = document.createElement("ol");
document.querySelectorAll("main section").forEach((section) => {
  const link = document.createElement("a");
  link.href = "https://emaindi-down.vercel.app/" + section.id;
  link.textContent = section.querySelector("h2").textContent;
  const item = document.createElement("li");
  item.appendChild(link);
  list.appendChild(item);
});
document.getElementById("toc").appendChild(list);

// Back arrow: return to the previous page if there is one, otherwise go to the link (login.html)
document.getElementById("back").addEventListener("click", (e) => {
  if (document.referrer.startsWith(location.origin + "/") && history.length > 1) {
    e.preventDefault();
    history.back();
  }
});
