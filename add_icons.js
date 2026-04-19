const fs = require('fs');

const SEARCH_REPLACE = `    <div class="nav-search-wrap" style="position:relative; display:flex; align-items:center;">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="position:absolute; left:12px; color:var(--muted); pointer-events:none;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      <input type="text" id="globalSearch" class="nav-search-input" placeholder="Search books..." aria-label="Search books" style="padding-left:34px;" />
    </div>`;

const CART_TARGET = `<a href="cart.html" class="nav-cart-link">Cart <span class="cart-count"></span></a>`;
const CART_REPLACE = `<a href="cart.html" class="nav-cart-link" style="display:flex; align-items:center; gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg> Cart <span class="cart-count"></span></a>`;

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
    
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace Search
    content = content.replace(
        /<div class="nav-search-wrap">\s*<input type="text" id="globalSearch" class="nav-search-input" placeholder="Search books..." aria-label="Search books" \/>\s*<\/div>/g, 
        SEARCH_REPLACE
    );
    
    // Replace Cart
    content = content.replace(CART_TARGET, CART_REPLACE);
    
    fs.writeFileSync(file, content);
    console.log('Injected icons to ' + file);
});
