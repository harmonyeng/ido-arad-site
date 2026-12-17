/* ============================================================================
   ד״ר עידו ארד — פסיכיאטר למבוגרים
   לוגיקה קטנה: בניית קישור הוואטסאפ מכל כפתור עם data-wa.
   את המספר וההודעה עורכים ב-index.html (בלוק window.SITE_CONFIG שבראש הדף).
   ========================================================================== */

(function () {
  "use strict";

  // המספר שמופיע ב-index.html כברירת מחדל. כל עוד הוא כאן — הקישור לא ייפתח.
  var PLACEHOLDER_PHONE = "972000000000";

  var config = window.SITE_CONFIG || {};
  var rawPhone = String(config.WHATSAPP_PHONE || "");
  var message = String(config.WHATSAPP_MESSAGE || "");

  // ניקוי המספר: רק ספרות (מסיר +, מקפים, רווחים וסוגריים)
  var digits = rawPhone.replace(/\D/g, "");

  // המספר נחשב תקין אם הוזנו לפחות 11 ספרות והוא אינו מספר הדמה
  var isConfigured = digits.length >= 11 && digits !== PLACEHOLDER_PHONE;

  var link = isConfigured
    ? "https://wa.me/" + digits + (message ? "?text=" + encodeURIComponent(message) : "")
    : null;

  var buttons = document.querySelectorAll("[data-wa]");
  var statuses = document.querySelectorAll("[data-wa-status]");

  Array.prototype.forEach.call(buttons, function (btn) {
    if (isConfigured) {
      btn.setAttribute("href", link);
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
      btn.removeAttribute("aria-disabled");
      btn.removeAttribute("title");
      return;
    }

    // מצב לא מוגדר: הכפתור נשאר גלוי ונגיש במקלדת, אך אינו פותח דבר
    btn.setAttribute("href", "#");
    btn.setAttribute("aria-disabled", "true");
    btn.setAttribute("title", "הקישור לוואטסאפ יופעל לאחר השלמת מספר הטלפון בהגדרות האתר");
    btn.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });

  if (!isConfigured) {
    Array.prototype.forEach.call(statuses, function (el) {
      el.hidden = false;
      el.textContent = "הקישור לוואטסאפ עדיין לא הושלם — יש להזין מספר טלפון בהגדרות האתר.";
    });
  }
})();

