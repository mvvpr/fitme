/* The "Continue with Google" button (login page and sign-up box). Google's script loads only when a button is about to
   show. Google refuses its login inside in-app browsers (Instagram, Facebook, TikTok…), so no button is shown there. */
(function () {
  var CLIENT_ID = '143820294724-7f6kri99au0vs3umun8baiapi7gdjrff.apps.googleusercontent.com';
  var LOCALE = { en: 'en', pt: 'pt-PT', br: 'pt-BR' };
  var ua = navigator.userAgent || '';
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger|TikTok|musical_ly|Bytedance|Pinterest|Snapchat|LinkedInApp|Twitter|Line\/|WhatsApp|; wv\)/i.test(ua) ||
    (/iPhone|iPad|iPod/.test(ua) && /AppleWebKit/.test(ua) && !/Safari\//.test(ua));
  var loading = null, current = null;
  function load(lang) {
    if (loading) return loading;
    return (loading = new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client?hl=' + (LOCALE[lang] || 'en'); s.async = true;
      s.onload = function () {
        try { google.accounts.id.initialize({ client_id: CLIENT_ID, callback: function (r) { if (current && r && r.credential) current(r.credential); }, ux_mode: 'popup' }); ok(); }
        catch (e) { no(e); }
      };
      s.onerror = no;
      document.head.appendChild(s);
    }));
  }
  // Draws the button in slot and shows wrap once it's there. If Google can't load, wrap stays hidden.
  function button(o) {
    if (inApp) return Promise.resolve(false);
    current = o.onCredential;
    return load(o.lang).then(function () {
      o.wrap.hidden = false;
      var w = Math.max(200, Math.min(400, Math.floor(o.slot.clientWidth || 300)));
      o.slot.textContent = '';
      google.accounts.id.renderButton(o.slot, { type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', logo_alignment: 'center', width: w, locale: LOCALE[o.lang] || 'en' });
      return true;
    }).catch(function () { o.wrap.hidden = true; return false; });
  }
  window.FITME_GOOGLE = { button: button, inApp: inApp };
})();
