document.addEventListener("DOMContentLoaded", function () {
    buildCategories();
    renderMenu();
    updateCart();
    setupSendOrder();
});

// دسته‌بندی‌ها
const categories = [
    "غذای روز شنبه",
    "غذای روز یکشنبه",
    "غذای روز دوشنبه",
    "غذای روز سه‌شنبه",
    "غذای روز چهارشنبه",
    "غذای روز پنجشنبه",
    "غذای روز جمعه",
    "دسرها و نوشیدنی"
];

// غذاها
const foods = [
    // شنبه
    { id: 1, name: "چلو خورشت قیمه", category: "غذای روز شنبه", price: 120000, desc: "خورشت قیمه با برنج و گوشت" },
    { id: 2, name: "کشک بادمجان", category: "غذای روز شنبه", price: 90000, desc: "بادمجان سرخ‌کرده با کشک محلی" },

    // یکشنبه
    { id: 3, name: "چلو خورشت سبزی", category: "غذای روز یکشنبه", price: 130000, desc: "سبزی تازه با گوشت گوسفندی" },
    { id: 4, name: "سالاد الویه مرغ", category: "غذای روز یکشنبه", price: 85000, desc: "الویه خانگی با مرغ تازه" },

    // دوشنبه
    { id: 5, name: "زرشک پلو با مرغ", category: "غذای روز دوشنبه", price: 140000, desc: "مرغ زعفرانی با زرشک تازه" },
    { id: 6, name: "عدس پلو با گوشت", category: "غذای روز دوشنبه", price: 110000, desc: "عدس‌پلو مجلسی با گوشت" },

    // سه‌شنبه
    { id: 7, name: "قیمه بادمجان", category: "غذای روز سه‌شنبه", price: 135000, desc: "بادمجان سرخ‌شده با خورشت قیمه" },
    { id: 8, name: "جوجه کباب زعفرانی", category: "غذای روز سه‌شنبه", price: 150000, desc: "جوجه تازه با زعفران" },

    // چهارشنبه
    { id: 9, name: "چلو جوجه کباب", category: "غذای روز چهارشنبه", price: 150000, desc: "جوجه کباب زعفرانی با برنج" },
    { id: 10, name: "عدس پلو", category: "غذای روز چهارشنبه", price: 110000, desc: "عدس‌پلو خانگی" },

    // پنجشنبه
    { id: 11, name: "چلو خورشت قیمه", category: "غذای روز پنجشنبه", price: 120000, desc: "خورشت قیمه با گوشت تازه" },
    { id: 12, name: "زرشک پلو با مرغ", category: "غذای روز پنجشنبه", price: 140000, desc: "زرشک پلو با مرغ سرخ‌شده" },

    // جمعه
    { id: 13, name: "چلو خورشت سبزی", category: "غذای روز جمعه", price: 130000, desc: "خورشت سبزی جاافتاده" },
    { id: 14, name: "قیمه بادمجان", category: "غذای روز جمعه", price: 135000, desc: "بادمجان سرخ‌شده با خورشت قیمه" },
    { id: 15, name: "کشک بادمجان", category: "غذای روز جمعه", price: 90000, desc: "بادمجان با کشک محلی" },

    // دسر و نوشیدنی
    { id: 16, name: "نوشابه", category: "دسرها و نوشیدنی", price: 10000, desc: "نوشابه خنک" },
    { id: 17, name: "دلستر", category: "دسرها و نوشیدنی", price: 12000, desc: "دلستر گازدار" },
    { id: 18, name: "سالاد فصل", category: "دسرها و نوشیدنی", price: 35000, desc: "سالاد تازه و خوشمزه" }
];

let cart = {};

function makeId(cat) {
    return "sec-" + cat.replace(/\s+/g, "-");
}

function buildCategories() {
    const catBox = document.getElementById("categories");
    catBox.innerHTML = "";
    categories.forEach(function (cat) {
        const div = document.createElement("div");
        div.textContent = cat;
        div.dataset.target = makeId(cat);
        div.onclick = function () {
            scrollToCategory(div.dataset.target, cat);
        };
        catBox.appendChild(div);
    });
}

