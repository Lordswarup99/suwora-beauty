SUWORA BEAUTY - Demo Storefront
================================
This is a DEMO. There is no payment, checkout or real stock. Cart and
wishlist are saved only in your own browser (localStorage). The newsletter
form does not store or send emails. Testimonials, contact details and
gallery are samples.

FOLDER
  suwora-beauty/
    index.html   (page structure)
    style.css    (design and colours)
    script.js    (products, cart, search, wishlist)
    README.txt   (this file)

HOW TO RUN (Windows)
1. Keep all four files together in one folder.
2. Double-click index.html. It opens in Chrome (or right-click >
   Open with > Google Chrome).
3. Test: search, filters, Add to Cart, quantity +/-, Remove, hearts,
   and resize the window to see mobile layout.
4. After editing a file, save it (Ctrl+S) and press F5 in Chrome.
   Needs internet for the Google Fonts.

CREATING FILES MANUALLY
VS Code (recommended): File > Open Folder > pick suwora-beauty, click the
New File icon, type the file name, paste the code, Ctrl+S.
Notepad: paste code, File > Save As, set "Save as type" to All Files,
type the exact name (e.g. style.css), Encoding UTF-8.

CHANGE PRODUCTS (script.js, top of file, PRODUCTS list)
  name, price (numbers only, no ₹), category, desc, image.
  Copy a line to add a product; use a new unique id.
  Images: put photos in the same folder, then write image: "brush-set.jpg".
  Leave image: "" to show the placeholder.
  Categories you type automatically become filter buttons.

CHANGE COLOURS: style.css, the :root block at the top.
CHANGE HERO PHOTO: index.html, the "hero-visual" div (see comment there).
