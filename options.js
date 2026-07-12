document.addEventListener("DOMContentLoaded", () => {
  setupYoutubeToggles();
  setupInstagramToggles();
  setupAmazonToggles();
  setupWebBlackWhiteToggle();
});

function setupYoutubeToggles() {
  /* Black & White */
  const ytBlackWhiteToggle = document.getElementById("ytBlackWhiteToggle");
  if (!ytBlackWhiteToggle) return;
  chrome.storage.sync.get(["ytBlackWhiteEnabled"], function (result) {
    const isEnabled =
      result.ytBlackWhiteEnabled !== undefined
        ? result.ytBlackWhiteEnabled
        : false;
    ytBlackWhiteToggle.checked = isEnabled;
  });

  ytBlackWhiteToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set({ ytBlackWhiteEnabled: newState }, function () {});

    reloadYoutube();
  });

  /* Blur */
  const ytBlurToggle = document.getElementById("ytBlurToggle");
  if (!ytBlurToggle) return;
  chrome.storage.sync.get(["ytBlurEnabled"], function (result) {
    const isEnabled =
      result.ytBlurEnabled !== undefined ? result.ytBlurEnabled : false;
    ytBlurToggle.checked = isEnabled;
  });

  ytBlurToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set({ ytBlurEnabled: newState }, function () {});

    reloadYoutube();
  });

  /* Delayed Click*/
  const ytDelayedClickToggle = document.getElementById("ytDelayedClickToggle");
  if (!ytDelayedClickToggle) return;
  chrome.storage.sync.get(["ytDelayedClickEnabled"], function (result) {
    const isEnabled =
      result.ytDelayedClickEnabled !== undefined
        ? result.ytDelayedClickEnabled
        : false;
    ytDelayedClickToggle.checked = isEnabled;
  });

  ytDelayedClickToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set(
      { ytDelayedClickEnabled: newState },
      function () {},
    );

    reloadYoutube();
  });

  /* Youtube Show Comments */
  const ytCommentsToggle = document.getElementById("ytCommentsToggle");
  if (!ytCommentsToggle) return;
  chrome.storage.sync.get(["ytCommentsEnabled"], function (result) {
    const isEnabled =
      result.ytCommentsEnabled !== undefined ? result.ytCommentsEnabled : false;
    ytCommentsToggle.checked = isEnabled;
  });

  ytCommentsToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set({ ytCommentsEnabled: newState }, function () {});

    reloadYoutube();
  });
}

function reloadYoutube() {
  chrome.tabs.query({}, function (tabs) {
    tabs.forEach((tab) => {
      if (!tab.url) return;

      try {
        const urlObj = new URL(tab.url);
        const hostname = urlObj.hostname;

        if (hostname.includes("youtube.") && tab.id) {
          chrome.tabs.reload(tab.id);
        }
      } catch (e) {
        console.error("Skipping unparseable tab URL structure:", e);
      }
    });
  });
}

function setupInstagramToggles() {
  const instaBlackWhiteToggle = document.getElementById(
    "instaBlackWhiteToggle",
  );
  if (!instaBlackWhiteToggle) return;
  chrome.storage.sync.get(["instaBlackWhiteEnabled"], function (result) {
    const isEnabled =
      result.instaBlackWhiteEnabled !== undefined
        ? result.instaBlackWhiteEnabled
        : false;
    instaBlackWhiteToggle.checked = isEnabled;
  });

  instaBlackWhiteToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set(
      { instaBlackWhiteEnabled: newState },
      function () {},
    );

    reloadInsta();
  });

  /* Blur */
  const instaBlurToggle = document.getElementById("instaBlurToggle");
  if (!instaBlurToggle) return;
  chrome.storage.sync.get(["instaBlurEnabled"], function (result) {
    const isEnabled =
      result.instaBlurEnabled !== undefined ? result.instaBlurEnabled : false;
    instaBlurToggle.checked = isEnabled;
  });

  instaBlurToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set({ instaBlurEnabled: newState }, function () {});

    reloadInsta();
  });

  /* Delayed Click*/
  const instaDelayedClickToggle = document.getElementById(
    "instaDelayedClickToggle",
  );
  if (!instaDelayedClickToggle) return;
  chrome.storage.sync.get(["instaDelayedClickEnabled"], function (result) {
    const isEnabled =
      result.instaDelayedClickEnabled !== undefined
        ? result.instaDelayedClickEnabled
        : false;
    instaDelayedClickToggle.checked = isEnabled;
  });

  instaDelayedClickToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set(
      { instaDelayedClickEnabled: newState },
      function () {},
    );

    reloadInsta();
  });

  /* Choppy Video*/
  const instaChoppyVideoToggle = document.getElementById(
    "instaChoppyVideoToggle",
  );
  if (!instaChoppyVideoToggle) return;
  chrome.storage.sync.get(["instaChoppyVideoEnabled"], function (result) {
    const isEnabled =
      result.instaChoppyVideoEnabled !== undefined
        ? result.instaChoppyVideoEnabled
        : false;
    instaChoppyVideoToggle.checked = isEnabled;
  });

  instaChoppyVideoToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set(
      { instaChoppyVideoEnabled: newState },
      function () {},
    );

    reloadInsta();
  });

  /* Insta Show Stories */
  const instaStoriesToggle = document.getElementById("instaStoriesToggle");
  if (!instaStoriesToggle) return;
  chrome.storage.sync.get(["instaStoriesEnabled"], function (result) {
    const isEnabled =
      result.instaStoriesEnabled !== undefined
        ? result.instaStoriesEnabled
        : false;
    instaStoriesToggle.checked = isEnabled;
  });

  instaStoriesToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set({ instaStoriesEnabled: newState }, function () {});

    reloadInsta();
  });

  /* Insta Show Posts */
  const instaPostsToggle = document.getElementById("instaPostsToggle");
  if (!instaPostsToggle) return;
  chrome.storage.sync.get(["instaPostsEnabled"], function (result) {
    const isEnabled =
      result.instaPostsEnabled !== undefined ? result.instaPostsEnabled : false;
    instaPostsToggle.checked = isEnabled;
  });

  instaPostsToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set({ instaPostsEnabled: newState }, function () {});

    reloadInsta();
  });
}

