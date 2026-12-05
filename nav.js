function renderBottomNav(activeKey) {
  const navHTML = `
    <button type="button" onclick="openSupportModal()" title="24/7 Support"
      class="fixed bottom-20 right-4 w-10 h-10 rounded-full purple-grad text-white shadow-lg flex items-center justify-center text-sm z-30 border-0 cursor-pointer">
      🎧
    </button>

    <nav class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-purple-100 px-2 py-2.5 flex items-center justify-around z-30">
      <a href="plans.html" class="flex flex-col items-center text-[11px] w-16 no-underline ${activeKey === "plans" ? "font-bold text-purple-900" : "font-medium text-gray-500"}">
        <span class="text-base mb-0.5">🏠</span>
        <span>Home</span>
      </a>

      <a href="income.html" class="flex flex-col items-center text-[11px] w-16 no-underline ${activeKey === "income" ? "font-bold text-purple-900" : "font-medium text-gray-500"}">
        <span class="text-base mb-0.5">💼</span>
        <span>Income</span>
      </a>

      <a href="plans.html?tab=team" class="flex flex-col items-center text-[11px] w-16 no-underline ${activeKey === "team" ? "font-bold text-purple-900" : "font-medium text-gray-500"}">
        <span class="text-base mb-0.5">👥</span>
        <span>Team</span>
      </a>

      <a href="profile.html" class="flex flex-col items-center text-[11px] w-16 no-underline ${activeKey === "profile" ? "font-bold text-purple-900" : "font-medium text-gray-500"}">
        <span class="text-base mb-0.5">👤</span>
        <span>Profile</span>
      </a>
    </nav>

    <div id="support-modal" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 hidden">
      <div class="bg-white w-full max-w-[340px] rounded-2xl p-5 relative shadow-2xl text-center space-y-3">
        <button type="button" onclick="document.getElementById('support-modal').classList.add('hidden')" class="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xs font-bold bg-transparent border-0 cursor-pointer">✕</button>
        <div class="w-10 h-10 rounded-xl bg-purple-100 text-purple-900 mx-auto flex items-center justify-center text-base">🎧</div>
        <h3 class="text-sm font-bold text-gray-900">24/7 Customer Support</h3>
        <p class="text-[11px] text-gray-600">Reach our customer support team for inquiries, deposit help, or plan assistance.</p>
        <div class="bg-purple-50 border border-purple-100 rounded-xl py-2 px-3 flex items-center justify-between text-xs font-semibold text-purple-900">
          <span class="mx-auto">${APP_CONFIG.profileData.supportHandle}</span>
        </div>
        <button type="button" onclick="window.open('https://t.me/aditya_kumar_60', '_blank')" class="btn-purple w-full text-white text-xs font-bold py-2.5 rounded-xl shadow">
          Open Telegram Support
        </button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", navHTML);
}

function openSupportModal() {
  document.getElementById("support-modal")?.classList.remove("hidden");
}
