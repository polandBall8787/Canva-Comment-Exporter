function extractCanvaComments() {
  // 根據截圖特徵：評論區塊被包在 class 包含 jv_R6g 的 div 中，並且每個項目都有獨立的 data-id
  // 我們使用 querySelectorAll 鎖定這些容器
  const commentContainers = document.querySelectorAll('div.jv_R6g > div[data-id]');
  let extractedText = "Canva 評論匯出：\n\n";

  if (commentContainers.length === 0) {
    alert("目前未抓取到評論。請確認是否已點開評論面板，或 Canva 的網頁結構已改變。");
    return;
  }

  // 使用 Set 來避免因 DOM 結構重疊抓到重複的文字區塊
  let textSet = new Set(); 
  let count = 1;

  commentContainers.forEach((container) => {
    // innerText 會自動處理可見的文字與換行，適合應付這種高度動態的 DOM 結構
    let text = container.innerText.trim();
    
    // 確保有內容且沒有被重複加入過
    if (text && !textSet.has(text)) {
      textSet.add(text);
      extractedText += `【評論區塊 ${count}】\n${text}\n\n`;
      extractedText += `------------------------\n`;
      count++;
    }
  });

  // 觸發下載
  if (textSet.size > 0) {
    downloadTextFile(extractedText, "Canva_Comments_Export.txt");
  } else {
    alert("找到容器但沒有文字內容。");
  }
}

// 建立並觸發純文字檔案下載
function downloadTextFile(text, filename) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  
  // 執行完畢後清理 DOM 與釋放記憶體
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// 注入後立即執行
extractCanvaComments();