// Install button and service worker. Load after app.js.
(()=>{let prompt=null;const btn=document.querySelector('#install');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e});
addEventListener('appinstalled',()=>{prompt=null;btn.textContent='App installed'});
btn.onclick=async()=>{if(prompt){const p=prompt;prompt=null;p.prompt();await p.userChoice;return}
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
 modal(matchMedia('(display-mode: standalone)').matches?'<p>You are already using the installed app.</p>':
  ios?'<p>In Safari, tap Share, then Add to Home Screen.</p>':
  '<p><b>Android Chrome:</b> open the ⋮ menu, then Install app or Add to Home screen.<br><b>Desktop Chrome:</b> use the install icon in the address bar, or ⋮, Cast, save and share, Install page as app.<br>If you already installed it, open it from your apps.</p>',[['OK']])};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(e=>console.warn('Service worker failed',e));})();
