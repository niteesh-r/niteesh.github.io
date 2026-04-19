
// Nav Dropdown functionality
window.toggleMobileNav = function () {
    const nav = document.querySelector('.nav-links');
    if (nav) nav.classList.toggle('show');
};

// Live Search Mock DB
const BOOK_DB = [
    { title: "The Midnight Library", author: "Matt Haig", url: "book.html?isbn=9780525559474" },
    { title: "Atomic Habits", author: "James Clear", url: "book.html?isbn=9780735211292" },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", url: "book.html?isbn=9780743273565" },
    { title: "The Silent Patient", author: "Alex Michaelides", url: "book.html?isbn=9781250301697" },
    { title: "Sapiens", author: "Yuval Noah Harari", url: "book.html?isbn=9780062316097" },
    { title: "A Brief History of Time", author: "Stephen Hawking", url: "book.html?isbn=9780553380163" },
    { title: "Pride and Prejudice", author: "Jane Austen", url: "book.html?isbn=9780141439518" },
    { title: "The Alchemist", author: "Paulo Coelho", url: "book.html?isbn=9780062315007" },
    { title: "The Hobbit", author: "J.R.R. Tolkien", url: "book.html?isbn=9780547928227" },
    { title: "Harry Potter", author: "J.K. Rowling", url: "book.html?isbn=9780747532743" },
    { title: "The Da Vinci Code", author: "Dan Brown", url: "book.html?isbn=9780307474278" },
    { title: "Gone Girl", author: "Gillian Flynn", url: "book.html?isbn=9780307588371" },
    { title: "1984", author: "George Orwell", url: "book.html?isbn=9780451524935" },
    { title: "To Kill a Mockingbird", author: "Harper Lee", url: "book.html?isbn=9780061935466" },
    { title: "Brave New World", author: "Aldous Huxley", url: "book.html?isbn=9780060850524" },
    { title: "The Catcher in the Rye", author: "J.D. Salinger", url: "book.html?isbn=9780316769174" },
    { title: "Of Mice and Men", author: "John Steinbeck", url: "book.html?isbn=9780140177398" },
    { title: "Lord of the Flies", author: "William Golding", url: "book.html?isbn=9780571191475" },
    { title: "The Road", author: "Cormac McCarthy", url: "book.html?isbn=9780307387899" },
    { title: "Animal Farm", author: "George Orwell", url: "book.html?isbn=9780451526342" },
    { title: "Beloved", author: "Toni Morrison", url: "book.html?isbn=9781400033416" },
    { title: "The Kite Runner", author: "Khaled Hosseini", url: "book.html?isbn=9781594631931" },
    { title: "The Handmaid's Tale", author: "Margaret Atwood", url: "book.html?isbn=9780385490818" },
    { title: "Life of Pi", author: "Yann Martel", url: "book.html?isbn=9780156027328" },
    { title: "The Book Thief", author: "Markus Zusak", url: "book.html?isbn=9780375842207" },
    { title: "A Thousand Splendid Suns", author: "Khaled Hosseini", url: "book.html?isbn=9781594489501" },
    { title: "The Color Purple", author: "Alice Walker", url: "book.html?isbn=9780156028356" },
    { title: "Normal People", author: "Sally Rooney", url: "book.html?isbn=9780571334650" },
    { title: "Where the Crawdads Sing", author: "Delia Owens", url: "book.html?isbn=9780735224292" },
    { title: "The Fault in Our Stars", author: "John Green", url: "book.html?isbn=9780525478812" },
    { title: "Cloud Atlas", author: "David Mitchell", url: "book.html?isbn=9780375507250" },
    { title: "Never Let Me Go", author: "Kazuo Ishiguro", url: "book.html?isbn=9781400078776" },
    { title: "And Then There Were None", author: "Agatha Christie", url: "book.html?isbn=9780062073488" },
    { title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", url: "book.html?isbn=9780307454546" },
    { title: "Big Little Lies", author: "Liane Moriarty", url: "book.html?isbn=9780399167065" },
    { title: "In the Woods", author: "Tana French", url: "book.html?isbn=9780143113492" },
    { title: "The Woman in the Window", author: "A.J. Finn", url: "book.html?isbn=9780062678416" },
    { title: "Rebecca", author: "Daphne du Maurier", url: "book.html?isbn=9780380730407" },
    { title: "The No. 1 Ladies Detective Agency", author: "Alexander McCall Smith", url: "book.html?isbn=9781400034772" },
    { title: "Sharp Objects", author: "Gillian Flynn", url: "book.html?isbn=9780307341556" },
    { title: "The Thursday Murder Club", author: "Richard Osman", url: "book.html?isbn=9781984880963" },
    { title: "Verity", author: "Colleen Hoover", url: "book.html?isbn=9781538724736" },
    { title: "Educated", author: "Tara Westover", url: "book.html?isbn=9780399590504" },
    { title: "Becoming", author: "Michelle Obama", url: "book.html?isbn=9781524763138" },
    { title: "The Body", author: "Bill Bryson", url: "book.html?isbn=9780385539302" },
    { title: "Outliers", author: "Malcolm Gladwell", url: "book.html?isbn=9780316017923" },
    { title: "The Tipping Point", author: "Malcolm Gladwell", url: "book.html?isbn=9780316346627" },
    { title: "When Breath Becomes Air", author: "Paul Kalanithi", url: "book.html?isbn=9780812988406" },
    { title: "The Immortal Life of Henrietta Lacks", author: "Rebecca Skloot", url: "book.html?isbn=9781400052189" },
    { title: "Freakonomics", author: "Steven D. Levitt", url: "book.html?isbn=9780060731335" },
    { title: "Born a Crime", author: "Trevor Noah", url: "book.html?isbn=9780399588174" },
    { title: "Shoe Dog", author: "Phil Knight", url: "book.html?isbn=9781501135927" },
    { title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey", url: "book.html?isbn=9780743269513" },
    { title: "Man's Search for Meaning", author: "Viktor E. Frankl", url: "book.html?isbn=9780807014271" },
    { title: "Daring Greatly", author: "Brene Brown", url: "book.html?isbn=9781592408412" },
    { title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", url: "book.html?isbn=9780062457714" },
    { title: "You Are a Badass", author: "Jen Sincero", url: "book.html?isbn=9780762447695" },
    { title: "Think and Grow Rich", author: "Napoleon Hill", url: "book.html?isbn=9781585424337" },
    { title: "Mindset", author: "Carol S. Dweck", url: "book.html?isbn=9780345472328" },
    { title: "The Four Agreements", author: "Don Miguel Ruiz", url: "book.html?isbn=9781878424501" },
    { title: "Essentialism", author: "Greg McKeown", url: "book.html?isbn=9780804137386" },
    { title: "Deep Work", author: "Cal Newport", url: "book.html?isbn=9781455586691" },
    { title: "The Origin of Species", author: "Charles Darwin", url: "book.html?isbn=9780140432053" },
    { title: "A Short History of Nearly Everything", author: "Bill Bryson", url: "book.html?isbn=9780767908184" },
    { title: "The Gene", author: "Siddhartha Mukherjee", url: "book.html?isbn=9781476733500" },
    { title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson", url: "book.html?isbn=9780393609394" },
    { title: "The Selfish Gene", author: "Richard Dawkins", url: "book.html?isbn=9780199291151" },
    { title: "The Elegant Universe", author: "Brian Greene", url: "book.html?isbn=9780393338102" },
    { title: "Silent Spring", author: "Rachel Carson", url: "book.html?isbn=9780618249060" },
    { title: "The Emperor of All Maladies", author: "Siddhartha Mukherjee", url: "book.html?isbn=9781439170915" },
    { title: "Seven Brief Lessons on Physics", author: "Carlo Rovelli", url: "book.html?isbn=9780399184413" },
    { title: "The Double Helix", author: "James D. Watson", url: "book.html?isbn=9780743216302" },
    { title: "Crime and Punishment", author: "Fyodor Dostoevsky", url: "book.html?isbn=9780140449136" },
    { title: "Moby Dick", author: "Herman Melville", url: "book.html?isbn=9780142437247" },
    { title: "Anna Karenina", author: "Leo Tolstoy", url: "book.html?isbn=9780143035008" },
    { title: "Wuthering Heights", author: "Emily Bronte", url: "book.html?isbn=9780141439556" },
    { title: "Don Quixote", author: "Miguel de Cervantes", url: "book.html?isbn=9780060934347" },
    { title: "The Brothers Karamazov", author: "Fyodor Dostoevsky", url: "book.html?isbn=9780374528379" },
    { title: "Middlemarch", author: "George Eliot", url: "book.html?isbn=9780141439549" },
    { title: "One Hundred Years of Solitude", author: "Gabriel Garcia Marquez", url: "book.html?isbn=9780060883287" },
    { title: "Ulysses", author: "James Joyce", url: "book.html?isbn=9780199535675" },
    { title: "War and Peace", author: "Leo Tolstoy", url: "book.html?isbn=9780140447934" },
    { title: "Outlander", author: "Diana Gabaldon", url: "book.html?isbn=9780440212560" },
    { title: "The Notebook", author: "Nicholas Sparks", url: "book.html?isbn=9780446605236" },
    { title: "Me Before You", author: "Jojo Moyes", url: "book.html?isbn=9780143124542" },
    { title: "It Ends with Us", author: "Colleen Hoover", url: "book.html?isbn=9781501110368" },
    { title: "The Kiss Quotient", author: "Helen Hoang", url: "book.html?isbn=9780451490803" },
];

const setupLiveSearch = () => {
    const searchInput = document.getElementById('globalSearch');
    if (!searchInput) return;

    // Create results container
    const resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    searchInput.parentNode.appendChild(resultsContainer);

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            resultsContainer.classList.remove('show');
            return;
        }

        const hits = BOOK_DB.filter(b => b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)).slice(0, 5);

        if (hits.length > 0) {
            resultsContainer.innerHTML = hits.map(h =>
                '<a href="' + h.url + '" class="search-result-item">' +
                '<span class="search-result-title">' + h.title + '</span>' +
                '<span class="search-result-author">' + h.author + '</span>' +
                '</a>'
            ).join('');
            resultsContainer.classList.add('show');
        } else {
            resultsContainer.innerHTML = '<div class="search-result-item"><span class="search-result-author">No matches found.</span></div>';
            resultsContainer.classList.add('show');
        }
    });

    // Hide on click outside
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !resultsContainer.contains(e.target)) {
            resultsContainer.classList.remove('show');
        }
    });
};

