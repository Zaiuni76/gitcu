/* =========================================================
   صفحة التوصيات — مطابقة الميزانية + نوع الاستخدام
   مع التحقق من المدخلات، أفضل اختيار، والحالة الفارغة
   ========================================================= */

(function () {
    const form = document.getElementById("recoForm");
    if (!form) return;

    const budgetInput = document.getElementById("budgetInput");
    const budgetRange = document.getElementById("budgetRange");
    const budgetValue = document.getElementById("budgetValue");
    const budgetField = document.getElementById("budgetField");
    const results = document.getElementById("resultsArea");

    /* ---- مزامنة شريط الميزانية مع الحقل الرقمي ---- */
    budgetRange.addEventListener("input", () => {
        budgetInput.value = budgetRange.value;
        budgetValue.textContent = "$" + budgetRange.value;
        budgetField.classList.remove("has-error");
    });

    budgetInput.addEventListener("input", () => {
        const v = parseInt(budgetInput.value, 10);
        if (!isNaN(v)) {
            budgetValue.textContent = "$" + v.toLocaleString("en-US");
            if (v >= 200 && v <= 1500) budgetRange.value = v;
        }
        budgetField.classList.remove("has-error");
    });

    /* ---- اختيار شريحة الاستخدام ---- */
    const chips = form.querySelectorAll(".usage-chip");
    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            chips.forEach(c => c.classList.remove("is-selected"));
            chip.classList.add("is-selected");
        });
    });

    function selectedUsage() {
        return form.querySelector('input[name="usage"]:checked').value;
    }

    /* ---- بناء بطاقة منتج ---- */
    function card(pc, index) {
        const meta = typeMeta(pc.type);
        const el = document.createElement("article");
        el.className = "card product-card";
        el.style.transitionDelay = (index * 70) + "ms";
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
                    <small>التوفر: متوفر ✅</small>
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
        return el;
    }

    /* ---- الحالة الفارغة ---- */
    function emptyState(budget, usage) {
        const candidates = ALL_COMPUTERS
            .filter(c => usage === "any" || c.type === usage)
            .sort((a, b) => a.price - b.price);
        const cheapest = candidates[0];
        const suggestion = cheapest
            ? `أقل جهاز ${usage === "any" ? "" : "من نوع " + typeMeta(usage).label + " "}متوفر يبدأ من <b>${formatPrice(cheapest.price)}</b> — جرّب رفع ميزانيتك قليلاً أو اختر صنفاً آخر.`
            : "لا توجد أجهزة في هذا الصنف حالياً.";

        const el = document.createElement("div");
        el.className = "empty-state";
        el.innerHTML = `
            <span class="emoji">🤔</span>
            <h3>ماكو جهاز يطابق ميزانيتك حالياً</h3>
            <p>${suggestion}</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                ${cheapest ? `<button class="btn btn-primary" id="raiseBudget">جرب ميزانية ${formatPrice(cheapest.price)}</button>` : ""}
                <a href="shop.html" class="btn btn-ghost">تصفح كل الأجهزة</a>
            </div>`;

        const raise = el.querySelector("#raiseBudget");
        if (raise) {
            raise.addEventListener("click", () => {
                budgetInput.value = cheapest.price;
                budgetValue.textContent = formatPrice(cheapest.price);
                if (cheapest.price >= 200 && cheapest.price <= 1500) budgetRange.value = cheapest.price;
                form.requestSubmit();
            });
        }
        return el;
    }

    /* ---- البحث الرئيسي ---- */
    form.addEventListener("submit", e => {
        e.preventDefault();

        const budget = parseInt(budgetInput.value, 10);
        if (isNaN(budget) || budget <= 0) {
            budgetField.classList.add("has-error");
            budgetInput.focus();
            showToast("الرجاء إدخال ميزانية صحيحة أولاً", "error");
            return;
        }
        budgetField.classList.remove("has-error");

        const usage = selectedUsage();
        const matches = ALL_COMPUTERS
            .filter(c => c.price <= budget && (usage === "any" || c.type === usage))
            .sort((a, b) => b.price - a.price); /* الأقوى أولاً ضمن الميزانية */

        results.innerHTML = "";

        if (!matches.length) {
            results.appendChild(emptyState(budget, usage));
            showToast("لا توجد نتائج — جرّب تعديل الميزانية", "warning");
            return;
        }

        const best = matches[0];
        const rest = matches.slice(1);
        const bestMeta = typeMeta(best.type);

        /* حالة النتائج */
        const status = document.createElement("div");
        status.className = "reco-status";
        const countLabel = matches.length === 1 ? "جهاز واحد مناسب" :
                           matches.length === 2 ? "جهازان مناسبان" :
                           matches.length <= 10 ? `${matches.length} أجهزة مناسبة` : `${matches.length} جهازاً مناسباً`;
        status.innerHTML = `
            <h2>✅ وجدنا لك ${countLabel}</h2>
            <span class="result-count">الميزانية: ${formatPrice(budget)} • ${usage === "any" ? "كل الاستخدامات" : typeMeta(usage).label}</span>`;
        results.appendChild(status);

        /* أفضل اختيار */
        const bestEl = document.createElement("div");
        bestEl.className = "best-pick";
        bestEl.innerHTML = `
            <img src="${best.image}" alt="${best.name}">
            <div class="bp-body">
                <span class="bp-tag">🏆 أفضل اختيار لك</span>
                <h3>${best.name} <span style="font-size:14px;color:#9fd7ff;">— ${bestMeta.icon} ${bestMeta.label}</span></h3>
                <p>${best.tagline} — الأنسب لاستخدامك ضمن ميزانيتك.</p>
            </div>
            <div style="text-align:center;position:relative;z-index:1;">
                <div class="bp-price">${formatPrice(best.price)}</div>
                <button class="btn btn-primary btn-sm" style="margin-top:8px;" data-best-order>اطلب الآن</button>
            </div>`;
        bestEl.querySelector("[data-best-order]").addEventListener("click", () => openOrderModal(best));
        bestEl.addEventListener("click", e => {
            if (!e.target.closest("button")) viewDetails(best.id);
        });
        bestEl.style.cursor = "pointer";
        results.appendChild(bestEl);

        /* باقي النتائج */
        if (rest.length) {
            const grid = document.createElement("div");
            grid.className = "grid grid-3";
            rest.forEach((pc, i) => grid.appendChild(card(pc, i)));
            results.appendChild(grid);
        }

        showToast(`تم العثور على ${countLabel} 👌`, "success");
        if (typeof status.scrollIntoView === "function") {
            status.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
})();
