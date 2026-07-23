// 讓 content.js 轉型為純「資料收集器」，不直接處理下載
function getCommentsFromFrame() {
  const commentContainers = document.querySelectorAll('div[data-id]');
  let frameTexts = [];

  commentContainers.forEach((container) => {
    let text = container.innerText.trim();
    if (text && text.length > 5) {
      frameTexts.push(text);
    }
  });

  // 返回陣列給 popup.js
  return frameTexts;
}

getCommentsFromFrame();