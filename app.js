const profilesContainer = document.querySelector("#profiles-list");

function isExternal(url) {
  return /^https?:\/\//i.test(url);
}

function createProfileCard(profile, index) {
  const article = document.createElement("article");
  article.className = "profile-card";

  const top = document.createElement("div");
  top.className = "card-top";

  const avatar = document.createElement("div");
  avatar.className = `avatar avatar-${index % 4}`;
  avatar.textContent = profile.initials || profile.name.slice(0, 1);

  const number = document.createElement("span");
  number.className = "number";
  number.textContent = String(index + 1).padStart(2, "0");

  top.append(avatar, number);

  const role = document.createElement("p");
  role.className = "role";
  role.textContent = profile.role || "STUDENT";

  const name = document.createElement("h3");
  name.textContent = profile.name;

  const description = document.createElement("p");
  description.className = "card-description";
  description.textContent = profile.description || "";

  const footer = document.createElement("div");
  footer.className = "card-footer";
  if ((profile.links || []).length > 1) footer.classList.add("card-footer-multi");

  const format = document.createElement("span");
  format.className = "format-label";
  format.innerHTML = '<span class="status-dot"></span> Профіль учасника';

  const linkGroup = document.createElement("div");
  linkGroup.className = "link-group";

  (profile.links || []).forEach((item, linkIndex) => {
    const link = document.createElement("a");
    link.className = linkIndex === 0 ? "text-link" : "secondary-link";
    link.href = item.url;
    link.textContent = item.label;
    if (isExternal(item.url)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    if (linkIndex === 0) link.append(" ↗");
    linkGroup.append(link);
  });

  footer.append(format, linkGroup);
  article.append(top, role, name, description, footer);
  return article;
}

if (Array.isArray(profiles) && profiles.length) {
  profilesContainer.replaceChildren(
    ...profiles.map((profile, index) => createProfileCard(profile, index))
  );
} else {
  profilesContainer.textContent = "Поки що профілів немає.";
}