document.addEventListener('DOMContentLoaded', setupLiveSearch);
// Keys
const KEYS = {
    DARK_MODE: 'trv_dark',
    LOGGED_IN: 'trv_logged_in',
    CART: 'trv_cart',
    WISHLIST: 'trv_wishlist',
    ORDERS: 'trv_orders'
};

// Dark Mode Initialization
window.initDarkMode = function () {
    if (localStorage.getItem(KEYS.DARK_MODE) === "true") {
        document.body.classList.add("dark");
        const b = document.getElementById("darkToggle");
        if (b) b.textContent = "☀";
    }
};

// Expose globals for specific pages to use (like cart.html)
window.toggleDark = function () {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem(KEYS.DARK_MODE, isDark);
    const b = document.getElementById("darkToggle");
    if (b) b.textContent = isDark ? "☀" : "☾";
};

window.updateNav = function () {
    const li = localStorage.getItem(KEYS.LOGGED_IN) === "true";
    const profileLink = document.querySelector(".nav-profile-link");
    if (!profileLink) return;

    // Create auth link if doesn't exist
    let authLink = document.querySelector(".nav-auth-link");
    if (!authLink) {
        authLink = document.createElement("a");
        authLink.className = "nav-auth-link";
        authLink.style.fontSize = "0.78rem";
        authLink.style.fontWeight = "400";
        authLink.style.letterSpacing = "0.1em";
        authLink.style.textTransform = "uppercase";
        authLink.style.textDecoration = "none";
        authLink.style.color = "var(--ivory)";
        authLink.style.backgroundColor = "var(--charcoal)";
        authLink.style.padding = "8px 14px";
        authLink.style.transition = "background-color 0.2s";
        authLink.style.marginLeft = "6px";
        authLink.onmouseover = () => authLink.style.backgroundColor = "var(--gold)";
        authLink.onmouseout = () => authLink.style.backgroundColor = "var(--charcoal)";

        profileLink.parentNode.insertBefore(authLink, profileLink.nextSibling);
    }

    if (li) {
        const username = localStorage.getItem('trv_logged_in_user') || 'User';

        // Profile link becomes Avatar
        profileLink.style.display = "inline-flex";
        profileLink.style.alignItems = "center";
        profileLink.style.justifyContent = "center";
        profileLink.style.width = "32px";
        profileLink.style.height = "32px";
        profileLink.style.borderRadius = "50%";
        profileLink.style.padding = "0";
        profileLink.textContent = username.charAt(0).toUpperCase();
        profileLink.href = "profile.html";
        profileLink.title = username;

        // Auth link becomes Logout
        authLink.textContent = "Logout";
        authLink.href = "#";
        authLink.onclick = function (e) {
            e.preventDefault();
            localStorage.removeItem(KEYS.LOGGED_IN);
            localStorage.removeItem('trv_logged_in_user');
            window.location.href = "login.html";
        };
    } else {
        // Not logged in: hide profile avatar
        profileLink.style.display = "none";

        // Auth link becomes Login
        authLink.textContent = "Login";
        authLink.href = "login.html";
        authLink.onclick = null;
    }
};

