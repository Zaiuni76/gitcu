/* =========================================================
   صفحة تفاصيل الجهاز — عرض البيانات • جدول المواصفات
   المنتجات المشابهة • نافذة الطلب • حالة عدم وجود المنتج
   ========================================================= */

(function () {
    const params = new URLSearchParams(window.location.search);
    const computer = getComputerById(params.get("id"));

    /* ---- حالة: الجهاز غير موجود ---- */
    if (!computer) {
        const root = document.getElementById("detailsRoot");
        root.innerHTML = `
            <div class="empty-state">
                <span class="emoji">🙀</span>
                <h3>عذراً، لم يتم العثور على الجهاز المطلوب</h3>
                <p>ربما تمت إزالة هذا المنتج، أو أن الرابط غير صحيح.</p>
                <a href="shop.html" class="btn btn-primary">العودة إلى المتجر</a>
            </div>`;
        document.title = "الجهاز غير موجود | ال فليح";
        return;
    }

    const meta = typeMeta(computer.type);

    /* ---- تعبئة البيانات الأساسية ---- */
    document.title = `${computer.name} | ال فليح للحاسوب والبرمجة`;
    document.getElementById("crumbName").textContent = computer.name;
    document.getElementById("compName").textContent = computer.name;
    document.getElementById("compTagline").textContent = computer.tagline;
    document.getElementById("compBrand").textContent = computer.brand;
    document.getElementById("compPrice").textContent = formatPrice(computer.price);
    document.getElementById("compType").textContent = `${meta.icon} ${meta.label} — ${meta.hint}`;

    const img = document.getElementById("compImage");
    img.src = computer.image;
    img.alt = computer.name;

    /* ---- جدول المواصفات ---- */
    const tbody = document.getElementById("specsBody");
    computer.specs.forEach(spec => {
        const tr = document.createElement("tr");
        const th = document.createElement("th");
        th.textContent = spec.label;
        const td = document.createElement("td");
        td.textContent = spec.value;
        tr.append(th, td);
        tbody.appendChild(tr);
    });

    /* ---- زر الطلب ---- */
    document.getElementById("buyBtn").addEventListener("click", () => {
        openOrderModal(computer);
    });

    /* ---- المنتجات المشابهة (نفس الصنف) ---- */
    const related = ALL_COMPUTERS.filter(c => c.type === computer.type && c.id !== computer.id).slice(0, 3);
    if (related.length) {
        const section = document.getElementById("relatedSection");
        const grid = document.getElementById("relatedGrid");
        section.hidden = false;

        related.forEach((pc, i) => {
            const pcMeta = typeMeta(pc.type);
            const el = document.createElement("article");
            el.className = "card product-card";
            el.setAttribute("data-reveal", "");
            el.style.transitionDelay = (i * 90) + "ms";
            el.innerHTML = `
                <span class="badge-type">${pcMeta.icon} ${pcMeta.label}</span>
                <div class="card__media">
                    <img src="${pc.image}" alt="${pc.name}" loading="lazy">
                </div>
                <div class="card__content">
                    <h3>${pc.name}</h3>
                    <p class="tagline">${pc.tagline}</p>
                    <div class="price-row">
                        <span class="price">${formatPrice(pc.price)}</span>
                    </div>
                    <div class="card__actions">
                        <button class="btn btn-primary" data-act="details">التفاصيل</button>
                    </div>
                </div>`;
            el.addEventListener("click", e => {
                if (e.target.closest("[data-act]")) viewDetails(pc.id);
            });
            grid.appendChild(el);
        });
    }

    /* ---- ظهور تدريجي للعنصر الجديد ---- */
    requestAnimationFrame(() => {
        document.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-revealed"));
    });
})();
