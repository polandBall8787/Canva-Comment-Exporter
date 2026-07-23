document.getElementById('extractBtn').addEventListener('click', async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  // 關鍵：開啟 allFrames: true，讓腳本打入網頁內的所有內嵌框架中
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id, allFrames: true },
    files: ['content.js']
  });

  let allText = "Canva 評論匯出：\n\n";
  let textSet = new Set();
  let count = 1;

  // 整合所有 frame 回傳的資料
  results.forEach(({ result }) => {
    if (result && Array.isArray(result)) {
      result.forEach(text => {
        if (!textSet.has(text)) {
          textSet.add(text);
          allText += `【擷取區塊 ${count}】\n${text}\n\n`;
          allText += `------------------------\n`;
          count++;
        }
      });
    }
  });

  // 如果有抓到資料，由 popup 觸發下載
  if (textSet.size > 0) {
    downloadTextFile(allText, "Canva_Comments_Export.txt");
  } else {
    alert("未抓取到任何資料，請確認是否已點開右側評論區面板。");
  }
});

// 統一由 popup 處理下載邏輯
function downloadTextFile(text, filename) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}