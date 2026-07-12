function getUrlType(url) {
  const urlPatterns = [
    "https://www.youtube.com/",
    "https://www.youtube.com/watch*",
    "https://www.youtube.com/*",
    "https://m.youtube.com/*",
    "https://www.instagram.com/*",
    "https://www.amazon.*/",
    "https://www.amazon.*/ref=nav_logo",
    "https://www.amazon\\..*/s*",
    "https://www.amazon.*/*",
  ];

  for (let i = 0; i < urlPatterns.length; i++) {
    const regex = new RegExp("^" + urlPatterns[i].replace("*", ".*") + "$");
    if (regex.test(url)) {
      console.log(i);
      return i;
    }
  }
  // A different Url
  return -1;
}

function getStyleType(urlType) {
  if (urlType >= 0 && urlType <= 2) {
    return 0;
  } else if (urlType == 3) {
    return 1;
  } else if (urlType == 4) {
    return 2;
  } else if (urlType >= 5 && urlType <= 8) {
    return 3;
  }
  return -1;
}

const styles = [
  "youtube.css",
  "youtube_mobile.css",
  "instagram.css",
  "amazon.css",
];

const specificStyles = [
  "youtube_home.css",
  "",
  "",
  "",
  "",
  "amazon_home.css",
  "amazon_home.css",
  "amazon_browse.css",
  "amazon_product.css",
];

function injectScripts(urlType, tabId) {
  if (urlType == -1) return;

  const styleType = getStyleType(urlType);
  if (styleType == 0 || styleType == 1) {
    chrome.scripting.insertCSS({
      target: { tabId: tabId },
      files: [styles[styleType]],
    });
    if (specificStyles[urlType] != "") {
      chrome.scripting.insertCSS({
        target: { tabId: tabId },
        files: [specificStyles[urlType]],
      });
    }
    chrome.storage.sync.get(["ytBlurEnabled"], function (result) {
      const ytBlurEnabled =
        result.ytBlurEnabled !== undefined ? result.ytBlurEnabled : false;
      if (ytBlurEnabled) {
        chrome.scripting.insertCSS({
          target: { tabId: tabId },
          files: ["blur.css"],
        });
      }
    });
    chrome.storage.sync.get(["ytDelayedClickEnabled"], function (result) {
      const ytDelayedClickEnabled =
        result.ytDelayedClickEnabled !== undefined
          ? result.ytDelayedClickEnabled
          : false;
      if (ytDelayedClickEnabled) {
        chrome.scripting.executeScript({
          target: { tabId: tabId, allFrames: true },
          files: ["clickDelay.js"],
          injectImmediately: true,
        });
      }
    });
    chrome.storage.sync.get(["ytCommentsEnabled"], function (result) {
      const ytCommentsEnabled =
        result.ytCommentsEnabled !== undefined
          ? result.ytCommentsEnabled
          : false;
      if (!ytCommentsEnabled) {
        chrome.scripting.insertCSS({
          target: { tabId: tabId },
          files: ["ytComments.css"],
        });
      }
    });
  } else if (styleType == 2) {
    chrome.scripting.insertCSS({
      target: { tabId: tabId },
      files: [styles[styleType]],
    });
    chrome.storage.sync.get(["instaBlurEnabled"], function (result) {
      const instaBlurEnabled =
        result.instaBlurEnabled !== undefined ? result.instaBlurEnabled : false;
      if (instaBlurEnabled) {
        chrome.scripting.insertCSS({
          target: { tabId: tabId },
          files: ["blur.css"],
        });
      }
    });
    chrome.storage.sync.get(["instaDelayedClickEnabled"], function (result) {
      const instaDelayedClickEnabled =
        result.instaDelayedClickEnabled !== undefined
          ? result.instaDelayedClickEnabled
          : false;
      if (instaDelayedClickEnabled) {
        chrome.scripting.executeScript({
          target: { tabId: tabId, allFrames: true },
          files: ["clickDelay.js"],
          injectImmediately: true,
        });
      }
    });
    chrome.storage.sync.get(["instaChoppyVideoEnabled"], function (result) {
      const instaChoppyVideoEnabled =
        result.instaChoppyVideoEnabled !== undefined
          ? result.instaChoppyVideoEnabled
          : false;
      if (instaChoppyVideoEnabled) {
        chrome.scripting.executeScript({
          target: { tabId: tabId, allFrames: true },
          files: ["choppyVideo.js"],
          injectImmediately: true,
        });
      }
    });
    chrome.storage.sync.get(["instaStoriesEnabled"], function (result) {
      const instaStoriesEnabled =
        result.instaStoriesEnabled !== undefined
          ? result.instaStoriesEnabled
          : false;
      if (!instaStoriesEnabled) {
        chrome.scripting.insertCSS({
          target: { tabId: tabId },
          files: ["instaStories.css"],
        });
      }
    });
    chrome.storage.sync.get(["instaPostsEnabled"], function (result) {
      const instaPostsEnabled =
        result.instaPostsEnabled !== undefined
          ? result.instaPostsEnabled
          : false;
      if (!instaPostsEnabled) {
        chrome.scripting.insertCSS({
          target: { tabId: tabId },
          files: ["instaPosts.css"],
        });
      }
    });
  } else if (styleType == 3) {
    chrome.storage.sync.get(["amazonEnabled"], function (result) {
      const amazonEnabled =
        result.amazonEnabled !== undefined ? result.amazonEnabled : true;

      if (amazonEnabled) {
        chrome.scripting.insertCSS({
          target: { tabId: tabId },
          files: [styles[styleType]],
        });
        if (specificStyles[urlType] != "") {
          console.log(specificStyles[urlType]);

          chrome.scripting.insertCSS({
            target: { tabId: tabId },
            files: [specificStyles[urlType]],
          });
        }
      }
    });
  }
}

function removeScripts(urlType, tabId) {
  console.log(contentScripts[urlType]);

  const styleType = getStyleType(urlType);
  /*  await  */ chrome.scripting.removeCSS({
    target: { tabId: tabId },
    files: [styles[styleType]],
  });

  if (specificStyles[urlType] != "") {
    console.log(specificStyles[urlType]);

    /* await */ chrome.scripting.removeCSS({
      target: { tabId: tabId },
      files: [specificStyles[urlType]],
    });
  }
}

//On Url Change
chrome.tabs.onUpdated.addListener(function (tabId, changeInfo, tab) {
  if (changeInfo.url) {
    console.log(changeInfo.url);

    var urlType = getUrlType(changeInfo.url);
    console.log(urlType);

    injectScripts(urlType, tabId);
  }
});

//On Reload
chrome.webNavigation.onCommitted.addListener((details) => {
  if (["reload"].includes(details.transitionType)) {
    console.log(details.url);
    let tabId = details.tabId;

    var urlType = getUrlType(details.url);
    console.log(urlType);

    if (urlType >= 0 && urlType <= 8) {
      injectScripts(urlType, tabId);
    }
  }
});

//On enabled in extensions page
chrome.tabs.query({}, function (tabs) {
  tabs.forEach(function (tab) {
    console.log("Tab URL:", tab.url);
    var urlType = getUrlType(tab.url);

    if (urlType >= 0 && urlType <= 8) {
      injectScripts(urlType, tab.id);
    }

    chrome.scripting
      .executeScript({
        target: { tabId: tab.id },
        files: ["blackWhite.js"],
      })
      .catch((err) => {
        console.warn(`Could not inject grayscale ${tab.id}:`, err);
      });
  });
});
