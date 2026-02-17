const sites = [
  {
    name: "Google",
    url: "https://www.google.com",
    description: "全球常用搜索引擎",
  },
  {
    name: "Bilibili",
    url: "https://www.bilibili.com",
    description: "视频与学习资源社区",
  },
  {
    name: "GitHub",
    url: "https://github.com",
    description: "代码托管与开源协作平台",
  },
  {
    name: "MDN",
    url: "https://developer.mozilla.org/zh-CN/",
    description: "Web 开发文档和教程",
  },
  {
    name: "知乎",
    url: "https://www.zhihu.com",
    description: "问答与知识分享社区",
  },
  {
    name: "掘金",
    url: "https://juejin.cn",
    description: "开发者技术文章社区",
  },
];

const siteList = document.getElementById("siteList");
const searchInput = document.getElementById("searchInput");

function renderSites(keyword = "") {
  const query = keyword.trim().toLowerCase();
  const filtered = sites.filter((site) => {
    const content = `${site.name} ${site.description}`.toLowerCase();
    return content.includes(query);
  });

  siteList.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "未找到匹配站点，请尝试其他关键词。";
    siteList.appendChild(empty);
    return;
  }

  filtered.forEach((site) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const title = document.createElement("h2");
    const desc = document.createElement("p");

    link.className = "site-link";
    link.href = site.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    title.textContent = site.name;
    desc.textContent = site.description;

    link.append(title, desc);
    item.appendChild(link);
    siteList.appendChild(item);
  });
}

searchInput.addEventListener("input", (event) => {
  renderSites(event.target.value);
});

renderSites();
