# Getting Started in Early Childhood Education

A welcoming, self-guided website for prospective and new Early Childhood Education (ECED) students at Minnesota State College Southeast. It's a plain static website (HTML, CSS and a little JavaScript) hosted free on **GitHub Pages**. It needs no software, build tools or server.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | Home page: welcome, video, and the three "starting point" cards |
| `exploring.html` | "I'm Exploring ECED": pathways, field experiences, online learning, paying for college, the profession |
| `enrolling.html` | "I'm Ready to Enroll": the 5 steps, advising, eServices, degree audit, how to register |
| `preparing.html` | "I'm Preparing for Classes": quick checklist, email, D2L, materials, time planning, field experiences |
| `resources.html` | **Student Tools + Resources**: quick links and the full resource library *(new in Phase 2)* |
| `styles.css` | All colors, fonts, spacing and layout |
| `script.js` | Mobile menu button, plus opening a resource category from a link. The site still works without it. |
| `README.md` | This guide |

## Preview it on your computer

Unzip the folder and double-click `index.html`. All the links between pages work this way.

---

## Replacing your GitHub files with this update

You'll upload the new files over the old ones. GitHub keeps your history, so nothing is lost if you need to go back.

1. **Unzip** the update. You should see 8 files, including the new `resources.html`.
2. Open your repository on GitHub: <https://github.com/rachelddaley/ECED-advising>
3. Click **Add file → Upload files**.
4. Drag in **all 8 files** (the files themselves, not the folder that holds them).
5. GitHub will replace files that have the same name and add `resources.html` as a new file.
6. Scroll down, type a short note such as *Phase 2 update*, make sure **Commit directly to the main branch** is selected, and click **Commit changes**.
7. Wait 1–3 minutes, then open your site and press **Ctrl + F5** (Windows) or **Cmd + Shift + R** (Mac) to see the new version.
8. To watch it publish, click the **Actions** tab. A green check means it's live.

**Need to undo?** Click **Commits** (on the repository's main page), find the commit before the update, and ask for help restoring it. Or upload your previous files again.

---

## Updating the website later

**Quick edits on GitHub:** Open a file, click the **pencil icon**, make your change, and click **Commit changes**. Use **Ctrl+F** / **Cmd+F** to find text. Edit only the words *between* tags, such as `<p>Change this</p>`.

### Where to change things

| To change… | Look in… |
|---|---|
| Page text | The page's `.html` file. Sections begin with comments such as `<!-- ===== PAYING FOR COLLEGE ===== -->`. |
| A link | Find the link text, then change the address in `href="..."` just before it. |
| Menu items | The **Site Header & Menu** at the top of **all five** HTML files |
| Contact info | The **Contact Section** and **Footer** at the bottom of **all five** HTML files (use Find & Replace) |
| Colors, fonts and spacing | The top of `styles.css` |
| Program pathways | `exploring.html`, **Educational Pathways** section |
| Enrollment steps | `enrolling.html`. Each step is one `<li class="step">` block, and the numbers update automatically. |
| Quick links ("Most Frequently Used") | `resources.html`, **Most Frequently Used** section |
| Resource library | `resources.html`. Each category is a `<details>` block. To add a resource, copy one `<li> … </li>` inside it. |
| Early childhood organizations | They appear on **both** `exploring.html` (Exploring the Profession) and `resources.html`. Update both. |

**Tip:** Detailed financial and support links now live mainly on `resources.html`. The other pages keep a short version and link there, so most link updates happen in one place.

### Removing the "To confirm" boxes

Dashed gold **To confirm** boxes mark details that still need checking. After you confirm one, update the nearby text or link (search for `VERIFY`), then delete the whole `<p class="verify">…</p>` line. To hide every box at once, find `.verify {` in `styles.css` and change `display: block;` to `display: none;`.

---

## Items requiring your review

**Missing links or uploads**
- [ ] Self-paced D2L student orientation link (`preparing.html`, `resources.html`)
- [ ] Weekly master schedule template: upload the file (for example, a PDF in your repository) and add its link (`preparing.html`, `resources.html`)
- [ ] Calendar-blocking video link (`preparing.html`, `resources.html`)
- [ ] Any additional D2L student tutorial link (`resources.html`)

**Information to verify**
- [ ] Current student email address format. The sign-in format `[StarID]@go.minnstate.edu` comes from Southeast's email page (`preparing.html`).
- [ ] Certificate name: the site uses Southeast's listed name, "Child Care Assistant Certificate" (`exploring.html`)
- [ ] The Required / If it applies / Recommended labels on the enrollment steps
- [ ] Welcome video: the embedded player and the MediaSpace button point to **different video IDs** (`1_28nr1g8m` vs. `1_0efomo6p`). Confirm both are the video you want, and that captions are on.

**Content decisions**
- [ ] Whether to mention Southeast's Early Childhood Development Diploma and Early Childhood and Early Elementary Support/Tutor AAS on the Exploring page
- [ ] Whether the site needs college approval to be shared publicly as associated with Southeast

---

## Accessibility notes

**Built in:**
- Semantic HTML, one H1 per page, and headings in order
- Skip-to-main-content link, and visible keyboard focus on every link and button
- Keyboard-accessible mobile menu (closes with Escape)
- Expandable categories use the browser's built-in `<details>` element: they work with Tab, Enter and Space, are announced by screen readers, and open without JavaScript
- Text colors meet WCAG AA contrast
- Descriptive link text, with no "click here" and no long raw web addresses
- Step labels use words, not color alone. Icons are decorative and hidden from screen readers.
- No autoplay and no essential animation, and reduced-motion settings are respected
- Tested at 320px width and 200% zoom equivalent, with no sideways scrolling

**Still worth checking yourself (the site hasn't been formally tested):**
- [ ] Tab through every page, including opening and closing each resource category
- [ ] Try a screen reader (NVDA, or VoiceOver on Mac/iPhone)
- [ ] Run [WAVE](https://wave.webaim.org/) on the live site
- [ ] Confirm the embedded video player is keyboard-usable and has accurate captions
