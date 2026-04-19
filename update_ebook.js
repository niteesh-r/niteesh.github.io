const fs = require('fs');
const path = require('path');

const ebookPath = path.join(__dirname, 'ebook.html');
let content = fs.readFileSync(ebookPath, 'utf8');

// 1. Add the Preview button next to the Download PDF button
content = content.replace(
  /<div class="book-overlay"><button class="download-btn" onclick="event\.stopPropagation\(\);addToCart\('(.*?)','(.*?)',([\d\.]+),'(\d+)'\)">Download PDF<\/button><\/div>/g,
  `<div class="book-overlay" style="display:flex; flex-direction:column; gap:8px;">
            <button class="download-btn" onclick="event.stopPropagation();addToCart('$1','$2',$3,'$4')">Download PDF</button>
            <button class="download-btn" style="background:transparent; border:1px solid var(--ivory);" onclick="event.stopPropagation();showPreview('$4', '$1', '$2')">Preview</button>
          </div>`
);

// 2. Add the Modal HTML and JS function before </body>
const modalAndJS = `
  <div class="modal-overlay" id="previewModal">
    <div class="payment-modal" style="max-width: 600px; padding: 40px;">
      <button class="payment-close" onclick="closePreview()">×</button>
      <h2 style="font-family: var(--font-serif); font-size: 1.8rem; margin-bottom: 4px;" id="previewTitle">Book Title</h2>
      <p style="font-size: 0.85rem; color: var(--gold); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 24px;" id="previewAuthor">Author</p>
      <div style="font-family: var(--font-serif); font-size: 1.1rem; line-height: 1.8; color: var(--charcoal); max-height: 50vh; overflow-y: auto; padding-right: 10px;" id="previewText">
      </div>
      <button class="btn-primary" style="width:100%; margin-top:24px;" onclick="closePreview()">Close Preview</button>
    </div>
  </div>

  <style>
    body.dark #previewText { color: var(--ivory); }
  </style>

  <script>
    const PREVIEWS = {
      '9780525559474': "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?",
      '9780735211292': "A habit is a routine or behavior that is performed regularly—and, in many cases, automatically. As you repeat these behaviors, they become wired into your brain. The aggregation of marginal gains implies that if you get 1 percent better each day for one year, you'll end up thirty-seven times better by the time you're done.",
      '9780743273565': "In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since. 'Whenever you feel like criticizing any one,' he told me, 'just remember that all the people in this world haven't had the advantages that you've had.'",
      '9781250301697': "Alicia Berenson’s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house with big windows overlooking a park in one of London’s most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.",
      '9780062316097': "About 13.5 billion years ago, matter, energy, time and space came into being in what is known as the Big Bang. The story of these fundamental features of our universe is called physics... About 70,000 years ago, organisms belonging to the species Homo sapiens started to form even more elaborate structures called cultures.",
      '9780553380163': "A well-known scientist (some say it was Bertrand Russell) once gave a public lecture on astronomy. He described how the earth orbits around the sun and how the sun, in turn, orbits around the center of a vast collection of stars called our galaxy. At the end of the lecture, a little old lady at the back of the room got up and said: 'What you have told us is rubbish. The world is really a flat plate supported on the back of a giant tortoise.'",
      '9780141439518': "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.",
      '9780062315007': "The boy's name was Santiago. Dusk was falling as the boy arrived with his herd at an abandoned church. The roof had fallen in long ago, and an enormous sycamore had grown on the spot where the sacristy had once stood. He decided to spend the night there. He saw to it that all the sheep entered through the ruined gate...",
      '9780547928227': "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell, nor yet a dry, bare, sandy hole with nothing in it to sit down on or to eat: it was a hobbit-hole, and that means comfort.",
      '9780747532743': "Mr. and Mrs. Dursley, of number four, Privet Drive, were proud to say that they were perfectly normal, thank you very much. They were the last people you'd expect to be involved in anything strange or mysterious, because they just didn't hold with such nonsense.",
      '9780307474278': "Renowned curator Jacques Saunière staggered through the vaulted archway of the museum's Grand Gallery. He lunged for the nearest painting he could see, a Caravaggio. Grabbing the gilded frame, the seventy-six-year-old man heaved his masterpiece toward himself until it tore from the wall and Saunière collapsed backward in a heap beneath the canvas.",
      '9780307588371': "When I think of my wife, I always think of her head. The shape of it, to begin with. The very first time I saw her, it was the back of the head I saw, and there was something lovely about it, the angles of it. Like a shiny, hard corn kernel, or a riverbed fossil.",
      '9780441013593': "A beginning is the time for taking the most delicate care that the balances are correct. This every sister of the Bene Gesserit knows. To begin your study of the life of Muad'Dib, then, take care that you first place him in his time: born in the 57th year of the Padishah Emperor, Shaddam IV.",
      '9780374533557': "The premise of this book is that it is easier to recognize other people's mistakes than our own. We are all prone to cognitive biases that affect our decision making. Our brain operates in two distinct systems: System 1 is fast, intuitive, and emotional; System 2 is slower, more deliberative, and more logical.",
      '9781577314806': "You are not your mind. The greatest obstacle to experiencing this reality is identification with your mind, which causes thought to become compulsive. Not to be able to stop thinking is a dreadful affliction, but we don't realize this because almost everybody is suffering from it, so it is considered normal.",
      '9780767908184': "Welcome. And congratulations. I am delighted that you could make it. Getting here wasn't easy, I know. In fact, I suspect it was a little tougher than you realize. To begin with, for you to be here now trillions of drifting atoms had somehow to assemble in an intricate and intriguingly obliging manner to create you.",
      '9780439023481': "When I wake up, the other side of the bed is cold. My fingers stretch out, seeking Prim's warmth but finding only the rough canvas cover of the mattress. She must have had bad dreams and climbed in with our mother. Of course, she did. This is the day of the reaping.",
      '9780141441146': "There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.",
      '9780307887894': "Startup success is not a consequence of good genes or being in the right place at the right time. Startup success can be engineered by following the right process, which means it can be learned, which means it can be taught. The Lean Startup approach fosters companies that are both more capital efficient and that leverage human creativity more effectively.",
      '9780345331359': "The Cosmos is all that is or ever was or ever will be. Our feeblest contemplations of the Cosmos stir us -- there is a tingling in the spine, a catch in the voice, a faint sensation, as if a distant memory, of falling from a height. We know we are approaching the greatest of mysteries."
    };

    function showPreview(isbn, title, author) {
      document.getElementById('previewTitle').textContent = title;
      document.getElementById('previewAuthor').textContent = author;
      document.getElementById('previewText').innerHTML = (PREVIEWS[isbn] || "Preview not available for this title.") + '<br><br><i>...The preview ends here. Purchase the book to read the full text.</i>';
      document.getElementById('previewModal').classList.add('show');
    }

    function closePreview() {
      document.getElementById('previewModal').classList.remove('show');
    }
  </script>
</body>`;

content = content.replace('</body>', modalAndJS);

fs.writeFileSync(ebookPath, content);
console.log('Ebook updated with preview features!');
