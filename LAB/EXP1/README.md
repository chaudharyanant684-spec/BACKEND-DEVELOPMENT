# Experiment 01: HTML5 Semantic Elements, Forms, Multimedia, and Interactive Components

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Experiment 01:** Design and Implementation of a Responsive Web Page Using HTML5 Semantic Elements, Forms, Tables, Multimedia, and Interactive Tags

---

## 2. Objective

To learn and implement core HTML5 elements, semantic page layout, structured lists and tables, HTML5 input types and validation attributes, multimedia tags, responsive CSS styling, and basic DOM event handling using JavaScript.

---

## 3. Aim of the Experiment

To build a single-page HTML5 web application (`index.html`) for a Backend Development Lab portal that demonstrates all major HTML5 structural, form, multimedia, and interactive elements in a clean and responsive layout.

---

## 4. Software and Technologies Required

- **HTML5** – Page structure, semantic tags, forms, multimedia, and interactive elements
- **CSS3** – Embedded styling (`<style>`), Flexbox, responsive media queries (`@media`)
- **JavaScript (ES6)** – Embedded `<script>` for range slider output, form submit handling, and `<dialog>` modal control
- **Visual Studio Code** (or any text/code editor)
- **Web Browser** (Google Chrome, Microsoft Edge, or Firefox)
- **VS Code Live Server Extension** (optional, for serving locally)

---

## 5. Concepts Covered

- **HTML5 Semantic Layout:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **Text Formatting Tags:** `<strong>`, `<em>`, `<mark>`, `<del>`, `<ins>`, `<code>`, `<kbd>`, `<abbr>`, `<address>`
- **Lists:** Nested unordered lists (`<ul>`), ordered lists (`<ol>`), and description lists (`<dl>`, `<dt>`, `<dd>`)
- **Tables:** `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>` with responsive mobile card layout using `data-label`
- **HTML5 Forms & Inputs:** `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<select>`, `<optgroup>`, `<textarea>`, `<output>`, and input types (`text`, `email`, `tel`, `number`, `date`, `radio`, `checkbox`, `range`, `color`, `file`, `url`)
- **Multimedia & Indicators:** `<picture>`, `<source>`, `<figure>`, `<figcaption>`, `<audio>`, `<video>`, `<progress>`, `<meter>`
- **Interactive HTML5 Elements:** `<details>`, `<summary>`, `<datalist>`, `<dialog>` (`showModal()` and `close()`)
- **Responsive Web Design:** CSS `@media (max-width: 768px)` and `@media (max-width: 480px)`

---

## 6. Complete Folder Structure

```text
EXP1/
├── Exp12A/          # Empty directory
├── index.html       # Complete HTML5 + CSS3 + JavaScript lab webpage
└── README.md        # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`index.html`**: A self-contained HTML5 document (767 lines) containing:
  - **Embedded CSS (`<style>`)**: Defines layout styles for the header, navigation bar, white card sections, form controls, tables, interactive `<details>` and `<dialog>` elements, and responsive breakpoints for tablet (`768px`) and mobile (`480px`).
  - **HTML5 Body Sections**: Seven navigation-linked sections (`#home`, `#about`, `#courses`, `#comparison`, `#contact`, `#multimedia`, `#interactive`) plus a `<footer>` (`Backend Development Course - CSFS3008P`).
  - **Embedded JavaScript (`<script>`)**: Updates the `<output>` element when the experience range slider moves, intercepts `#contactForm` submission to display a demo alert, manages opening/closing `#myDialog` (including backdrop clicks), and logs startup messages to the browser console.

---

## 8. Step-by-Step Implementation

1. **Create the HTML5 Boilerplate**: Start with `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8">`, and `<meta name="viewport" content="width=device-width, initial-scale=1.0">` for responsive rendering.
2. **Add Embedded CSS**: Style the header gradient, flex navigation menu, card-based sections, form fieldsets, table stripes, and mobile media queries.
3. **Build Semantic Page Structure**: Add `<header>` with `<nav>`, `<main>` with seven `<section>` blocks, and `<footer>`.
4. **Implement Lists and Comparison Table**: Create nested lists for languages, frameworks, and databases, an ordered learning path, a description list, and a backend comparison table with `data-label` attributes for small screens.
5. **Create the Contact Form (`#contactForm`)**: Group inputs into three `<fieldset>` blocks (*Personal Information*, *Course Interest*, and *Additional Information*) using HTML5 validation attributes (`required`, `min`, `max`, `type="email"`, `type="url"`, `accept=".pdf,.doc,.docx"`).
6. **Add Multimedia & Interactive Sections**: Include `<picture>`, `<figure>`, `<audio>`, `<video>`, `<progress>`, `<meter>`, `<details>`, `<datalist>`, and `<dialog>`.
7. **Add JavaScript Interactivity**: Bind `input` event on `#experience`, `submit` event on `#contactForm`, and `click` events on `#openDialog`, `#closeDialog`, and `#myDialog` backdrop.

---

## 9. Complete Commands to Run the Experiment

This experiment uses pure client-side HTML, CSS, and JavaScript, so no server or package installation is required.

### Option 1: Open directly in a browser (PowerShell)

```powershell
cd "LAB\EXP1"
Start-Process "index.html"
```

