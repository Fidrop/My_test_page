(function () {
  'use strict';

  const STORAGE_KEY = 'nahida-settings';
  const settings = load();

  // ===================== i18n =====================
  const TRANSLATIONS = {
    en: {
      'nav.home': 'Home',
      'nav.friends': 'Friends',
      'nav.search': 'Search',
      'nav.settings': 'Settings',
      'nav.logout': 'Logout',
      'page.search.title': '✦ Search ✦',
      'page.search.subtitle': 'Find answers within Sumeru\'s knowledge',
      'page.settings.title': '✦ Settings ✦',
      'page.settings.subtitle': 'Customise your Sumeru journey',
      'settings.profile': 'Profile',
      'settings.display': 'Display',
      'settings.notifications': 'Notifications',
      'settings.danger': 'Danger Zone',
      'settings.displayName': 'Display Name',
      'settings.bio': 'Bio',
      'settings.avatar': 'Avatar',
      'settings.change': 'Change',
      'settings.theme': 'Theme',
      'settings.dark': 'Dark',
      'settings.light': 'Light',
      'settings.particleDensity': 'Particle Density',
      'settings.language': 'Language',
      'settings.fontSize': 'Font Size',
      'settings.small': 'Small',
      'settings.medium': 'Medium',
      'settings.large': 'Large',
      'settings.weeklyDigest': 'Weekly Digest',
      'settings.weeklyDigestHint': 'Receive weekly updates about Sumeru',
      'settings.friendActivity': 'Friend Activity',
      'settings.friendActivityHint': 'Get notified when friends update their profiles',
      'settings.eventReminders': 'Event Reminders',
      'settings.eventRemindersHint': 'Reminders for upcoming festivals and events',
      'settings.dangerText': 'Once you delete your account, there is no going back. Please be certain.',
      'settings.deleteAccount': 'Delete Account',
      'settings.save': 'Save Changes',
      'settings.saved': '✓ Saved!',
      'search.placeholder': 'Search characters, titles, regions...',
      'search.results': 'results found',
      'search.noResults': 'No results found',
      'search.hint': 'Try a different keyword or filter',
      'search.all': 'All',
    },
    zh: {
      'nav.home': '主页',
      'nav.friends': '好友',
      'nav.search': '搜索',
      'nav.settings': '设置',
      'nav.logout': '退出',
      'page.search.title': '✦ 搜索 ✦',
      'page.search.subtitle': '在须弥的知识中寻找答案',
      'page.settings.title': '✦ 设置 ✦',
      'page.settings.subtitle': '定制你的须弥之旅',
      'settings.profile': '个人信息',
      'settings.display': '显示',
      'settings.notifications': '通知',
      'settings.danger': '危险区域',
      'settings.displayName': '显示名称',
      'settings.bio': '简介',
      'settings.avatar': '头像',
      'settings.change': '更换',
      'settings.theme': '主题',
      'settings.dark': '深色',
      'settings.light': '浅色',
      'settings.particleDensity': '粒子密度',
      'settings.language': '语言',
      'settings.fontSize': '字体大小',
      'settings.small': '小',
      'settings.medium': '中',
      'settings.large': '大',
      'settings.weeklyDigest': '每周摘要',
      'settings.weeklyDigestHint': '接收须弥每周更新',
      'settings.friendActivity': '好友动态',
      'settings.friendActivityHint': '好友更新资料时获得通知',
      'settings.eventReminders': '活动提醒',
      'settings.eventRemindersHint': '即将到来的节日和活动提醒',
      'settings.dangerText': '删除账户后将无法恢复，请谨慎操作。',
      'settings.deleteAccount': '删除账户',
      'settings.save': '保存设置',
      'settings.saved': '✓ 已保存！',
      'search.placeholder': '搜索角色、称号、地区...',
      'search.results': '个结果',
      'search.noResults': '未找到结果',
      'search.hint': '尝试不同的关键词或筛选条件',
      'search.all': '全部',
    },
    ja: {
      'nav.home': 'ホーム',
      'nav.friends': 'フレンド',
      'nav.search': '検索',
      'nav.settings': '設定',
      'nav.logout': 'ログアウト',
      'page.search.title': '✦ 検索 ✦',
      'page.search.subtitle': 'スメールの知識の中に答えを求めて',
      'page.settings.title': '✦ 設定 ✦',
      'page.settings.subtitle': 'スメールの旅をカスタマイズ',
      'settings.profile': 'プロフィール',
      'settings.display': '表示',
      'settings.notifications': '通知',
      'settings.danger': '危険区域',
      'settings.displayName': '表示名',
      'settings.bio': '自己紹介',
      'settings.avatar': 'アバター',
      'settings.change': '変更',
      'settings.theme': 'テーマ',
      'settings.dark': 'ダーク',
      'settings.light': 'ライト',
      'settings.particleDensity': 'パーティクル密度',
      'settings.language': '言語',
      'settings.fontSize': 'フォントサイズ',
      'settings.small': '小',
      'settings.medium': '中',
      'settings.large': '大',
      'settings.weeklyDigest': '週刊ダイジェスト',
      'settings.weeklyDigestHint': 'スメールの週刊アップデートを受信',
      'settings.friendActivity': 'フレンドの活動',
      'settings.friendActivityHint': 'フレンドのプロフィール更新を通知',
      'settings.eventReminders': 'イベント通知',
      'settings.eventRemindersHint': '今後のフェスティバルとイベントの通知',
      'settings.dangerText': 'アカウントを削除すると元に戻せません。慎重に操作してください。',
      'settings.deleteAccount': 'アカウント削除',
      'settings.save': '設定を保存',
      'settings.saved': '✓ 保存しました！',
      'search.placeholder': 'キャラクター、称号、地域を検索...',
      'search.results': '件の結果',
      'search.noResults': '結果が見つかりません',
      'search.hint': '別のキーワードまたはフィルターをお試しください',
      'search.all': 'すべて',
    },
    ko: {
      'nav.home': '홈',
      'nav.friends': '친구',
      'nav.search': '검색',
      'nav.settings': '설정',
      'nav.logout': '로그아웃',
      'page.search.title': '✦ 검색 ✦',
      'page.search.subtitle': '수메르의 지식 속에서 답을 찾다',
      'page.settings.title': '✦ 설정 ✦',
      'page.settings.subtitle': '수메르 여행을 맞춤 설정하세요',
      'settings.profile': '프로필',
      'settings.display': '디스플레이',
      'settings.notifications': '알림',
      'settings.danger': '위험 구역',
      'settings.displayName': '표시 이름',
      'settings.bio': '소개',
      'settings.avatar': '아바타',
      'settings.change': '변경',
      'settings.theme': '테마',
      'settings.dark': '다크',
      'settings.light': '라이트',
      'settings.particleDensity': '입자 밀도',
      'settings.language': '언어',
      'settings.fontSize': '글꼴 크기',
      'settings.small': '작게',
      'settings.medium': '중간',
      'settings.large': '크게',
      'settings.weeklyDigest': '주간 요약',
      'settings.weeklyDigestHint': '수메르 주간 업데이트 수신',
      'settings.friendActivity': '친구 활동',
      'settings.friendActivityHint': '친구가 프로필을 업데이트하면 알림',
      'settings.eventReminders': '이벤트 알림',
      'settings.eventRemindersHint': '다가오는 축제 및 이벤트 알림',
      'settings.dangerText': '계정을 삭제하면 되돌릴 수 없습니다. 신중히 결정해 주세요.',
      'settings.deleteAccount': '계정 삭제',
      'settings.save': '설정 저장',
      'settings.saved': '✓ 저장완료!',
      'search.placeholder': '캐릭터, 칭호, 지역 검색...',
      'search.results': '개의 결과',
      'search.noResults': '결과를 찾을 수 없습니다',
      'search.hint': '다른 키워드나 필터를 시도해보세요',
      'search.all': '전체',
    },
  };

  // ===================== Settings API =====================
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) { /* ignore */ }
    return {};
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (_) { /* ignore */ }
  }

  function get(key, fallback) {
    return settings[key] !== undefined ? settings[key] : fallback;
  }

  function set(key, value) {
    settings[key] = value;
    save();
  }

  // ===================== Apply =====================
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme || 'dark');
    const toggleBtns = document.querySelectorAll('.settings-toggle-btn[data-theme]');
    toggleBtns.forEach(b => b.classList.toggle('active', b.dataset.theme === theme));
  }

  function applyFontSize(size) {
    document.documentElement.setAttribute('data-font-size', size || 'medium');
    const sizeBtns = document.querySelectorAll('.settings-toggle-btn[data-size]');
    sizeBtns.forEach(b => b.classList.toggle('active', b.dataset.size === (size || 'medium')));
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('data-lang', lang || 'en');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const tr = (TRANSLATIONS[lang] || TRANSLATIONS.en)[key];
      if (tr) el.textContent = tr;
    });
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      const tr = (TRANSLATIONS[lang] || TRANSLATIONS.en)[key];
      if (tr) el.placeholder = tr;
    });
    // Language selector active state
    const langSelect = document.querySelector('.settings-select[data-setting="language"]');
    if (langSelect) langSelect.value = lang || 'en';
  }

  function applyAll() {
    const lang = get('language', 'en');
    const theme = get('theme', 'dark');
    const fontSize = get('fontSize', 'medium');
    applyLang(lang);
    applyTheme(theme);
    applyFontSize(fontSize);
    // Particle density is handled by particles.js on load
    // Profile
    const nameInput = document.querySelector('.settings-input[data-setting="displayName"]');
    const bioInput = document.querySelector('.settings-textarea[data-setting="bio"]');
    if (nameInput) nameInput.value = get('displayName', '');
    if (bioInput) bioInput.value = get('bio', '');
  }

  // ===================== Init =====================
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    applyAll();
  } else {
    document.addEventListener('DOMContentLoaded', applyAll);
  }

  // Expose globally
  window.Settings = {
    get,
    set,
    save,
    applyAll,
    applyTheme,
    applyLang,
    applyFontSize,
    TRANSLATIONS,
  };
})();
