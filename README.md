# Getting Started in Early Childhood Education

A welcoming, self-guided website for prospective and new Early Childhood Education (ECED) students at Minnesota State College Southeast. It's a plain static website (HTML, CSS and a small amount of JavaScript), built to be hosted free on **GitHub Pages**. It doesn't need any software, build tools or a server.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | Home page: welcome, video, and the three "starting point" cards |
| `exploring.html` | "I'm Exploring ECED" page |
| `enrolling.html` | "I'm Ready to Enroll" page (the 5 steps) |
| `preparing.html` | "I'm Preparing for Classes" page |
| `styles.css` | All colors, fonts, spacing and layout |
| `script.js` | Only the mobile menu button. The site still works without it. |
| `README.md` | This guide |

## Preview it on your computer

1. Unzip the folder.
2. Double-click `index.html`. It opens in your web browser.

All the links between pages work this way, too.

---

## Publish it with GitHub Pages (no software needed)

### 1. Create a free GitHub account
Go to <https://github.com> and sign up.

### 2. Create a repository (a project folder on GitHub)
1. Click the **+** button (top right) and choose **New repository**.
2. Name it something short, such as `eced-getting-started`. The name becomes part of your web address.
3. Choose **Public**. GitHub Pages is free for public repositories.
4. Click **Create repository**.

### 3. Upload the files
1. On the new repository page, click the **uploading an existing file** link, or go to **Add file → Upload files**.
2. Drag in **all seven files** from the unzipped folder: the files themselves, not the folder that holds them. `index.html` must be at the top level.
3. Scroll down and click **Commit changes**.

### 4. Turn on GitHub Pages
1. In the repository, click **Settings** (top menu).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
5. Wait 1–2 minutes and refresh the page. Your web address appears at the top, for example:
   `https://YOUR-USERNAME.github.io/eced-getting-started/`

All the links are relative, so the site works at this address without any changes.

---

## Updating the website later

**Quick text edits, right on GitHub:**
1. Open the repository and click the file you want to change (for example, `exploring.html`).
2. Click the **pencil icon** (Edit).
3. Make your change. Use **Ctrl+F** (Windows) or **Cmd+F** (Mac) to find the text.
4. Click **Commit changes**. The live site updates within a minute or two.

**Replacing a whole file:** Use **Add file → Upload files** and upload the new version with the same name. It replaces the old one.

**Tip:** In the HTML files, edit only the words *between* the tags, such as `<p>Change this text</p>`. Leave the parts inside `< >` alone unless you're changing a link.

### Where to change things

| To change… | Look in… |
|---|---|
| Page text | The page's `.html` file. Each section starts with a comment such as `<!-- ===== PAYING FOR COLLEGE ===== -->` |
| A link | Find the text of the link, then change the address in `href="..."` just before it |
| Contact info (email, scheduling link) | The **Contact Section** and **Footer** at the bottom of **all four** HTML files. Use Find & Replace for the email address. |
| Menu items | The **Site Header & Menu** at the top of all four HTML files |
| Colors | The top of `styles.css`, under `/* ---------- Colors ---------- */` |
| Fonts and text sizes | The top of `styles.css`, under `Typography` |
| Program information | `exploring.html`, in the **Educational Pathways** section |
| Support resources | `preparing.html`, in the **Finding Support** section |
| Enrollment steps | `enrolling.html`. Each step is one `<li class="step">` block, and the numbers update automatically. |
| The welcome video | `index.html`, in the **Welcome Video** section. Instructions for embedding are in the comment there. |

### Removing the "To confirm" boxes
Dashed gold boxes marked **To confirm** show details that need checking. Once a detail is confirmed:
1. Update the text or link nearby (search the file for `VERIFY` to find it).
2. Delete the whole `<p class="verify">…</p>` line.

To hide *every* box at once (for example, to preview the finished look), open `styles.css`, find `.verify {`, and change `display: block;` to `display: none;`.

---

## Information and links to verify before publishing

- [ ] **Welcome video captions.** Confirm captions are enabled in MediaSpace. Optionally embed the video (see the comment in `index.html`).
- [ ] **ECED program page link.** The "Explore Southeast's ECED Program" button currently goes to the college home page.
- [ ] **ECED credentials.** Add Southeast's current certificate, diploma and degree options, credit totals and any confirmed transfer pathways (`exploring.html`).
- [ ] **Southeast Foundation Scholarships link.** It currently points to Paying for College.
- [ ] **Workforce Development Scholarships link and ECED eligibility.** It currently points to Paying for College.
- [ ] **Step labels** (Required / If it applies / Recommended) on the enrollment page.
- [ ] **Orientation and placement information link** (enrollment Step 3).
- [ ] **Registration information link** (enrollment Step 5).
- [ ] **Academic support link** (`preparing.html`). It currently points to the college home page.
- [ ] **Technology support / help desk link.** It currently points to the college home page.
- [ ] **Accessibility services link.** It currently points to the college home page.
- [ ] **Student services link.** It currently points to the college home page.
- [ ] **Confirm all provided links still work:** admissions, Paying for College, T.E.A.C.H., Empower to Educate, Calendly and MediaSpace.
- [ ] **Confirm the Financial Aid contact details:** email, phone and Federal School Code 002393.
- [ ] **Check whether college approval is needed** to associate the site with Southeast publicly.

---

## Accessibility checklist

**Built into the site:**
- Semantic HTML (header, nav, main, sections, footer) and one H1 per page with an ordered heading structure
- "Skip to main content" link (press Tab on any page to see it)
- Keyboard-accessible menu. The mobile menu button reports open or closed to screen readers and closes with Escape.
- Visible focus outlines on every link and button
- Text and background colors checked for WCAG AA contrast (4.5:1 or higher)
- Descriptive link and button text (no "click here")
- Required / Recommended labels use words, not color alone
- Decorative icons and illustrations are hidden from screen readers. There's no text inside images.
- No autoplaying video or audio, and no animations. Smooth scrolling turns off when "reduce motion" is set.
- Layout tested at 320px wide and at the equivalent of 200% zoom, with no sideways scrolling
- The site works with JavaScript turned off (the menu simply stays open)
- The checklist and reflection questions are informational. They're not forms, so nothing is collected.

**Still worth doing yourself (the site hasn't been formally tested):**
- [ ] Tab through each page using only the keyboard
- [ ] Try a screen reader (NVDA on Windows, VoiceOver on Mac/iPhone)
- [ ] Run a free checker such as [WAVE](https://wave.webaim.org/) on the live site
- [ ] Zoom the browser to 200% and confirm everything is readable
- [ ] Confirm the welcome video has accurate captions
- [ ] Ask your campus accessibility office for a review, if available

These steps support WCAG 2.2 AA, but the site shouldn't be described as "fully compliant" until it has been tested.
