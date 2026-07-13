getBlackWhiteList("allBlackWhite", ["amazon."]);
getBlackWhiteList("onlyBlackWhite", ["youtube.com","instagram.com"]);

function getBlackWhiteList(type, defaultList = []) {
  chrome.storage.sync.get([type + "Enabled"], function (result) {
    const isEnabled =
      result[type + "Enabled"] !== undefined ? result[type + "Enabled"] : false;

    console.log(isEnabled + "isEnabled");
    if (isEnabled) {
      chrome.storage.sync.get([type + "List"], function (result) {
        const blackWhiteList = result[type + "List"] || defaultList;
        console.log(blackWhiteList);
        const currentHost = window.location.hostname;

        const isSiteListed = blackWhiteList.some((site) =>
          currentHost.includes(site),
        );

        if (type == "allBlackWhite" && !isSiteListed) {
    console.log("filtering all");

          filterBlackWhite();
        }
        else if (type == "onlyBlackWhite" && isSiteListed) {
    console.log("filtering only");

          filterBlackWhite();
        }
          
      });
    }
  });
}

function filterBlackWhite() {
  const styleNode = document.createElement("style");
  styleNode.textContent = "html { filter: grayscale(100%) !important; }";

  if (document.head) {
    document.head.appendChild(styleNode);
  } else if (document.documentElement) {
    document.documentElement.appendChild(styleNode);
  }
}
