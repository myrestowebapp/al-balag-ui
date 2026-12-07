// BALAG Mobile App Shared Navigation, Drawer & Interactive Feedback
(function () {
  const ROUTES = {
    splash: '../01._splash_screen/code.html',
    login: '../02._login_registration/code.html',
    otp: '../03._otp_verification/code.html',
    profileSetup: '../04._complete_profile/code.html',
    home: '../05._home_dashboard/code.html',
    rack: '../06._magazine_rack/code.html',
    details: '../07._magazine_details/code.html',
    reader: '../08._malayalam_article_reader/code.html',
    plans: '../09._subscription_plans/code.html',
    paymentSummary: '../10._payment_summary/code.html',
    paymentSuccess: '../11._payment_success/code.html',
    mySubscription: '../12._my_subscription/code.html',
    profile: '../13._my_profile/code.html',
    notifications: '../14._notifications/code.html',
    support: '../15._help_support/code.html',
    preferences: '../16._reading_preferences/code.html',
    saved: '../17._saved_downloads/code.html',
    terms: '../18._terms_privacy/code.html',
    index: '../index.html'
  };

  window.BALAG_ROUTES = ROUTES;

  window.balagToast = function (msg) {
    let el = document.getElementById('balag-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'balag-toast';
      el.style.cssText = 'position:fixed;bottom:84px;left:50%;transform:translateX(-50%) translateY(16px);background:#303030;color:#f3f0ef;padding:10px 18px;border-radius:12px;font-family:Poppins,sans-serif;font-size:13px;font-weight:500;z-index:9999;opacity:0;pointer-events:none;transition:all 0.25s ease;box-shadow:0 8px 24px rgba(0,0,0,0.2);max-width:90%;text-align:center;';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(window._balagToastTimer);
    window._balagToastTimer = setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-50%) translateY(16px)';
    }, 2200);
  };

  function injectDrawer() {
    if (document.getElementById('balag-drawer-backdrop')) return;
    const backdrop = document.createElement('div');
    backdrop.id = 'balag-drawer-backdrop';
    backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(27,27,28,0.45);backdrop-filter:blur(2px);z-index:9990;opacity:0;pointer-events:none;transition:opacity 0.25s ease;';

    const drawer = document.createElement('aside');
    drawer.id = 'balag-drawer';
    drawer.style.cssText = 'position:fixed;top:0;left:0;bottom:0;width:280px;max-width:82vw;background:#fcf9f8;z-index:9995;transform:translateX(-100%);transition:transform 0.28s cubic-bezier(0.4,0,0.2,1);box-shadow:8px 0 32px rgba(78,0,120,0.14);display:flex;flex-direction:column;font-family:Poppins,sans-serif;';

    const items = [
      { icon: 'home', label: 'Home Dashboard', href: ROUTES.home },
      { icon: 'library_books', label: 'Magazine Rack', href: ROUTES.rack },
      { icon: 'bookmarks', label: 'Saved & Downloads', href: ROUTES.saved },
      { icon: 'notifications', label: 'Notifications', href: ROUTES.notifications },
      { icon: 'card_membership', label: 'Subscription Plans', href: ROUTES.plans },
      { icon: 'receipt_long', label: 'My Subscription', href: ROUTES.mySubscription },
      { icon: 'tune', label: 'Reading Preferences', href: ROUTES.preferences },
      { icon: 'support_agent', label: 'Help & Support', href: ROUTES.support },
      { icon: 'gavel', label: 'Terms & Privacy', href: ROUTES.terms }
    ];

    drawer.innerHTML = `
      <div style="padding:20px 18px 16px;background:linear-gradient(135deg,#6a1b9a,#4e0078);color:#fff;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:18px;font-weight:700;letter-spacing:0.04em;">BALAG</div>
          <div style="font-size:12px;opacity:0.85;font-family:'Noto Sans Malayalam',sans-serif;">ബലാഘ് (ബലാബു) മാസിക</div>
        </div>
        <button id="balag-drawer-close" type="button" style="background:rgba(255,255,255,0.15);border:none;color:#fff;width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
          <span class="material-symbols-outlined" style="font-size:20px;">close</span>
        </button>
      </div>
      <div style="flex:1;overflow-y:auto;padding:10px;">
        ${items.map(it => `
          <a href="${it.href}" style="display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:12px;color:#1b1b1c;text-decoration:none;font-size:14px;font-weight:500;transition:background 0.15s;" onmouseover="this.style.background='#f4d9ff'" onmouseout="this.style.background='transparent'">
            <span class="material-symbols-outlined" style="font-size:20px;color:#6a1b9a;">${it.icon}</span>
            <span>${it.label}</span>
          </a>
        `).join('')}
      </div>
      <div style="padding:12px 16px;border-top:1px solid #eae7e7;">
        <a href="${ROUTES.index}" target="_top" style="display:flex;align-items:center;justify-content:center;gap:8px;padding:10px;border-radius:12px;background:#f0eded;color:#4e0078;text-decoration:none;font-size:13px;font-weight:600;">
          <span class="material-symbols-outlined" style="font-size:18px;">grid_view</span>
          <span>All Demo Screens</span>
        </a>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    function closeDrawer() {
      backdrop.style.opacity = '0';
      backdrop.style.pointerEvents = 'none';
      drawer.style.transform = 'translateX(-100%)';
    }
    window.balagOpenDrawer = function () {
      backdrop.style.opacity = '1';
      backdrop.style.pointerEvents = 'auto';
      drawer.style.transform = 'translateX(0)';
    };

    backdrop.addEventListener('click', closeDrawer);
    drawer.querySelector('#balag-drawer-close').addEventListener('click', closeDrawer);
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectDrawer();

    // Wire top-bar menu_book and notifications buttons
    document.querySelectorAll('header button').forEach(btn => {
      const icon = btn.querySelector('.material-symbols-outlined');
      if (!icon) return;
      const name = icon.textContent.trim();
      if (name === 'menu_book' && !btn.getAttribute('onclick')) {
        btn.addEventListener('click', window.balagOpenDrawer);
      } else if (name === 'notifications' && !btn.getAttribute('onclick')) {
        btn.addEventListener('click', () => { window.location.href = ROUTES.notifications; });
      }
    });
  });
})();
