// 내 메뉴: 자주 먹는 메뉴를 이 폰(브라우저)에만 저장해서 앱의 메뉴 목록에 섞는다.
// 메뉴 추가 문의: 넣고 싶은 메뉴를 개발자에게 보낸다 (store.js 의 suggest 가 Firebase 에 남긴다).
// menus.js 다음, app.js 앞에서 불러온다.
(function () {
  const KEY = "mymenus";
  const MAX_MINE = 30;
  const EMOJIS = ["🍽️", "🍚", "🍜", "🍝", "🍔", "🍕", "🍗", "🥩", "🍣", "🥗", "🍲", "🥟"];
  const FORMS = ["밥", "면", "빵", "고기", "기타"];
  const toast = (m) => (window.App ? window.App.toast(m) : console.log(m));

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function readSaved() {
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }
  function writeSaved(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { toast("이 브라우저는 저장을 막고 있어요"); }
  }

  function toMenu(d) {
    return {
      name: d.name, emoji: d.emoji, category: d.category, spicy: d.spicy, form: d.form,
      flavors: [], moods: ["든든"], solo: true, group: true, tags: ["내 메뉴"], mine: true,
    };
  }

  // 저장된 내 메뉴를 MENUS 에 붙인다 (이름이 겹치면 건너뛴다)
  function mount() {
    readSaved().forEach((d) => {
      if (d && d.name && !MENUS.some((m) => m.name === d.name)) MENUS.push(toMenu(d));
    });
  }

  function changed() {
    window.dispatchEvent(new Event("mymenus"));
  }

  // ---------- 시트 공통 ----------
  function openSheet(label, build) {
    const back = el("div", "sheet-back");
    const panel = el("div", "sheet-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", label);
    back.appendChild(panel);
    const close = () => { back.remove(); document.body.style.overflow = ""; };
    back.addEventListener("click", (e) => { if (e.target === back) close(); });
    build(panel, close);
    document.body.appendChild(back);
    document.body.style.overflow = "hidden";
  }

  function sheetHead(title, close) {
    const head = el("div", "pick-head");
    head.appendChild(el("h2", "panel-title", title));
    const x = el("button", "text-btn pick-x", "✕");
    x.type = "button";
    x.setAttribute("aria-label", "닫기");
    x.addEventListener("click", close);
    head.appendChild(x);
    return head;
  }

  function chips(options, initial, onPick, toneFn) {
    const row = el("div", "cat-row cat-wrap");
    const btns = options.map((opt) => {
      const b = el("button", "cat-chip", opt);
      b.type = "button";
      if (toneFn) b.style.setProperty("--tone", toneFn(opt));
      b.addEventListener("click", () => {
        btns.forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        onPick(opt);
      });
      row.appendChild(b);
      return b;
    });
    btns[Math.max(0, options.indexOf(initial))].setAttribute("aria-pressed", "true");
    return row;
  }

  // ---------- 내 메뉴 ----------
  function openMine() {
    openSheet("내 메뉴", (panel, close) => {
      panel.appendChild(sheetHead("내 메뉴", close));
      panel.appendChild(el("p", "credits-note", "자주 먹는 메뉴를 적어 두면 뽑기와 같이 정하기에서 같이 나와요. 이 폰에만 저장돼요."));

      const d = { name: "", emoji: EMOJIS[0], category: CATEGORIES[0], spicy: 0, form: "기타" };
      const name = el("input");
      name.type = "text";
      name.maxLength = 20;
      name.placeholder = "메뉴 이름 (예: 엄마표 김치찜)";
      name.setAttribute("aria-label", "메뉴 이름");
      name.autocomplete = "off";
      panel.appendChild(name);

      const field = (title, node) => {
        panel.appendChild(el("p", "mine-label", title));
        panel.appendChild(node);
      };
      field("이모지", chips(EMOJIS, d.emoji, (v) => (d.emoji = v)));
      field("종류", chips(CATEGORIES, d.category, (v) => (d.category = v), (c) => CATEGORY_TONE[c]));
      field("형태", chips(FORMS, d.form, (v) => (d.form = v)));
      field("맵기", chips(SPICE_LABELS, SPICE_LABELS[0], (v) => (d.spicy = SPICE_LABELS.indexOf(v))));

      const add = el("button", "pill pill-ink mine-add", "내 메뉴에 넣기");
      add.type = "button";
      const listBox = el("div", "mine-list");
      const renderList = () => {
        listBox.innerHTML = "";
        const saved = readSaved();
        if (saved.length) listBox.appendChild(el("p", "mine-label", "내가 넣은 메뉴 " + saved.length + "개"));
        saved.forEach((s) => {
          const row = el("div", "g-item");
          row.append(el("span", "g-item-emoji", s.emoji));
          const t = el("span", "g-item-text");
          t.append(el("strong", "", s.name), el("small", "", s.category + (s.spicy > 0 ? " · " + SPICE_LABELS[s.spicy] : "")));
          const del = el("button", "g-item-del", "✕");
          del.type = "button";
          del.setAttribute("aria-label", s.name + " 지우기");
          del.addEventListener("click", () => {
            writeSaved(readSaved().filter((v) => v.name !== s.name));
            const i = MENUS.findIndex((m) => m.mine && m.name === s.name);
            if (i >= 0) MENUS.splice(i, 1);
            renderList();
            changed();
          });
          row.append(t, del);
          listBox.appendChild(row);
        });
      };
      add.addEventListener("click", () => {
        d.name = name.value.trim().slice(0, 20);
        if (!d.name) { toast("메뉴 이름을 적어 주세요"); name.focus(); return; }
        if (MENUS.some((m) => m.name.replace(/\s+/g, "") === d.name.replace(/\s+/g, ""))) { toast("이미 있는 메뉴예요"); return; }
        const saved = readSaved();
        if (saved.length >= MAX_MINE) { toast("내 메뉴는 " + MAX_MINE + "개까지 넣을 수 있어요"); return; }
        saved.push({ name: d.name, emoji: d.emoji, category: d.category, spicy: d.spicy, form: d.form });
        writeSaved(saved);
        MENUS.push(toMenu(d));
        name.value = "";
        toast("내 메뉴에 넣었어요");
        renderList();
        changed();
      });
      renderList();
      panel.append(add, listBox);
      setTimeout(() => name.focus(), 50);
    });
  }

  // ---------- 메뉴 추가 문의 ----------
  const LAST = "suggestAt";
  // prefill: 둘러보기 검색어처럼 미리 채워 둘 메뉴 이름 (클릭 이벤트로 불리면 무시)
  function openSuggest(prefill) {
    openSheet("메뉴 추가 문의", (panel, close) => {
      panel.appendChild(sheetHead("메뉴 추가 문의", close));
      panel.appendChild(el("p", "credits-note", "앱에 없는 메뉴나 브랜드를 알려 주세요. 개발자에게 전달돼요. 개인정보는 적지 마세요."));
      const text = el("input");
      text.type = "text";
      text.maxLength = 80;
      text.placeholder = "예: 노브랜드버거 불고기버거";
      text.setAttribute("aria-label", "추가하고 싶은 메뉴");
      text.autocomplete = "off";
      if (typeof prefill === "string") text.value = prefill.slice(0, 80);
      const send = el("button", "pill pill-ink mine-add", "보내기");
      send.type = "button";
      send.addEventListener("click", async () => {
        const v = text.value.trim();
        if (!v) { toast("메뉴 이름을 적어 주세요"); return; }
        let last = 0;
        try { last = Number(localStorage.getItem(LAST)) || 0; } catch (e) { /* 무시 */ }
        if (Date.now() - last < 20000) { toast("잠시 뒤에 다시 보내 주세요"); return; }
        send.disabled = true;
        try {
          const { Store } = await import("./store.js?v=36");
          await Store.suggest(v);
          try { localStorage.setItem(LAST, String(Date.now())); } catch (e) { /* 무시 */ }
          toast("보냈어요. 고마워요!");
          close();
        } catch (e) {
          console.error(e);
          toast("보내지 못했어요. 잠시 뒤 다시 해 주세요");
          send.disabled = false;
        }
      });
      text.addEventListener("keydown", (e) => { if (e.key === "Enter") send.click(); });
      panel.append(text, send);
      setTimeout(() => text.focus(), 50);
    });
  }

  mount();
  window.MyMenus = { openMine, openSuggest };
  const a = document.getElementById("btn-mine");
  const b = document.getElementById("btn-suggest");
  if (a) a.addEventListener("click", openMine);
  if (b) b.addEventListener("click", openSuggest);
  // 둘러보기 위쪽 링크와 검색 결과가 없을 때 버튼도 같은 문의 창을 연다
  const top = document.getElementById("btn-suggest-top");
  if (top) top.addEventListener("click", () => openSuggest());
  const empty = document.getElementById("btn-suggest-empty");
  const search = document.getElementById("browse-search");
  if (empty) empty.addEventListener("click", () => openSuggest(search ? search.value.trim() : ""));
})();