function renderMenu() {
    const container = document.getElementById("menu-container");
    container.innerHTML = "";

    categories.forEach(function (cat) {
        const sec = document.createElement("section");
        sec.className = "menu-section";
        sec.id = makeId(cat);

        const title = document.createElement("h2");
        title.className = "menu-section-title";
        title.textContent = cat;
        sec.appendChild(title);

        foods.filter(function (f) { return f.category === cat; }).forEach(function (food) {
            const item = document.createElement("div");
            item.className = "menu-item";
            item.dataset.id = String(food.id);

            if (cart[food.id]) {
                item.classList.add("selected");
            }

            const img = document.createElement("img");
            img.src = "images/placeholder.jpg";
            img.alt = food.name;

            const info = document.createElement("div");
            info.className = "info";

            const h2 = document.createElement("h2");
            h2.textContent = food.name;

            const p = document.createElement("p");
            p.textContent = food.desc;

            const price = document.createElement("div");
            price.className = "price";
            price.textContent = food.price.toLocaleString() + " تومان";

            const actions = document.createElement("div");
            actions.className = "actions";

            const qty = cart[food.id] ? cart[food.id].qty : 0;

            if (qty === 0) {
                const btn = document.createElement("button");
                btn.className = "add-btn";
                btn.textContent = "افزودن";
                btn.onclick = function () {
                    changeQty(food.id, 1);
                };
                actions.appendChild(btn);
            } else {
                const box = document.createElement("div");
                box.className = "qty-controls";

                const minus = document.createElement("button");
                minus.className = "qty-btn";
                minus.textContent = "−";
                minus.onclick = function () {
                    changeQty(food.id, -1);
                };

                const val = document.createElement("span");
                val.className = "qty-value";
                val.textContent = String(qty);

                const plus = document.createElement("button");
                plus.className = "qty-btn";
                plus.textContent = "+";
                plus.onclick = function () {
                    changeQty(food.id, 1);
                };

                box.appendChild(minus);
                box.appendChild(val);
                box.appendChild(plus);
                actions.appendChild(box);
            }

            info.appendChild(h2);
            info.appendChild(p);
            info.appendChild(price);
            info.appendChild(actions);

            item.appendChild(img);
            item.appendChild(info);
            sec.appendChild(item);
        });

        container.appendChild(sec);
    });
}

function changeQty(id, delta) {
    const food = foods.find(function (f) { return f.id === id; });
    if (!food) return;

    if (!cart[id]) {
        if (delta > 0) {
            cart[id] = { food: food, qty: 1 };
        }
    } else {
        cart[id].qty += delta;
        if (cart[id].qty <= 0) {
            delete cart[id];
        }
    }

    renderMenu();
    updateCart();
}

function updateCart() {
    const box = document.getElementById("cartItems");
    const totalBox = document.getElementById("totalPrice");

    box.innerHTML = "";
    let total = 0;

    Object.values(cart).forEach(function (entry) {
        const row = document.createElement("div");
        row.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = entry.food.name + " × " + entry.qty;

        const price = document.createElement("span");
        const line = entry.food.price * entry.qty;
        total += line;
        price.textContent = line.toLocaleString() + " تومان";

        row.appendChild(name);
        row.appendChild(price);
        box.appendChild(row);
    });

    totalBox.textContent = total.toLocaleString();
}

function scrollToCategory(id, cat) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
    }

    const cats = document.querySelectorAll("#categories div");
    cats.forEach(function (d) {
        d.classList.toggle("active", d.textContent === cat);
    });
}

function setupSendOrder() {
    const btn = document.getElementById("sendOrder");
    btn.onclick = function () {
        if (Object.keys(cart).length === 0) return;

        let msg = "سفارش جدید:%0A";
        Object.values(cart).forEach(function (e) {
            msg += "- " + e.food.name + " × " + e.qty + "%0A";
        });

        window.open("https://wa.me/989120000000?text=" + msg);
    };
}