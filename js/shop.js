/* =========================================================
   صفحة المتجر — بحث • تصفية حسب النوع • فرز بالسعر/الاسم
   ========================================================= */

(function () {
    const grid = document.getElementById("shopGrid");
    const searchInput = document.getElementById("searchInput");
    const typeFilter = document.getElementById("typeFilter");
    const sortSelect = document.getElementById("sortSelect");
    const resultCount = document.getElementById("resultCount");
    if (!grid) return;

    /* دعم روابط الأصناف من الفوتر: shop.html?type=gaming */
    const params = new URLSearchParams(window.location.search);
    const presetType = params.get("type");
    if (presetType && TYPE_META[presetType]) {
        typeFilter.value = presetType;
    }

    const state = { q: "", type: typeFilter.value, sort: "default" };

    function getFiltered() {
        let list = ALL_COMPUTERS.slice();

        /* بحث بالاسم أو الماركة */
        if (state.q) {
            const q = state.q.trim().toLowerCase();
            list = list.filter(c =>
                c.name.toLowerCase().includes(q) ||
                c.brand.toLowerCase().includes(q) ||
                typeMeta(c.type).label.includes(q)
            );
        }

        /* تصفية بالنوع */
        if (state.type !== "all") {
            list = list.filter(c => c.type === state.type);
        }

        /* الفرز */
        switch (state.sort) {
            case "price-asc":  list.sort((a, b) => a.price - b.price); break;
            case "price-desc": list.sort((a, b) => b.price - a.price); break;
            case "name":       list.sort((a, b) => a.name.localeCompare(b.name, "en")); break;
            default: break; /* الحسب الترتيب الأصلي */
        }
        return list;
    }

    function productCard(pc, index) {
        const meta = typeMeta(pc.type);
        const el = document.createElement("article");
        el.className = "card product-card";
        el.setAttribute("data-reveal", "");
        el.style.transitionDelay = Math.min(index * 70, 350) + "ms";
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "link");
        el.setAttribute("aria-label", `عرض تفاصيل ${pc.name}`);
        el.innerHTML = `
            <span class="badge-type">${meta.icon} ${meta.label}</span>
            <div class="card__media">
                <img src="${pc.image}" alt="${pc.name}" loading="lazy">
            </div>
            <div class="card__content">
                <h3>${pc.name}</h3>
                <p class="tagline">${pc.tagline}</p>
                <div class="price-row">
                    <span class="price">${formatPrice(pc.price)}</span>
                    <small>متوفر ✅</small>
                </div>
                <div class="card__actions">
                    <button class="btn btn-primary" data-act="details">التفاصيل</button>
                    <button class="btn btn-ghost" data-act="order">🛒 اطلب</button>
                </div>
            </div>`;

        el.addEventListener("click", e => {
            const act = e.target.closest("[data-act]");
            if (act && act.dataset.act === "order") {
                e.stopPropagation();
                openOrderModal(pc);
                return;
            }
            viewDetails(pc.id);
        });

        el.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                viewDetails(pc.id);
            }
        });

        return el;
    }

    function emptyState() {
        const el = document.createElement("div");
        el.className = "empty-state";
        el.innerHTML = `
            <span class="emoji">🔎</span>
            <h3>ماكو نتائج مطابقة!</h3>
            <p>جرّب كلمة بحث مختلفة أو أزل عوامل التصفية لعرض جميع الأجهزة.</p>
            <button class="btn btn-primary" id="clearFilters">عرض كل الأجهزة</button>`;
        el.querySelector("#clearFilters").addEventListener("click", () => {
            searchInput.value = "";
            typeFilter.value = "all";
            sortSelect.value = "default";
            state.q = "";
            state.type = "all";
            state.sort = "default";
            render();
            showToast("تم عرض جميع الأجهزة", "info");
        });
        return el;
    }

    function render() {
        const list = getFiltered();
        grid.innerHTML = "";

        resultCount.textContent =
            list.length === 0 ? "لا نتائج" :
            list.length === 1 ? "جهاز واحد" :
            list.length === 2 ? "جهازان" :
            list.length <= 10 ? `${list.length} أجهزة` : `${list.length} جهازاً`;

        if (list.length === 0) {
            grid.appendChild(emptyState());
            return;
        }

        list.forEach((pc, i) => grid.appendChild(productCard(pc, i)));

        /* إعادة تشغيل الظهور التدريجي للعناصر الجديدة */
        requestAnimationFrame(() => {
            grid.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-revealed"));
        });
    }

    /* الأحداث */
    searchInput.addEventListener("input", () => { state.q = searchInput.value; render(); });
    typeFilter.addEventListener("change", () => { state.type = typeFilter.value; render(); });
    sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; render(); });

    render();
})();