### Option 2: Serve via VS Code Live Server or Python HTTP Server

```powershell
cd "LAB\EXP1"
python -m http.server 5500
```

Then open your browser and visit:

```text
http://localhost:5500/index.html
```

---

## 10. Expected Output (with examples)

1. **Web Page View**:
   - A blue gradient header displaying **"Backend Development"** (`HTML5 Lab - Semester 5 | B.Tech Full Stack`) and navigation links (`Home`, `About`, `Courses`, `Comparison`, `Contact`, `Media`, `Interactive`).
   - Seven white card sections covering text formatting, nested/ordered/description lists, the backend technology comparison table, the multi-fieldset application form, multimedia players, and interactive widgets.
2. **Interactive Behavior**:
   - Dragging the **Experience (years)** slider updates the numeric `<output>` next to it from `0` to `10`.
   - Submitting **Contact Us** with required fields filled triggers a browser alert:
     `✅ Form submitted successfully! (Note: This is a demo. No data was actually sent.)`
   - Clicking **Open Dialog** opens the `<dialog>` modal; clicking **Close** or outside the modal box closes it.
3. **Browser Console Output (`F12` -> Console)**:
   ```text
   🚀 Backend Development Lab - HTML5 Complete
   📚 Experiment 1: All HTML5 Elements Demonstrated
   ```

---

## 11. Practical Features and Functionality

- Semantic navigation with smooth anchor links (`#home` to `#interactive`).
- Client-side form validation (`required`, `email`, `number` range 18–100, `url`, file type filter).
- Live range-slider value preview using `<output>`.
- Responsive table transformation: converts rows into stacked label-value cards on screens `<= 480px`.
- Native modal popup via `<dialog>.showModal()` with backdrop-click dismissal.
- Autocomplete search input using `<datalist>`.

---

## 12. Important Code Explanations

- **Live Range Slider Update**:
  ```javascript
  experience.addEventListener('input', function() {
      output.textContent = this.value;
  });
  ```
  Listens to the `input` event so `#experienceOutput` updates immediately as the user drags the slider.
- **Preventing Page Reload on Demo Form Submit**:
  ```javascript
  form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('✅ Form submitted successfully!\n(Note: This is a demo. No data was actually sent.)');
      return false;
  });
  ```
  `e.preventDefault()` stops the browser's default form submission reload so the demo message can be shown.
- **Modal Dialog Backdrop Click Detection**:
  ```javascript
  const rect = dialog.getBoundingClientRect();
  const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
                    rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
  if (!isInDialog) {
      dialog.close();
  }
  ```
  Checks whether the click coordinates fall outside the dialog bounding box and closes the modal if clicked on the backdrop.

---

## 13. Common Errors and Troubleshooting

| Issue | Possible Cause | Solution |
|---|---|---|
| Placeholder images, audio, or video fail to load | No active internet connection or external host blocked (`via.placeholder.com`, `soundhelix.com`, `w3schools.com`) | Connect to the internet or replace external `src` URLs with local media files |
| Form does not show alert on clicking **Submit Application** | Required fields (`Full Name`, `Email`) are empty or email format is invalid | Fill in valid values in all `required` fields |
| `<dialog>` does not appear on older browsers | Very old browser version without `<dialog>` support | Use a modern version of Chrome, Edge, or Firefox |
| Console messages not visible | Browser Developer Tools are closed | Press `F12` (or `Ctrl + Shift + I`) and open the **Console** tab |

---

## 14. Result / Conclusion

A responsive, semantic HTML5 web page (`index.html`) was successfully designed and implemented. All core HTML5 features—including semantic tags, lists, responsive tables, diverse form inputs, multimedia elements, `<details>`, `<datalist>`, `<dialog>`, and JavaScript event handlers—were demonstrated in one structured application.

---

## 15. Viva Questions with Answers

1. **Q: Why should we use HTML5 semantic tags like `<header>`, `<main>`, `<section>`, and `<footer>` instead of only `<div>`?**  
   **A:** Semantic tags clearly describe the meaning and role of content to both browsers and developers. This improves accessibility for screen readers, helps search engines (SEO), and makes the HTML code easier to maintain.

2. **Q: What is the difference between `<progress>` and `<meter>` in HTML5?**  
   **A:** `<progress>` represents the completion progress of an ongoing task (such as course completion or a file upload), whereas `<meter>` represents a scalar measurement within a known range (such as disk storage used or battery level).

3. **Q: What is the purpose of `e.preventDefault()` in the `#contactForm` submit listener?**  
   **A:** By default, submitting an HTML form reloads the page or sends an HTTP request to the server. Calling `e.preventDefault()` cancels that default behavior so JavaScript can handle the event on the client side.

4. **Q: How does `dialog.showModal()` differ from `dialog.show()`?**  
   **A:** `showModal()` opens the `<dialog>` in the top layer with a `::backdrop` overlay and blocks interaction with the rest of the page until closed, while `show()` displays it non-modally without a backdrop.

5. **Q: How does the `<datalist>` element work with `<input>`?**  
   **A:** The `<input>` element references the `<datalist>` via matching `list="technologies"` and `id="technologies"` attributes. As the user types, the browser suggests matching `<option>` values while still allowing custom input.
