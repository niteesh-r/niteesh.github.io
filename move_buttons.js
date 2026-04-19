const fs = require('fs');
const path = require('path');

function moveOverlay(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // We want to find:
    // <div class="book-cover loading" ...>
    //   <img .../>
    //   <div class="book-overlay"...>...</div>
    // </div>
    // And move the <div class="book-overlay"> out to immediately before the end of the <div class="book-card">
    
    // Actually, instead of complex DOM parsing, let's just use regex to yank the entire overlay block and place it at the end of the book-card.
    // However, a book-card looks like:
    // <div class="book-card"...>
    //   <div class="book-cover"...>
    //     ...
    //     <div class="book-overlay"...>...</div>
    //   </div>
    //   ... (other stuff like title, author, price)
    //   <button class="wish-btn"...>...</button>
    // </div>

    // Since regex might fail across multiple lines, let's split by <div class="book-card"
    
    let parts = content.split('<div class="book-card"');
    for (let i = 1; i < parts.length; i++) {
        let chunk = parts[i];
        
        // Find the overlay
        let overlayStart = chunk.indexOf('<div class="book-overlay"');
        if (overlayStart === -1) {
            overlayStart = chunk.indexOf('<div class="book-overlay">');
        }
        
        if (overlayStart !== -1) {
            // Find the end of this div. It's safe to assume it ends at </div>\n        </div> (which is the end of book-cover)
            // Or we can just trace the closing tag.
            // Since the overlay content is relatively flat:
            // <div class="book-overlay"><button ...>...</button></div>
            // OR <div class="book-overlay" style="..."><button ...>...</button><button ...>...</button></div>
            let overlayEnd = chunk.indexOf('</div>', overlayStart) + 6;
            
            // wait, if there are multiple buttons, they don't have divs, just buttons.
            // But let's check if there are nested divs. No, buttons only.
            // So overlayEnd is simply the first </div> after overlayStart.
            
            let overlayContent = chunk.substring(overlayStart, overlayEnd);
            
            // Remove it from the current position
            chunk = chunk.substring(0, overlayStart) + chunk.substring(overlayEnd);
            
            // Now append it to the end of the book-card chunk.
            // The chunk ends with </div> just before the next split or end.
            // Wait, parts[i] ends with </div> which closes the book-card.
            // Let's find the last </div>
            let lastDivIndex = chunk.lastIndexOf('</div>');
            if (lastDivIndex !== -1) {
                chunk = chunk.substring(0, lastDivIndex) + '\n        ' + overlayContent + '\n      ' + chunk.substring(lastDivIndex);
            }
            
            parts[i] = chunk;
        }
    }
    
    fs.writeFileSync(filePath, parts.join('<div class="book-card"'));
    console.log('Processed', filePath);
}

moveOverlay(path.join(__dirname, 'shop.html'));
moveOverlay(path.join(__dirname, 'ebook.html'));
