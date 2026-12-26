(function () {
  const $ = (id) => document.getElementById(id);

  const SVG_ICONS = {
    dashboard_customize: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>',
    login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    arrow_back: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    edit_square: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z"/>',
    space_dashboard: '<rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/>',
    article: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
    tune: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--md-sys-color-background)"/><circle cx="15" cy="12" r="2" fill="var(--md-sys-color-background)"/><circle cx="10" cy="18" r="2" fill="var(--md-sys-color-background)"/>',
    group: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
    person_add: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/>',
    dark_mode: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>',
    light_mode: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>',
    open_in_new: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    add: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2Z"/>',
    check_circle: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
    draft: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/>',
    search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    delete: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m5 0V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    format_bold: '<path d="M6 4h8a4 4 0 0 1 0 8H6Zm0 8h9a4 4 0 0 1 0 8H6Z"/>',
    format_italic: '<line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/>',
    format_quote: '<path d="M3 21c3 0 7-1 7-8V5H4v7h3c0 3-1 4-4 5Zm11 0c3 0 7-1 7-8V5h-6v7h3c0 3-1 4-4 5Z"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/><polyline points="21 15 16 10 5 21"/>',
    format_list_bulleted: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/>',
  };

  function iconSvg(name, extraClass = '') {
    const body = SVG_ICONS[name] || '';
    return `<svg class="md-icon ${extraClass}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('.material-symbols-rounded').forEach((el) => {
      const name = (el.textContent || '').trim();
      if (!name || !SVG_ICONS[name]) return;
      const isLogin = el.classList.contains('login-icon');
      const id = el.id;
      const wrapper = document.createElement('span');
      wrapper.innerHTML = iconSvg(name, isLogin ? 'login-icon-svg' : '');
      const svg = wrapper.firstElementChild;
      if (id) svg.id = id;
      svg.dataset.iconName = name;
      el.replaceWith(svg);
    });
  }

  hydrateIcons(document);

  let currentPosts = [];
  let selectedPostIds = new Set();
  let currentFilter = 'all';
  let editingPostId = null;
  let currentFriends = [];
  let editingFriendId = null;
  let currentSocialLinks = [];
  let selectedAccent = '#6750A4';

  const tabTitles = {
    overview: '概览',
    posts: '文章管理',
    editor: '文章编辑',
    settings: '站点设置',
    friends: '友链管理',
    about: '关于页面',
  };

  const accentPalettes = {
    '#6750A4': { primary: '#6750A4', container: '#EADDFF', onContainer: '#21005D' },
    '#0061A4': { primary: '#0061A4', container: '#D1E4FF', onContainer: '#001D36' },
    '#386A20': { primary: '#386A20', container: '#B8F397', onContainer: '#072100' },
    '#984061': { primary: '#984061', container: '#FFD9E2', onContainer: '#3E001D' },
  };

  function applyAccent(color) {
    selectedAccent = accentPalettes[color] ? color : '#6750A4';
    const pal = accentPalettes[selectedAccent];
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (!isDark) {
      document.documentElement.style.setProperty('--md-sys-color-primary', pal.primary);
      document.documentElement.style.setProperty('--md-sys-color-primary-container', pal.container);
      document.documentElement.style.setProperty('--md-sys-color-on-primary-container', pal.onContainer);
    }
    document.querySelectorAll('#accent-swatches .swatch').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.color === selectedAccent);
    });
  }

  let snackTimer;
  function toast(msg) {
    const el = $('snackbar');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  async function api(url, opts = {}) {
    const res = await fetch(url, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
      ...opts,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `请求失败 (${res.status})`);
    }
    return data;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function switchTab(tab) {
    document.querySelectorAll('.view-section').forEach((sec) => sec.classList.add('hidden'));
    const target = $(`view-${tab}`);
    if (target) target.classList.remove('hidden');
    $('topbar-title').textContent = tabTitles[tab] || '管理后台';

    const navTab = tab === 'editor' ? 'posts' : tab;
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === navTab);
    });

    if (tab === 'overview') loadOverview();
    if (tab === 'posts') loadPosts();
    if (tab === 'settings') loadSettings();
    if (tab === 'friends') loadFriends();
    if (tab === 'about') loadAbout();
  }

  async function checkSession() {
    try {
      const data = await api('/api/admin/session');
      if (data.authenticated) {
        $('login-screen').classList.add('hidden');
        $('app-shell').classList.remove('hidden');
        switchTab('overview');
      } else {
        $('app-shell').classList.add('hidden');
        $('login-screen').classList.remove('hidden');
      }
    } catch {
      $('app-shell').classList.add('hidden');
      $('login-screen').classList.remove('hidden');
    }
  }

  async function loadOverview() {
    try {
      const [ov, cfg] = await Promise.all([api('/api/admin/overview'), api('/api/admin/config')]);
      $('stat-total').textContent = ov.stats.totalPosts;
      $('stat-published').textContent = ov.stats.publishedPosts;
      $('stat-drafts').textContent = ov.stats.draftPosts;
      $('stat-friends').textContent = ov.stats.friendsCount;
      $('hero-greeting').textContent = `你好，${cfg.authorName || '博主'}`;
      applyAccent(cfg.accentColor || '#6750A4');
      renderPostList($('recent-posts-list'), ov.recentPosts || []);
    } catch (e) {
      toast(e.message);
    }
  }

  async function loadPosts() {
    try {
      const data = await api('/api/admin/posts');
      currentPosts = data.posts || [];
      renderFilteredPosts();
    } catch (e) {
      toast(e.message);
    }
  }

  function getFilteredPosts() {
    const q = ($('posts-search').value || '').trim().toLowerCase();
    return currentPosts.filter((p) => {
      if (currentFilter === 'published' && p.isDraft) return false;
      if (currentFilter === 'draft' && !p.isDraft) return false;
      if (currentFilter === 'pinned' && !(p.pinTop > 0)) return false;
      if (q) {
        const hay = `${p.title} ${p.category} ${p.description} ${p.slug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function updateBatchBar() {
    const bar = $('batch-bar');
    if (!bar) return;
    const filtered = getFilteredPosts();
    bar.classList.toggle('hidden', filtered.length === 0);
    $('batch-count').textContent = selectedPostIds.size;
    $('batch-check-all').checked = filtered.length > 0 && filtered.every((p) => selectedPostIds.has(p.id));
    $('batch-draft-btn').disabled = selectedPostIds.size === 0;
    $('batch-publish-btn').disabled = selectedPostIds.size === 0;
    $('batch-delete-btn').disabled = selectedPostIds.size === 0;
  }

  function renderFilteredPosts() {
    renderPostList($('all-posts-list'), getFilteredPosts(), true);
    updateBatchBar();
  }

  function renderPostList(container, posts, selectable = false) {
    if (!posts.length) {
      container.innerHTML = `<div style="padding:32px;text-align:center;color:var(--md-sys-color-on-surface-variant);">还没有动态文章，点击右上角「写文章」开始创作吧！</div>`;
      return;
    }
    container.innerHTML = posts
      .map(
        (p) => `
      <div class="post-row">
        ${selectable ? `<input type="checkbox" class="post-check" data-check-post="${p.id}" ${selectedPostIds.has(p.id) ? 'checked' : ''} aria-label="选择 ${escapeHtml(p.title)}" />` : ''}
        <div style="min-width:0;flex:1;">
          <div class="post-row-title">
            ${p.pinTop > 0 ? '<span class="pill pin">置顶</span>' : ''}
            ${p.isDraft ? '<span class="pill draft">草稿</span>' : ''}
            <span>${escapeHtml(p.title)}</span>
          </div>
          <div class="post-row-meta">
            ${escapeHtml(p.pubDate)} &nbsp;·&nbsp; <span class="pill cat">${escapeHtml(p.category || '未分类')}</span>
            &nbsp;·&nbsp; <code>/post/${escapeHtml(p.slug)}</code>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          ${!p.isDraft ? `<a href="/post/${encodeURIComponent(p.slug)}" target="_blank" class="md-icon-btn" title="前台预览"><span class="material-symbols-rounded">open_in_new</span></a>` : ''}
          <button type="button" class="md-icon-btn" data-edit-post="${p.id}" title="编辑"><span class="material-symbols-rounded">edit</span></button>
          <button type="button" class="md-icon-btn" data-del-post="${p.id}" title="删除"><span class="material-symbols-rounded">delete</span></button>
        </div>
      </div>`
      )
      .join('');

    hydrateIcons(container);
    container.querySelectorAll('[data-check-post]').forEach((cb) => {
      cb.onchange = () => {
        const id = Number(cb.dataset.checkPost);
        if (cb.checked) selectedPostIds.add(id);
        else selectedPostIds.delete(id);
        updateBatchBar();
      };
    });
    container.querySelectorAll('[data-edit-post]').forEach((btn) => {
      btn.onclick = () => openEditor(Number(btn.dataset.editPost));
    });
    container.querySelectorAll('[data-del-post]').forEach((btn) => {
      btn.onclick = async () => {
        if (!confirm('确定删除这篇文章吗？')) return;
        await api(`/api/admin/posts/${btn.dataset.delPost}`, { method: 'DELETE' });
        selectedPostIds.delete(Number(btn.dataset.delPost));
        toast('文章已删除');
        loadPosts();
        loadOverview();
      };
    });
  }

  async function openEditor(postId = null) {
    editingPostId = postId;
    if (postId) {
      const { post } = await api(`/api/admin/posts/${postId}`);
      $('post-title').value = post.title;
      $('post-slug').value = post.slug;
      $('post-category').value = post.category;
      $('post-description').value = post.description;
      $('post-cover').value = post.coverImage;
      $('post-date').value = post.pubDate;
      $('post-pin').value = post.pinTop;
      $('post-is-draft').checked = post.isDraft;
      $('post-content').value = post.content;
      $('post-delete-btn').classList.remove('hidden');
    } else {
      $('post-title').value = '';
      $('post-slug').value = '';
      $('post-category').value = '随笔';
      $('post-description').value = '';
      $('post-cover').value = '';
      $('post-date').value = new Date().toISOString().slice(0, 10);
      $('post-pin').value = 0;
      $('post-is-draft').checked = false;
      $('post-content').value = '';
      $('post-delete-btn').classList.add('hidden');
    }
    updateMarkdownPreview($('post-content').value, $('post-preview'));
    switchTab('editor');
  }

  function simpleMdFallback(raw) {
    return escapeHtml(raw || '')
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
      .replace(/\n/g, '<br>');
  }

  function updateMarkdownPreview(raw, target) {
    target.innerHTML = window.marked ? marked.parse(raw || '') : simpleMdFallback(raw);
  }

  async function savePost() {
    const payload = {
      title: $('post-title').value.trim(),
      slug: $('post-slug').value.trim(),
      category: $('post-category').value.trim() || '未分类',
      description: $('post-description').value.trim(),
      coverImage: $('post-cover').value.trim(),
      pubDate: $('post-date').value,
      pinTop: Number($('post-pin').value) || 0,
      isDraft: $('post-is-draft').checked,
      content: $('post-content').value,
    };
    if (!payload.title) return toast('请填写文章标题');
    try {
      if (editingPostId) {
        await api(`/api/admin/posts/${editingPostId}`, { method: 'PUT', body: JSON.stringify(payload) });
        toast('文章已更新');
      } else {
        const res = await api('/api/admin/posts', { method: 'POST', body: JSON.stringify(payload) });
        editingPostId = res.post?.id || null;
        $('post-delete-btn').classList.remove('hidden');
        toast('文章已创建并保存');
      }
    } catch (e) {
      toast(e.message);
    }
  }

  // Settings
  async function loadSettings() {
    try {
      const cfg = await api('/api/admin/config');
      $('cfg-title').value = cfg.title || '';
      $('cfg-subtitle').value = cfg.subTitle || '';
      $('cfg-description').value = cfg.description || '';
      $('cfg-author').value = cfg.authorName || '';
      $('cfg-emoji').value = cfg.avatarEmoji ?? '';
      $('cfg-avatar').value = cfg.avatarUrl || '';
      $('cfg-bio').value = cfg.bio || '';
      $('cfg-year').value = cfg.startYear || 2024;
      $('cfg-index').value = cfg.indexPage || '';
      $('cfg-particles').checked = cfg.particlesEnabled !== false;
      $('cfg-wallpaper-url').value = cfg.wallpaperUrl || '';
      $('cfg-wallpaper-opacity').value = cfg.wallpaperOpacity ?? 35;
      $('wp-op-val').textContent = cfg.wallpaperOpacity ?? 35;
      $('cfg-wallpaper-blur').value = cfg.wallpaperBlur ?? 0;
      $('wp-blur-val').textContent = cfg.wallpaperBlur ?? 0;
      currentSocialLinks = Array.isArray(cfg.socialLinks) ? cfg.socialLinks : [];
      applyAccent(cfg.accentColor || '#6750A4');
      renderSocialEditor();
    } catch (e) {
      toast(e.message);
    }
  }

  function renderSocialEditor() {
    const box = $('social-links-editor');
    box.innerHTML = currentSocialLinks
      .map(
        (s, i) => `
      <div class="social-editor-row md-field">
        <input type="text" data-soc-idx="${i}" data-soc-key="label" value="${escapeHtml(s.label)}" placeholder="名称" />
        <input type="url" data-soc-idx="${i}" data-soc-key="url" value="${escapeHtml(s.url)}" placeholder="https://..." />
        <select data-soc-idx="${i}" data-soc-key="icon">
          <option value="github" ${s.icon === 'github' ? 'selected' : ''}>GitHub</option>
          <option value="globe" ${s.icon === 'globe' ? 'selected' : ''}>主页</option>
          <option value="rss" ${s.icon === 'rss' ? 'selected' : ''}>RSS</option>
          <option value="bilibili" ${s.icon === 'bilibili' ? 'selected' : ''}>B站</option>
          <option value="mail" ${s.icon === 'mail' ? 'selected' : ''}>邮箱</option>
        </select>
        <button type="button" class="md-icon-btn" data-soc-del="${i}" title="移除"><span class="material-symbols-rounded">close</span></button>
      </div>`
      )
      .join('');

    hydrateIcons(box);
    box.querySelectorAll('[data-soc-key]').forEach((el) => {
      el.oninput = () => {
        currentSocialLinks[Number(el.dataset.socIdx)][el.dataset.socKey] = el.value;
      };
    });
    box.querySelectorAll('[data-soc-del]').forEach((btn) => {
      btn.onclick = () => {
        currentSocialLinks.splice(Number(btn.dataset.socDel), 1);
        renderSocialEditor();
      };
    });
  }

  async function saveSettings() {
    try {
      await api('/api/admin/config', {
        method: 'PUT',
        body: JSON.stringify({
          title: $('cfg-title').value.trim(),
          subTitle: $('cfg-subtitle').value.trim(),
          description: $('cfg-description').value.trim(),
          authorName: $('cfg-author').value.trim(),
          avatarEmoji: $('cfg-emoji').value.trim(),
          avatarUrl: $('cfg-avatar').value.trim(),
          bio: $('cfg-bio').value.trim(),
          startYear: Number($('cfg-year').value) || 2024,
          indexPage: $('cfg-index').value.trim(),
          particlesEnabled: $('cfg-particles').checked,
          wallpaperUrl: $('cfg-wallpaper-url').value.trim(),
          wallpaperOpacity: Number($('cfg-wallpaper-opacity').value) || 35,
          wallpaperBlur: Number($('cfg-wallpaper-blur').value) || 0,
          accentColor: selectedAccent,
          socialLinks: currentSocialLinks.filter((s) => s.url),
        }),
      });
      toast('站点设置已保存，前台刷新即可生效！');
    } catch (e) {
      toast(e.message);
    }
  }

  // Friends
  async function loadFriends() {
    try {
      const data = await api('/api/admin/friends');
      currentFriends = data.friends || [];
      const grid = $('friends-grid');
      if (!currentFriends.length) {
        grid.innerHTML = `<div class="md-card" style="grid-column:1/-1;text-align:center;color:var(--md-sys-color-on-surface-variant);">还没有友链，点击右上角「新增友链」添加吧！</div>`;
        return;
      }
      grid.innerHTML = currentFriends
        .map(
          (f) => `
        <div class="friend-card">
          <div class="friend-top">
            <img class="friend-avatar" src="${escapeHtml(f.avatar || 'https://avatars.githubusercontent.com/u/44914786')}" alt="${escapeHtml(f.name)}" />
            <div style="min-width:0;">
              <div class="friend-name">${escapeHtml(f.name)}</div>
              <div class="friend-desc">${escapeHtml(f.description || f.url)}</div>
            </div>
          </div>
          <div class="friend-actions">
            <button type="button" class="md-btn md-btn-text" data-edit-fr="${f.id}">编辑</button>
            <button type="button" class="md-btn md-btn-text" style="color:var(--md-sys-color-error);" data-del-fr="${f.id}">删除</button>
          </div>
        </div>`
        )
        .join('');
      grid.querySelectorAll('[data-edit-fr]').forEach((btn) => {
        btn.onclick = () => {
          const fr = currentFriends.find((x) => x.id === Number(btn.dataset.editFr));
          if (!fr) return;
          editingFriendId = fr.id;
          $('friend-modal-title').textContent = '编辑友链';
          $('fr-name').value = fr.name;
          $('fr-url').value = fr.url;
          $('fr-avatar').value = fr.avatar || '';
          $('fr-desc').value = fr.description || '';
          $('friend-modal').classList.remove('hidden');
        };
      });
      grid.querySelectorAll('[data-del-fr]').forEach((btn) => {
        btn.onclick = async () => {
          if (!confirm('删除这个友链？')) return;
          await api(`/api/admin/friends/${btn.dataset.delFr}`, { method: 'DELETE' });
          toast('友链已删除');
          loadFriends();
        };
      });
    } catch (e) {
      toast(e.message);
    }
  }

  // About
  async function loadAbout() {
    try {
      const page = await api('/api/admin/pages/about');
      $('about-title').value = page.title || '关于';
      $('about-content').value = page.content || '';
      updateMarkdownPreview($('about-content').value, $('about-preview'));
    } catch (e) {
      toast(e.message);
    }
  }

  // Bind Events
  $('login-form').onsubmit = async (e) => {
    e.preventDefault();
    $('login-error').classList.add('hidden');
    try {
      await api('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password: $('login-password').value }),
      });
      toast('登录成功');
      checkSession();
    } catch (err) {
      $('login-error').textContent = err.message;
      $('login-error').classList.remove('hidden');
    }
  };

  $('logout-btn').onclick = async () => {
    await api('/api/admin/logout', { method: 'POST' });
    checkSession();
  };

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });
  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.onclick = () => switchTab(btn.dataset.goto);
  });

  $('rail-fab').onclick = () => openEditor(null);
  $('topbar-new-post').onclick = () => openEditor(null);
  $('editor-back-btn').onclick = () => switchTab('posts');
  $('post-save-btn').onclick = savePost;
  $('post-delete-btn').onclick = async () => {
    if (!editingPostId || !confirm('确定删除这篇文章吗？')) return;
    await api(`/api/admin/posts/${editingPostId}`, { method: 'DELETE' });
    toast('文章已删除');
    switchTab('posts');
  };
  $('post-content').oninput = (e) => updateMarkdownPreview(e.target.value, $('post-preview'));
  $('about-content').oninput = (e) => updateMarkdownPreview(e.target.value, $('about-preview'));
  $('about-save-btn').onclick = async () => {
    await api('/api/admin/pages/about', {
      method: 'PUT',
      body: JSON.stringify({ title: $('about-title').value.trim() || '关于', content: $('about-content').value }),
    });
    toast('关于页已保存');
  };

  $('posts-search').oninput = renderFilteredPosts;
  $('batch-check-all').onchange = (e) => {
    const filtered = getFilteredPosts();
    if (e.target.checked) filtered.forEach((p) => selectedPostIds.add(p.id));
    else filtered.forEach((p) => selectedPostIds.delete(p.id));
    renderFilteredPosts();
  };
  async function runBatch(action, label) {
    const ids = Array.from(selectedPostIds);
    if (!ids.length) return toast('请先勾选文章');
    if (action === 'delete' && !confirm(`确定删除选中的 ${ids.length} 篇文章吗？此操作不可撤销！`)) return;
    try {
      await api('/api/admin/posts/batch', { method: 'POST', body: JSON.stringify({ ids, action }) });
      selectedPostIds.clear();
      toast(`已${label} ${ids.length} 篇文章`);
      loadPosts();
      loadOverview();
    } catch (err) {
      toast(err.message);
    }
  }
  $('batch-draft-btn').onclick = () => runBatch('draft', '设为草稿');
  $('batch-publish-btn').onclick = () => runBatch('publish', '发布');
  $('batch-delete-btn').onclick = () => runBatch('delete', '删除');
  document.querySelectorAll('.md-chip[data-filter]').forEach((chip) => {
    chip.onclick = () => {
      document.querySelectorAll('.md-chip[data-filter]').forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      currentFilter = chip.dataset.filter;
      renderFilteredPosts();
    };
  });

  // Markdown toolbar snippets
  const snippets = {
    h2: ['\n## ', '标题'],
    h3: ['\n### ', '小标题'],
    bold: ['**', '粗体文字**'],
    italic: ['*', '斜体文字*'],
    quote: ['\n> ', '引用内容'],
    code: ['\n```js\n', '// 代码\n```\n'],
    link: ['[', '链接文字](https://)'],
    image: ['![', '图片描述](https://)'],
    list: ['\n- ', '列表项'],
  };
  document.querySelectorAll('[data-md]').forEach((btn) => {
    btn.onclick = () => {
      const ta = $('post-content');
      const [pre, post] = snippets[btn.dataset.md] || ['', ''];
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const sel = ta.value.slice(start, end);
      ta.value = ta.value.slice(0, start) + pre + (sel || post) + (sel ? post : '') + ta.value.slice(end);
      ta.focus();
      updateMarkdownPreview(ta.value, $('post-preview'));
    };
  });

  $('settings-save-btn').onclick = saveSettings;
  $('cfg-wallpaper-opacity').oninput = (e) => { $('wp-op-val').textContent = e.target.value; };
  $('cfg-wallpaper-blur').oninput = (e) => { $('wp-blur-val').textContent = e.target.value; };
  $('add-social-btn').onclick = () => {
    currentSocialLinks.push({ label: '新链接', url: 'https://', icon: 'globe' });
    renderSocialEditor();
  };
  document.querySelectorAll('#accent-swatches .swatch').forEach((btn) => {
    btn.onclick = () => applyAccent(btn.dataset.color);
  });

  $('add-friend-btn').onclick = () => {
    editingFriendId = null;
    $('friend-modal-title').textContent = '新增友链';
    $('fr-name').value = '';
    $('fr-url').value = '';
    $('fr-avatar').value = '';
    $('fr-desc').value = '';
    $('friend-modal').classList.remove('hidden');
  };
  $('fr-cancel').onclick = () => $('friend-modal').classList.add('hidden');
  $('fr-save').onclick = async () => {
    const payload = {
      name: $('fr-name').value.trim(),
      url: $('fr-url').value.trim(),
      avatar: $('fr-avatar').value.trim(),
      description: $('fr-desc').value.trim(),
    };
    if (!payload.name || !payload.url) return toast('名称和链接不能为空');
    if (editingFriendId) {
      await api(`/api/admin/friends/${editingFriendId}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await api('/api/admin/friends', { method: 'POST', body: JSON.stringify(payload) });
    }
    $('friend-modal').classList.add('hidden');
    toast('友链已保存');
    loadFriends();
  };

  function setThemeIcon(name) {
    const el = $('theme-icon');
    if (!el) return;
    el.innerHTML = SVG_ICONS[name] || '';
  }

  // Theme toggle
  const savedTheme = localStorage.getItem('md3_admin_theme') || 'light';
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    setThemeIcon('light_mode');
  }
  $('theme-toggle-btn').onclick = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('md3_admin_theme', 'light');
      setThemeIcon('dark_mode');
      applyAccent(selectedAccent);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('md3_admin_theme', 'dark');
      setThemeIcon('light_mode');
      document.documentElement.style.removeProperty('--md-sys-color-primary');
      document.documentElement.style.removeProperty('--md-sys-color-primary-container');
      document.documentElement.style.removeProperty('--md-sys-color-on-primary-container');
    }
  };

  checkSession();
})();
