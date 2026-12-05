/* =========================================================
   السلوك المشترك لكل صفحات الموقع
   القائمة الجانبية • التنبيهات (Toast) • نافذة الطلب
   تأثير Ripple للأزرار • ظهور تدريجي • زر العودة للأعلى
   ========================================================= */

/* ---------- القائمة الجانبية (Drawer) ---------- */
function initSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const openBtns = document.querySelectorAll("[data-menu-open]");
    const closeBtns = document.querySelectorAll("[data-menu-close]");
    if (!sidebar) return;

    const open = () => {
        sidebar.classList.add("active");
        overlay && overlay.classList.add("active");
        sidebar.setAttribute("aria-hidden", "false");
        document.body.classList.add("menu-open");
        openBtns.forEach(b => b.setAttribute("aria-expanded", "true"));
    };

    const close = () => {
        sidebar.classList.remove("active");
        overlay && overlay.classList.remove("active");
        sidebar.setAttribute("aria-hidden", "true");
        document.body.classList.remove("menu-open");
        openBtns.forEach(b => b.setAttribute("aria-expanded", "false"));
    };

    openBtns.forEach(b => b.addEventListener("click", open));
    closeBtns.forEach(b => b.addEventListener("click", close));
    overlay && overlay.addEventListener("click", close);
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") close();
    });

    /* تمييز الرابط النشط حسب اسم الصفحة الحالية */
    const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".sidebar a[href], .main-nav a[href]").forEach(a => {
        const href = (a.getAttribute("href") || "").toLowerCase();
        if (href === current) {
            a.classList.add("is-active");
            a.setAttribute("aria-current", "page");
        }
    });
}

/* ---------- تأثير Ripple عند الضغط على الأزرار ---------- */
function initRipple() {
    document.addEventListener("click", e => {
        const btn = e.target.closest(".btn, .icon-btn, .hamburger, .chip, .card-link");
        if (!btn) return;

        const rect = btn.getBoundingClientRect();
        const span = document.createElement("span");
        span.className = "ripple";
        const size = Math.max(rect.width, rect.height);
        span.style.width = span.style.height = size + "px";
        span.style.left = (e.clientX - rect.left - size / 2) + "px";
        span.style.top = (e.clientY - rect.top - size / 2) + "px";
        btn.appendChild(span);
        setTimeout(() => span.remove(), 650);
    });
}

/* ---------- نظام التنبيهات (Toast) ---------- */
function ensureToastHost() {
    let host = document.getElementById("toastHost");
    if (!host) {
        host = document.createElement("div");
        host.id = "toastHost";
        host.setAttribute("role", "status");
        host.setAttribute("aria-live", "polite");
        document.body.appendChild(host);
    }
    return host;
}

function showToast(message, type = "success") {
    const host = ensureToastHost();
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    const icons = { success: "✓", error: "✕", info: "ℹ", warning: "⚠" };
    toast.innerHTML = `<span class="toast__icon">${icons[type] || icons.info}</span><span>${message}</span>`;
    host.appendChild(toast);
    setTimeout(() => toast.classList.add("is-visible"), 10);
    setTimeout(() => {
        toast.classList.remove("is-visible");
        setTimeout(() => toast.remove(), 350);
    }, 3200);
}

/* ---------- نافذة إتمام الطلب (Modal) ---------- */
function openOrderModal(computer) {
    let modal = document.getElementById("orderModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "orderModal";
        modal.className = "modal";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-labelledby", "orderModalTitle");
        modal.innerHTML = `
            <div class="modal__backdrop" data-modal-close></div>
            <div class="modal__panel">
                <button class="icon-btn modal__close" data-modal-close aria-label="إغلاق">✕</button>
                <div class="modal__badge">🛒</div>
                <h3 id="orderModalTitle">إتمام الطلب</h3>
                <p class="modal__product" id="orderProductName"></p>
                <form id="orderForm" novalidate>
                    <label class="field">
                        <span>الاسم الكامل</span>
                        <input type="text" id="orderName" placeholder="مثال: علي حسين" required>
                    </label>
                    <label class="field">
                        <span>رقم الهاتف</span>
                        <input type="tel" id="orderPhone" placeholder="07XX XXX XXXX" required inputmode="tel">
                    </label>
                    <label class="field">
                        <span>المدينة</span>
                        <input type="text" id="orderCity" placeholder="المدينة" required>
                    </label>
                    <label class="check">
                        <input type="checkbox" id="orderAgree" required>
                        <span>أوافق على التواصل معي لتأكيد الطلب</span>
                    </label>
                    <div class="modal__actions">
                        <button type="submit" class="btn btn-success btn-block">تأكيد الطلب</button>
                        <button type="button" class="btn btn-ghost btn-block" data-modal-close>إلغاء</button>
                    </div>
                </form>
            </div>`;
        document.body.appendChild(modal);

        modal.querySelectorAll("[data-modal-close]").forEach(el => {
            el.addEventListener("click", () => closeModal());
        });

        modal.querySelector("#orderForm").addEventListener("submit", e => {
            e.preventDefault();
            const name = modal.querySelector("#orderName").value.trim();
            const phone = modal.querySelector("#orderPhone").value.trim();
            const city = modal.querySelector("#orderCity").value.trim();
            const agree = modal.querySelector("#orderAgree").checked;

            if (name.length < 3) { showToast("الرجاء إدخال الاسم الكامل", "error"); return; }
            if (!/^0?7\d{8,9}$|^\+?\d{10,14}$/.test(phone.replace(/[\s-]/g, ""))) {
                showToast("رقم الهاتف غير صحيح — مثال: 07701234567", "error"); return;
            }
            if (city.length < 2) { showToast("الرجاء إدخال المدينة", "error"); return; }
            if (!agree) { showToast("يجب الموافقة على التواصل لتأكيد الطلب", "warning"); return; }

            closeModal();
            showToast(`تم تسجيل طلبك بنجاح يا ${name.split(" ")[0]}! سنتواصل معك قريباً لتأكيد التوصيل ✅`, "success");
            e.target.reset();
        });

        document.addEventListener("keydown", e => {
            if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
        });
    }

    modal.querySelector("#orderProductName").textContent =
        computer ? `${computer.name} — ${formatPrice(computer.price)}` : "";
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
    setTimeout(() => modal.querySelector("#orderName").focus(), 80);
}

function closeModal() {
    const modal = document.getElementById("orderModal");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
}

/* ---------- الانتقال لصفحة التفاصيل ---------- */
function viewDetails(id) {
    window.location.href = `details.html?id=${id}`;
}

/* ---------- الظهور التدريجي عند التمرير ---------- */
function initReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
        items.forEach(el => el.classList.add("is-revealed"));
        return;
    }

    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    items.forEach(el => io.observe(el));
}

/* ---------- زر العودة للأعلى ---------- */
function initBackToTop() {
    const btn = document.createElement("button");
    btn.id = "backToTop";
    btn.className = "back-to-top";
    btn.setAttribute("aria-label", "العودة إلى الأعلى");
    btn.innerHTML = "↑";
    document.body.appendChild(btn);

    const onScroll = () => {
        btn.classList.toggle("is-visible", window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ---------- سنة حقوق النشر ---------- */
function initYear() {
    document.querySelectorAll("[data-year]").forEach(el => {
        el.textContent = new Date().getFullYear();
    });
}

/* ---------- تشغيل عام عند تحميل أي صفحة ---------- */
document.addEventListener("DOMContentLoaded", () => {
    initSidebar();
    initRipple();
    initReveal();
    initBackToTop();
    initYear();
});
