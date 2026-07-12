chrome.storage.sync.get(["coloredSites"], function (result) {
  const coloredSites = result.coloredSites || [];
  const currentHost = window.location.hostname;
  let isColored = false;

  if (currentHost.includes("youtube.")) {
    chrome.storage.sync.get(["ytBlackWhiteEnabled"], function (result) {
      const ytBlackWhiteEnabled =
        result.ytBlackWhiteEnabled !== undefined
          ? result.ytBlackWhiteEnabled
          : false;
      isColored = !ytBlackWhiteEnabled;
      blackWhite(isColored);
    });
  } else if (currentHost.includes("instagram.")) {
    chrome.storage.sync.get(["instaBlackWhiteEnabled"], function (result) {
      const instaBlackWhiteEnabled =
        result.instaBlackWhiteEnabled !== undefined
          ? result.instaBlackWhiteEnabled
          : false;
      isColored = !instaBlackWhiteEnabled;

      blackWhite(isColored);
    });
  } else if (currentHost.includes("amazon.")) {
    isColored = true;
    blackWhite(isColored);
  } else {
    chrome.storage.sync.get(["webBlackWhiteEnabled"], function (result) {
      const webBlackWhiteEnabled =
        result.webBlackWhiteEnabled !== undefined
          ? result.webBlackWhiteEnabled
          : false;

      if (webBlackWhiteEnabled) {
        isColored = coloredSites.some((site) => currentHost.includes(site));
        blackWhite(isColored);
      }
    });
  }
});

function blackWhite(isColored) {
  if (!isColored) {
    const styleNode = document.createElement("style");
    styleNode.textContent = "html { filter: grayscale(100%) !important; }";

    if (document.head) {
      document.head.appendChild(styleNode);
    } else if (document.documentElement) {
      document.documentElement.appendChild(styleNode);
    }
  }
}
