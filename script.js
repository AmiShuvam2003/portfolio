window.onload = function () {
  console.log("Page is fully loaded");

  const profileToggle = document.getElementById("profileToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");

  console.log("profileToggle:", profileToggle);
  console.log("dropdownMenu:", dropdownMenu);

  profileToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownMenu.style.display =
      dropdownMenu.style.display === "block" ? "none" : "block";
  });

  document.addEventListener("click", (e) => {
    if (!profileToggle.contains(e.target)) {
      dropdownMenu.style.display = "none";
    }
  });
};



// Email link. On phones it opens the mail app; on PCs and laptops it opens
// Gmail in the browser. The address is assembled at runtime so it never
// appears in the HTML (keeps simple scraper bots from harvesting it).
document.addEventListener("DOMContentLoaded", () => {
  const link = document.getElementById("email-link");
  if (!link) return;

  const address = link.dataset.user + "@" + link.dataset.domain;
  const isPhone =
    (navigator.userAgentData && navigator.userAgentData.mobile) ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  if (isPhone) {
    link.href = "mailto:" + address;
  } else {
    link.href =
      "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(address);
    link.target = "_blank";
    link.rel = "noopener";
  }
});
