/* =========================================================
   삼남매유리샷시 — 메인 스크립트
   =========================================================

   ▼▼ 외부 주소 설정 (여기만 바꾸면 사이트 전체에 반영됩니다) ▼▼

   NAVER_BLOG_URL
     - 네이버 블로그 주소가 정해지면 예: "https://blog.naver.com/아이디"
     - 빈 값("")이면 앞면의 '시공 정보 · 블로그 바로가기' 위젯과
       '블로그 전체 보기' 버튼이 자체 블로그(blog/index.html)로 연결됩니다.

   KAKAO_OPENCHAT_URL
     - 정원님이 보내 주신 실제 카카오톡 오픈채팅 주소가 연결되어 있습니다.
     - 아래 모든 카카오 버튼(데스크톱 우측 하단 플로팅 · 모바일 하단 바 ·
       앞면 빠른 연결 카드 · 문의 버튼 · 블로그 글 문의 버튼)이
       새 탭(target="_blank" rel="noopener noreferrer")으로 이 주소를 바로 엽니다.
     - 빈 값("")으로 바꾸면 "연결 준비 중" 안내 모달(전화 바로 걸기 버튼 포함)로 대체됩니다.
   ========================================================= */
const NAVER_BLOG_URL = "";
const KAKAO_OPENCHAT_URL = "https://open.kakao.com/o/sNgCnI2i";

/* posts.json을 불러오지 못한 환경(예: file:// 로 직접 열었을 때)을 위한 백업 데이터
   — blog/posts.json 과 같은 내용으로 유지하세요. */
const FALLBACK_POSTS = [
  {
    slug: "window-sash-glass-check-guide",
    path: "blog/window-sash-glass-check-guide.html",
    title: "유리·샷시·강화도어 교체·수리 전 미리 사진으로 확인할 5가지",
    category: "시공 전 체크 가이드",
    date: "2026-12-23",
    excerpt:
      "전화 상담 전에 현장 사진을 미리 준비해 두면 확인 시간이 줄고 견적 안내도 빨라집니다. 유리 교체, 샷시 수리, 강화도어·플로어힌지 수리 문의 전에 챙겨 두면 좋은 사진 5가지를 정리했습니다.",
    image: "assets/work/sash-living-3panel-sunny.jpg",
    imageAlt: "햇살 드는 거실에 시공한 대형 3짝 발코니 샷시 (실제 시공 사진)"
  }
];

