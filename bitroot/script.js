function reviewCode() {
  let code = document.getElementById("codeInput").value;
  const resultDiv = document.getElementById("result");

  if (code.trim() === "") {
    resultDiv.innerHTML = "<span style='color:var(--accent-color);font-weight:600;'>⚠️ Please paste some code.</span>";
    return;
  }

  // Show loading animation
  resultDiv.innerHTML = `<span class='loading'>Reviewing your code...</span>`;

  setTimeout(() => {
    // Fake AI review response
    let feedback = `
      <div style="margin-bottom:16px;font-size:1.1em;color:var(--primary-color);font-weight:600;">✅ Code received!</div>
      <div style="margin-bottom:10px;color:var(--accent-color);font-weight:500;">🔍 Suggestions:</div>
      <ul style="padding-left:20px;margin-bottom:0;">
        <li>Use proper indentation.</li>
        <li>Add comments to explain logic.</li>
        <li>Avoid using too many global variables.</li>
        <li>Consider error handling.</li>
      </ul>
    `;
    resultDiv.innerHTML = feedback;
  }, 1200);
}

function initLayout() {
  // Center main container if exists
  const containers = document.querySelectorAll('.container');
  containers.forEach(container => {
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.alignItems = 'center';
    container.style.justifyContent = 'center';
    container.style.gap = '24px';
  });

  // Add spacing to review section
  const reviewSection = document.querySelector('.review-section');
  if (reviewSection) {
    reviewSection.style.marginTop = '32px';
    reviewSection.style.width = '100%';
    reviewSection.style.maxWidth = '700px';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof initCodeEditor === 'function') {
    initCodeEditor();
  }
  initLayout();
});