window.getCart = function () { return JSON.parse(localStorage.getItem(KEYS.CART) || "[]"); };
window.saveCart = function (c) { localStorage.setItem(KEYS.CART, JSON.stringify(c)); };

window.addToCart = function (title, author, price, isbn) {
    const cart = window.getCart();
    const ex = cart.find(i => i.isbn === isbn);
    if (ex) {
        ex.qty++;
    } else {
        cart.push({ title, author, price, isbn, qty: 1 });
    }
    window.saveCart(cart);
    window.updateCartCount();
    window.showToast(title + " added to cart!");
};

window.removeFromCart = function (isbn) {
    let c = window.getCart();
    c = c.filter(i => i.isbn !== isbn);
    window.saveCart(c);
    window.updateCartCount();
};

window.updateCartCount = function () {
    const c = window.getCart();
    const t = c.reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll(".cart-count").forEach(el => {
        el.textContent = t > 0 ? "(" + t + ")" : "";
    });
};

window.getWishlist = function () { return JSON.parse(localStorage.getItem(KEYS.WISHLIST) || "[]"); };
window.saveWishlist = function (w) { localStorage.setItem(KEYS.WISHLIST, JSON.stringify(w)); };

window.toggleWishlist = function (isbn, title, author, price) {
    let wl = window.getWishlist();
    const idx = wl.findIndex(i => i.isbn === isbn);
    if (idx > -1) {
        wl.splice(idx, 1);
        window.showToast("Removed from wishlist");
    } else {
        wl.push({ isbn, title, author, price });
        window.showToast(title + " added to wishlist!");
    }
    window.saveWishlist(wl);
    document.querySelectorAll(`.wish-btn[data-isbn='${isbn}']`).forEach(btn => {
        btn.classList.toggle("wished", idx === -1);
    });
};

window.isWished = function (isbn) { return window.getWishlist().some(i => i.isbn === isbn); };

window.showToast = function (msg) {
    let t = document.getElementById("toast");
    if (!t) {
        t = document.createElement("div");
        t.id = "toast";
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2500);
};

window.updateCartCount();

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    window.initDarkMode();
    window.updateNav();
    window.updateCartCount();

    // Event Listeners (Unobtrusive)
    const globalSearchInput = document.getElementById('globalSearch');
    if (globalSearchInput) {
        globalSearchInput.addEventListener('keydown', (e) => {
            if (e.key === "Enter") {
                const q = e.target.value.trim();
                if (q) window.location.href = "shop.html?search=" + encodeURIComponent(q);
            }
        });
    }

    const darkToggleBtn = document.getElementById("darkToggle");
    if (darkToggleBtn) {
        darkToggleBtn.addEventListener('click', window.toggleDark);
    }
});