(function () {
  "use strict";

  const ROOT = (document.body && document.body.dataset.root) || "";

  /* ---------- Header : 스크롤 그림자 & 모바일 메뉴 ---------- */
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");

  function closeNav() {
    if (!header) return;
    header.classList.remove("is-nav-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "메뉴 열기");
    }
  }

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (navToggle && header) {
    navToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const open = header.classList.toggle("is-nav-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });

    document.querySelectorAll(".nav a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("click", (event) => {
      if (header.classList.contains("is-nav-open") && !header.contains(event.target)) {
        closeNav();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  /* ---------- FAQ 아코디언 ---------- */
  const faqButtons = document.querySelectorAll(".faq-q");
  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      if (!item) return;
      const willOpen = !item.classList.contains("is-open");

      document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          const openBtn = openItem.querySelector(".faq-q");
          if (openBtn) openBtn.setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("is-open", willOpen);
      button.setAttribute("aria-expanded", String(willOpen));
    });
  });

  /* ---------- Kakao open chat ---------- */
  const kakaoModal = document.getElementById("kakao-modal");
  let lastFocused = null;

  function openKakaoModal() {
    if (!kakaoModal) {
      window.alert("카카오톡 오픈채팅 주소 연결 준비 중입니다. 전화 010-6285-6692 또는 이메일 Phy6285@naver.com으로 문의해 주세요.");
      return;
    }
    lastFocused = document.activeElement;
    kakaoModal.hidden = false;
    document.body.classList.add("is-modal-open");
    const focusTarget = kakaoModal.querySelector("#modal-call") || kakaoModal.querySelector(".modal-card");
    if (focusTarget) {
      window.requestAnimationFrame(() => focusTarget.focus());
    }
  }

  function closeKakaoModal() {
    if (!kakaoModal || kakaoModal.hidden) return;
    kakaoModal.hidden = true;
    document.body.classList.remove("is-modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  document.querySelectorAll("[data-kakao-open]").forEach((trigger) => {
    /* 주소가 설정되어 있으면 정적 링크(a 태그)도 같은 주소·새 탭 속성으로 맞춰 둡니다. */
    if (KAKAO_OPENCHAT_URL && trigger.tagName === "A") {
      trigger.setAttribute("href", KAKAO_OPENCHAT_URL);
      trigger.setAttribute("target", "_blank");
      trigger.setAttribute("rel", "noopener noreferrer");
    }

    trigger.addEventListener("click", (event) => {
      if (KAKAO_OPENCHAT_URL) {
        if (trigger.tagName === "A" && trigger.getAttribute("href") === KAKAO_OPENCHAT_URL) {
          /* a 태그의 기본 동작(target=_blank rel=noopener noreferrer)으로 새 탭 열기 */
          return;
        }
        event.preventDefault();
        window.open(KAKAO_OPENCHAT_URL, "_blank", "noopener,noreferrer");
      } else {
        event.preventDefault();
        openKakaoModal();
      }
    });
  });

  if (kakaoModal) {
    kakaoModal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", closeKakaoModal);
    });

    kakaoModal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeKakaoModal();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = Array.from(
        kakaoModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- 주소 복사 & 토스트 ---------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-show"), 2200);
  }

  const copyBtn = document.getElementById("copy-addr");
  const addrText = document.getElementById("addr-text");
  if (copyBtn && addrText) {
    copyBtn.addEventListener("click", async () => {
      const text = addrText.textContent.trim();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        showToast("주소가 복사되었습니다.");
      } catch (err) {
        showToast("주소를 복사하지 못했습니다. 주소를 길게 눌러 복사해 주세요.");
      }
    });
  }

  /* ---------- 스크롤 등장 애니메이션 ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ---------- 시공 영상 : 한 편을 재생하면 다른 영상은 정지 ---------- */
  const shortsVideos = Array.from(document.querySelectorAll(".shorts-video"));
  shortsVideos.forEach((video) => {
    video.addEventListener("play", () => {
      shortsVideos.forEach((other) => {
        if (other !== video && !other.paused) other.pause();
      });
    });
  });

  /* ---------- 블로그 데이터 : blog/posts.json ---------- */
  function postLink(post) {
    return ROOT + post.path;
  }

  function buildPostCard(post) {
    const card = document.createElement("a");
    card.className = "post-card";
    card.href = postLink(post);

    const thumb = document.createElement("span");
    thumb.className = "post-thumb";
    const img = document.createElement("img");
    img.src = ROOT + post.image;
    img.alt = post.imageAlt || post.title;
    img.loading = "lazy";
    img.decoding = "async";
    thumb.appendChild(img);

    const body = document.createElement("span");
    body.className = "post-body";

    const meta = document.createElement("span");
    meta.className = "post-meta";
    const cat = document.createElement("span");
    cat.textContent = post.category;
    const sep = document.createElement("span");
    sep.className = "sep";
    sep.textContent = "·";
    const time = document.createElement("time");
    time.dateTime = post.date;
    time.textContent = post.date;
    meta.append(cat, sep, time);

    const title = document.createElement("h3");
    title.textContent = post.title;

    const excerpt = document.createElement("span");
    excerpt.className = "post-excerpt";
    excerpt.textContent = post.excerpt;

    const more = document.createElement("span");
    more.className = "post-more";
    more.textContent = "글 읽어보기";
    more.insertAdjacentHTML(
      "beforeend",
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
    );

    body.append(meta, title, excerpt, more);
    card.append(thumb, body);
    return card;
  }

  function renderPosts(posts) {
    if (!Array.isArray(posts) || !posts.length) return;
    const latest = posts[0];

    /* 앞면 블로그 위젯 */
    const widgetLatest = document.getElementById("blog-widget-latest");
    const widgetMore = document.getElementById("blog-widget-more");
    const widgetTitle = document.getElementById("bw-title");
    const widgetExcerpt = document.getElementById("bw-excerpt");
    const widgetCat = document.getElementById("bw-cat");
    const widgetDate = document.getElementById("bw-date");
    const widgetThumb = document.getElementById("bw-thumb-img");

    if (widgetLatest) widgetLatest.href = NAVER_BLOG_URL || postLink(latest);
    if (widgetMore) widgetMore.href = NAVER_BLOG_URL || ROOT + "blog/index.html";
    if (widgetTitle) widgetTitle.textContent = latest.title;
    if (widgetExcerpt) widgetExcerpt.textContent = latest.excerpt;
    if (widgetCat) widgetCat.textContent = latest.category;
    if (widgetDate) {
      widgetDate.dateTime = latest.date;
      widgetDate.textContent = latest.date;
    }
    if (widgetThumb && latest.image) {
      widgetThumb.src = ROOT + latest.image;
      widgetThumb.alt = latest.imageAlt || latest.title;
    }

    const blogIndexLink = document.getElementById("blog-index-link");
    if (blogIndexLink && NAVER_BLOG_URL) blogIndexLink.href = NAVER_BLOG_URL;

    /* 앞면 '시공 정보 · 블로그' 섹션 카드 */
    const homeGrid = document.getElementById("blog-home-grid");
    if (homeGrid) {
      homeGrid.innerHTML = "";
      posts.forEach((post) => homeGrid.appendChild(buildPostCard(post)));
    }

    /* 블로그 목록 페이지(blog/index.html) 카드 */
    const listGrid = document.getElementById("blog-list-grid");
    if (listGrid) {
      listGrid.innerHTML = "";
      posts.forEach((post) => listGrid.appendChild(buildPostCard(post)));
    }
    const blogCount = document.getElementById("blog-count");
    if (blogCount) blogCount.textContent = `총 ${posts.length}편`;
  }

  async function loadPosts() {
    let posts = null;
    try {
      const res = await fetch(ROOT + "blog/posts.json", { cache: "no-cache" });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.posts)) posts = data.posts;
      }
    } catch (err) {
      /* file:// 등 fetch 불가 환경 → 백업 데이터 사용 */
    }
    renderPosts(posts || FALLBACK_POSTS);
  }

  /* ---------- 실제 시공 현장 갤러리 : 분류 필터 + 라이트박스 ---------- */
  const galleryItems = Array.from(document.querySelectorAll("#gallery-grid .gallery-item"));
  const galleryChips = Array.from(document.querySelectorAll(".gallery-chip"));
  const galleryShown = document.getElementById("gallery-shown");
  let visibleGalleryItems = galleryItems.slice();

  function applyGalleryFilter(filter) {
    visibleGalleryItems = galleryItems.filter(
      (item) => filter === "all" || item.dataset.cat === filter
    );
    galleryItems.forEach((item) => {
      item.hidden = !visibleGalleryItems.includes(item);
    });
    galleryChips.forEach((chip) => {
      const active = chip.dataset.filter === filter;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    if (galleryShown) galleryShown.textContent = String(visibleGalleryItems.length);
  }

  galleryChips.forEach((chip) => {
    chip.addEventListener("click", () => applyGalleryFilter(chip.dataset.filter));
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCat = document.getElementById("lightbox-cat");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCount = document.getElementById("lightbox-count");
  let lbIndex = 0;
  let lbLastFocus = null;

  function showLightbox(index) {
    if (!visibleGalleryItems.length || !lbImg) return;
    lbIndex = (index + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[lbIndex];
    const img = item.querySelector("img");
    if (!img) return;
    lbImg.src = img.getAttribute("src");
    lbImg.alt = img.getAttribute("alt") || item.dataset.caption || "";
    if (lbCat) lbCat.textContent = item.dataset.catLabel || "";
    if (lbCaption) lbCaption.textContent = item.dataset.caption || "";
    if (lbCount) lbCount.textContent = `${lbIndex + 1} / ${visibleGalleryItems.length}`;
  }

  function openLightbox(item) {
    if (!lightbox) return;
    const idx = visibleGalleryItems.indexOf(item);
    if (idx === -1) return;
    lbLastFocus = document.activeElement;
    showLightbox(idx);
    lightbox.hidden = false;
    document.body.classList.add("is-modal-open");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) window.requestAnimationFrame(() => closeBtn.focus());
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("is-modal-open");
    lbImg.removeAttribute("src");
    lbImg.removeAttribute("alt");
    if (lbLastFocus && typeof lbLastFocus.focus === "function") lbLastFocus.focus();
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  if (lightbox) {
    lightbox.querySelectorAll("[data-lb-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    const prevBtn = lightbox.querySelector("[data-lb-prev]");
    const nextBtn = lightbox.querySelector("[data-lb-next]");
    if (prevBtn) prevBtn.addEventListener("click", () => showLightbox(lbIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showLightbox(lbIndex + 1));

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showLightbox(lbIndex - 1);
      } else if (event.key === "ArrowRight") {
        showLightbox(lbIndex + 1);
      } else if (event.key === "Tab") {
        const focusables = Array.from(lightbox.querySelectorAll("button")).filter(
          (el) => el.offsetParent !== null
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    /* 모바일 좌우 스와이프 */
    let touchStartX = null;
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length === 1) touchStartX = event.touches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (event) => {
        if (touchStartX === null) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 44) showLightbox(lbIndex + (dx < 0 ? 1 : -1));
      },
      { passive: true }
    );
  }

  /* ---------- 상단 「실시간 간편 견적 신청」 폼 ---------- */
  const quoteForm = document.getElementById("quote-form");
  const quoteFormView = document.getElementById("quote-form-view");
  const quoteDone = document.getElementById("quote-done");

  if (quoteForm && quoteFormView && quoteDone) {
    const QUOTE_AJAX_URL = "https://formsubmit.co/ajax/Phy6285@naver.com";
    const QUOTE_SMS_NUMBER = "010-6285-6692";
    const QUOTE_SUBMIT_TEXT = "무료 견적 상담 신청하기";
    const QUOTE_SUCCESS_MSG =
      "이메일로 접수 요청을 보냈습니다. 더 빠른 확인을 원하시면 문자·카카오톡으로도 바로 보내실 수 있어요.";
    const QUOTE_FAIL_MSG =
      "자동 이메일 전송에 실패했어요. 아래 버튼으로 문자나 카카오톡으로 바로 보내 주세요.";

    const qfName = document.getElementById("qf-name");
    const qfPhone = document.getElementById("qf-phone");
    const qfRegion = document.getElementById("qf-region");
    const qfType = document.getElementById("qf-type");
    const qfMessage = document.getElementById("qf-message");
    const qfConsent = document.getElementById("qf-consent");
    const qfError = document.getElementById("qf-error");
    const qfSubmit = document.getElementById("qf-submit");
    const qfSubmitLabel = document.getElementById("qf-submit-label");

    const qdStatus = document.getElementById("qd-status");
    const qdSummary = document.getElementById("qd-summary");
    const qdCopy = document.getElementById("qd-copy");
    const qdSms = document.getElementById("qd-sms");
    const qdAgain = document.getElementById("qd-again");

    function showQuoteError(message, field) {
      if (qfError) {
        qfError.textContent = message;
        qfError.hidden = false;
      }
      if (field && typeof field.focus === "function") field.focus();
    }

    function clearQuoteError() {
      if (qfError) qfError.hidden = true;
      [qfName, qfPhone, qfMessage, qfConsent].forEach((el) => {
        if (el) el.removeAttribute("aria-invalid");
      });
    }

    /* 사용자가 값을 고치면 이전 안내 문구를 바로 지웁니다. */
    [qfName, qfPhone, qfMessage, qfConsent, qfRegion, qfType].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", clearQuoteError);
      el.addEventListener("change", clearQuoteError);
    });

    function buildQuoteSummary(v) {
      return [
        "[삼남매유리샷시] 실시간 간편 견적 신청",
        `성함/업체명: ${v.name || "(미입력)"}`,
        `연락처: ${v.phone}`,
        `지역: ${v.region}`,
        `문의 종류: ${v.type}`,
        `문의 내용: ${v.message || "(미입력)"}`,
      ].join("\n");
    }

    async function copyQuoteText(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (err) {
        /* 보안 컨텍스트 클립보드가 막힌 경우 아래 예비 방식으로 시도 */
      }
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        const copied = document.execCommand("copy");
        document.body.removeChild(ta);
        return copied;
      } catch (err) {
        return false;
      }
    }

    async function sendQuoteRequest(values) {
      const controller = "AbortController" in window ? new AbortController() : null;
      const timer = controller ? window.setTimeout(() => controller.abort(), 12000) : null;
      try {
        const res = await fetch(QUOTE_AJAX_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `[삼남매유리샷시] 새 견적 신청 - ${values.name || "성함 미입력"} (${values.region})`,
            _captcha: "false",
            _template: "table",
            "성함/업체명": values.name || "(미입력)",
            "연락처": values.phone,
            "지역": values.region,
            "문의 종류": values.type,
            "문의 내용": values.message || "(미입력)",
            "개인정보 수집 동의": "동의",
          }),
          signal: controller ? controller.signal : undefined,
        });
        if (!res.ok) return false;
        const data = await res.json().catch(() => null);
        if (data && (data.success === false || data.success === "false")) return false;
        return true;
      } catch (err) {
        return false;
      } finally {
        if (timer) window.clearTimeout(timer);
      }
    }

    quoteForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearQuoteError();

      const values = {
        name: (qfName.value || "").trim(),
        phone: (qfPhone.value || "").trim(),
        region: qfRegion.value,
        type: qfType.value,
        message: (qfMessage.value || "").trim(),
      };
      const phoneDigits = values.phone.replace(/\D/g, "");

      if (!values.phone) {
        qfPhone.setAttribute("aria-invalid", "true");
        showQuoteError("연락처를 입력해 주세요. (예: 010-1234-5678)", qfPhone);
        return;
      }
      if (phoneDigits.length < 9 || phoneDigits.length > 12) {
        qfPhone.setAttribute("aria-invalid", "true");
        showQuoteError("연락처를 다시 확인해 주세요. (예: 010-1234-5678)", qfPhone);
        return;
      }
      if (!qfConsent.checked) {
        qfConsent.setAttribute("aria-invalid", "true");
        showQuoteError("견적 상담 연락을 위한 정보 수집에 동의해 주세요.", qfConsent);
        return;
      }

      qfSubmit.disabled = true;
      qfSubmitLabel.textContent = "신청 내용 보내는 중…";

      const summary = buildQuoteSummary(values);
      const sent = await sendQuoteRequest(values);

      qdStatus.textContent = sent ? QUOTE_SUCCESS_MSG : QUOTE_FAIL_MSG;
      qdSummary.textContent = summary;
      quoteDone.classList.toggle("is-fail", !sent);
      if (qdSms) qdSms.href = `sms:${QUOTE_SMS_NUMBER}?body=${encodeURIComponent(summary)}`;

      quoteFormView.hidden = true;
      quoteDone.hidden = false;
      try {
        quoteDone.scrollIntoView({ block: "nearest", behavior: "smooth" });
      } catch (err) {
        /* 구형 브라우저는 무시 */
      }

      const copied = await copyQuoteText(summary);
      qdCopy.textContent = copied
        ? "신청 내용을 클립보드에 복사했어요. 문자나 카카오톡에 붙여넣어 보내 주세요."
        : "클립보드 복사가 자동으로 되지 않았어요. 아래 신청 내용을 길게 눌러 복사해 주세요.";
    });

    if (qdAgain) {
      qdAgain.addEventListener("click", () => {
        quoteDone.hidden = true;
        quoteFormView.hidden = false;
        qfSubmit.disabled = false;
        qfSubmitLabel.textContent = QUOTE_SUBMIT_TEXT;
        clearQuoteError();
        if (qfName) qfName.focus();
      });
    }
  }

  loadPosts();
})();
