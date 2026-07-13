document.addEventListener("DOMContentLoaded", () => {
  let site = "youtube.";
  setupToggle("ytBlur", site);
  setupToggle("ytDelayedClick", site);
  setupToggle("ytComments", site);

  site = "instagram.";
  setupToggle("instaBlur", site);
  setupToggle("instaDelayedClick", site);
  setupToggle("instaChoppyVideo", site);
  setupToggle("instaStories", site);
  setupToggle("instaPosts", site);

  site = "amazon.";
  setupToggle("amazon", site, true);

  site = "";
  setupToggle("allBlackWhite", site);
  setupToggle("onlyBlackWhite", site);
  setupSaveButtonListeners("allBlackWhite", ["amazon."]);
  setupSaveButtonListeners("onlyBlackWhite", ["youtube.com", "instagram.com"]);
  displayBlackWhiteList("allBlackWhite", ["amazon."]);
  displayBlackWhiteList("onlyBlackWhite", ["youtube.com", "instagram.com"]);
});

function setupToggle(type, site, defaultEnabled = false) {
  const toggle = document.getElementById(type + "Toggle");
  if (!toggle) return;
  chrome.storage.sync.get([type + "Enabled"], function (result) {
    const isEnabled =
      result[type + "Enabled"] !== undefined
        ? result[type + "Enabled"]
        : defaultEnabled;
    toggle.checked = isEnabled;
  });

  toggle.addEventListener("change", function () {
    const newState = this.checked;
    chrome.storage.sync.set({ [type + "Enabled"]: newState }, function () {});

    let allTabs = false;
    if (type == "allBlackWhite") {
      if (newState == true) {
        const onlyBlackWhiteToggle = document.getElementById(
          "onlyBlackWhiteToggle",
        );
        onlyBlackWhiteToggle.checked = false;
        chrome.storage.sync.set(
          { onlyBlackWhiteEnabled: false },
          function () {},
        );
      }
      allTabs = true;
    } else if (type == "onlyBlackWhite") {
      if (newState == true) {
        const allBlackWhiteToggle = document.getElementById(
          "allBlackWhiteToggle",
        );
        allBlackWhiteToggle.checked = false;
        chrome.storage.sync.set(
          { allBlackWhiteEnabled: false },
          function () {},
        );
      }
      allTabs = true;
    }

    reloadTabs(site, allTabs);
  });
}

function reloadTabs(site, allTabs = false) {
  chrome.tabs.query({}, function (tabs) {
    tabs.forEach((tab) => {
      if (!tab.url) return;

      try {
        const urlObj = new URL(tab.url);
        const hostname = urlObj.hostname;

        if ((allTabs || hostname.includes(site)) && tab.id) {
          chrome.tabs.reload(tab.id);
        }
      } catch (e) {
        console.error("", e);
      }
    });
  });
}

function setupSaveButtonListeners(type, defaultList = []) {
  const textArea = document.getElementById(type + "Input");
  const saveBtn = document.getElementById(type + "SaveBtn");

  textArea.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      saveBtn.click();
    }
  });

  if (!saveBtn || !textArea) return;

  saveBtn.addEventListener("click", function () {
    const newSite = textArea.value.trim().toLowerCase();

    if (newSite.length === 0) return;

    chrome.storage.sync.get([type + "List"], function (result) {
      const blackWhiteList = result[type + "List"] || defaultList;

      if (!blackWhiteList.includes(newSite)) {
        blackWhiteList.push(newSite);
      }

      chrome.storage.sync.set({ [type + "List"]: blackWhiteList }, function () {
        console.log("Site added successfully:", newSite);
        textArea.value = "";

        // displayBlackWhiteList();
        reloadTabs("", true);
      });
    });
  });
}

function displayBlackWhiteList(type, defaultList = []) {
  const listContainer = document.getElementById(type + "List");
  if (!listContainer) return;

  chrome.storage.sync.get([type + "List"], function (result) {
    const blackWhiteList = result[type + "List"] || defaultList;
    listContainer.innerHTML = "";

    blackWhiteList.forEach((site, index) => {
      const siteRowHTML = `
        <div class="colored-site">
            <span class="toggle-label">${site}</span>
            <button class="btn-circle ${type}RemoveBtn" data-index="${index}">
                <svg xmlns="http://w3.org" viewBox="0 0 24 24" class="minus-icon">
                    <path d="M19 11H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2z" />
                </svg>
            </button>
        </div>
      `;
      listContainer.insertAdjacentHTML("beforeend", siteRowHTML);
    });

    setupRemoveBtnListeners(type, blackWhiteList);
  });
}

function setupRemoveBtnListeners(type, blackWhiteList) {
  const removeButtons = document.querySelectorAll(`.${type}RemoveBtn`);

  removeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const targetIndex = parseInt(this.getAttribute("data-index"));
      blackWhiteList.splice(targetIndex, 1);

      chrome.storage.sync.set({ [type + "List"]: blackWhiteList }, function () {
        reloadTabs("", true);
      });
    });
  });
}
