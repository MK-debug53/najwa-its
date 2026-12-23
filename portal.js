// Use only the production URL supplied by Google Apps Script. No student data here.
const webApp = 'https://script.google.com/macros/s/AKfycbypHNu7cNlfgklNypAZDex3OesuvBrhvtHPT3TklMDiCUiahM7x4oz7XFU64XCK1E8EyQ/exec';
const button = document.getElementById('openPortal');
if (/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]{20,}\/exec$/.test(webApp)) {
  button.href = webApp;
  button.textContent = 'Continue to secure sign-in →';
  document.getElementById('availability').textContent = 'Use your eight-digit ITS number and the code sent to your registration email.';
  document.getElementById('protection').textContent = 'Enter your details only on the Google-hosted sign-in page. Never share your code.';
}
const help = document.getElementById('support');
document.getElementById('helpBtn').onclick = () => help.showModal();
document.getElementById('closeHelp').onclick = () => help.close();