function reloadInsta() {
  chrome.tabs.query({}, function (tabs) {
    tabs.forEach((tab) => {
      if (!tab.url) return;

      try {
        const urlObj = new URL(tab.url);
        const hostname = urlObj.hostname;

        if (hostname.includes("instagram.") && tab.id) {
          chrome.tabs.reload(tab.id);
        }
      } catch (e) {
        console.error("Skipping unparseable tab URL structure:", e);
      }
    });
  });
}

function setupAmazonToggles() {
  const amazonToggle = document.getElementById("amazonToggle");

  if (!amazonToggle) return;

  chrome.storage.sync.get(["amazonEnabled"], function (result) {
    const isEnabled =
      result.amazonEnabled !== undefined ? result.amazonEnabled : true;

    amazonToggle.checked = isEnabled;
  });

  amazonToggle.addEventListener("change", function () {
    const newState = this.checked;

    chrome.storage.sync.set({ amazonEnabled: newState }, function () {});
    reloadAmazon();
  });
}

function reloadAmazon() {
  chrome.tabs.query({}, function (tabs) {
    tabs.forEach((tab) => {
      if (!tab.url) return;

      try {
        const urlObj = new URL(tab.url);
        const hostname = urlObj.hostname;

        if (hostname.includes("amazon.") && tab.id) {
          chrome.tabs.reload(tab.id);
        }
      } catch (e) {
        console.error("Skipping unparseable tab URL structure:", e);
      }
    });
  });
}

/* Black & White Filter */
function setupWebBlackWhiteToggle() {
  const webBlackWhiteToggle = document.getElementById("webBlackWhiteToggle");
  if (!webBlackWhiteToggle) return;
  chrome.storage.sync.get(["webBlackWhiteEnabled"], function (result) {
    const isEnabled =
      result.webBlackWhiteEnabled !== undefined
        ? result.webBlackWhiteEnabled
        : false;
    webBlackWhiteToggle.checked = isEnabled;
  });

  webBlackWhiteToggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set({ webBlackWhiteEnabled: newState }, function () {});

    reloadAffectedTabs();
  });
  displayColoredSites();
  setupSaveButtonListener();
}

function displayColoredSites() {
  const listContainer = document.getElementById("colored-sites-list");
  if (!listContainer) return;

  chrome.storage.sync.get(["coloredSites"], function (result) {
    const coloredSites = result.coloredSites || [];
    listContainer.innerHTML = "";

    coloredSites.forEach((site, index) => {
      const siteRowHTML = `
        <div class="colored-site">
            <span>${site}</span>
            <button class="btn-circle btn-remove" data-index="${index}">
                <svg xmlns="http://w3.org" viewBox="0 0 24 24" class="minus-icon">
                    <path d="M19 11H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2z" />
                </svg>
            </button>
        </div>
      `;
      listContainer.insertAdjacentHTML("beforeend", siteRowHTML);
    });

    attachRemoveListeners(coloredSites);
  });
}

function setupSaveButtonListener() {
  const textarea = document.getElementById("site-input");
  const saveBtn = document.getElementById("saveBtn");

  textarea.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      saveBtn.click();
    }
  });

  if (!saveBtn || !textarea) return;

  saveBtn.addEventListener("click", function () {
    const newSite = textarea.value.trim().toLowerCase();

    if (newSite.length === 0) return;

    chrome.storage.sync.get(["coloredSites"], function (result) {
      const currentList = result.coloredSites || [];

      if (!currentList.includes(newSite)) {
        currentList.push(newSite);
      }

      chrome.storage.sync.set({ coloredSites: currentList }, function () {
        console.log("Site added successfully:", newSite);
        textarea.value = "";

        displayColoredSites();
        reloadAffectedTabs();
      });
    });
  });
}

function attachRemoveListeners(currentList) {
  const removeButtons = document.querySelectorAll(".btn-remove");

  removeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const targetIndex = parseInt(this.getAttribute("data-index"));
      currentList.splice(targetIndex, 1);

      chrome.storage.sync.set({ coloredSites: currentList }, function () {
        displayColoredSites();
        reloadAffectedTabs();
      });
    });
  });
}

function reloadAffectedTabs() {
  chrome.storage.sync.get(["coloredSites"], function (result) {
    const coloredSites = result.coloredSites || [];

    chrome.tabs.query({}, function (tabs) {
      tabs.forEach((tab) => {
        if (!tab.url) return;

        try {
          const urlObj = new URL(tab.url);
          const hostname = urlObj.hostname;

          const isColored = coloredSites.some((site) =>
            hostname.includes(site),
          );
          if (tab.id) {
            chrome.tabs.reload(tab.id);
          }
        } catch (e) {
          console.error("Skipping unparseable tab URL structure:", e);
        }
      });
    });
  });
}
