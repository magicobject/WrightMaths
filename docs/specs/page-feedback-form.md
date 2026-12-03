# Spec: "Tell us about this page" feedback form

Status: draft for Greg (written 3 Dec 2026 by the business analyst). Nothing here is built. Request: Greg, 3 Dec 2026.

This is the first file in `docs/specs/`, so there is no earlier numbering or format to match. Sections follow the standard MediaWright spec order.

> Greg's request: "A feedback form on every page of each course. It emails the form data to Greg. It goes via the server, not the user's email. The form auto-fills with the name of the page and suggested prompts, e.g. what you like, any problems with the page, how to improve."

Ethics check (`charter/ethics.md`): a free maths-teaching site gathering improvement comments harms no one and is not an excluded sector. The only risk is children's data, handled in section 5. No doubt to flag.

---

## 1. Why

**The problem.** Greg has no easy way to hear what students, parents and teachers think of a particular page. A wrong answer key, a confusing explanation, a broken figure or a page that is simply liked all go unsaid, because the only route is to find Greg's own email address and write from scratch. Most people won't.

**Who has it.** Greg (author and maintainer of every course page) and, indirectly, every learner who meets an error nobody told him about.

**What changes when it is solved.** On any course page, someone can open a small box, type a few words under friendly prompts, press Send, and the note arrives in Greg's inbox already labelled with the page it is about. The person does not need an email account, an app or Greg's address. Greg learns which pages work and which don't, and can fix them.

**Why "via the server".** Sending from the visitor's own email program would need their address (and would expose Greg's address in the page). The form sends to the site's own server, which passes the note on. The visitor stays anonymous.

---

## 2. Users and their jobs

| Who | What they are trying to do | What they see | What they cannot see or do |
|---|---|---|---|
| **Student, including under 13** | Say what they like, or report that something is wrong or confusing, in a few seconds. | A collapsed "Tell us about this page" section at the foot of each course page. When open: the page title and address (read-only), three prompt boxes, an optional "I am a..." picker, a Send button, a note not to type their name, school or contact details. | Anyone else's feedback. Any reply (there is no reply: see section 6). Greg's email address. |
| **Parent** | Same, from an adult point of view (for example "my child found question 4 unclear"). | Same form. | Same. |
| **Teacher** | Report errors in answers or keys, suggest improvements. | Same form. | Same. |
| **Greg (recipient)** | Receive each note labelled with course, page and role, and act on it. | An email in his inbox. | Who sent it: the form collects no identity. He cannot reply to the sender. |
| **Greg as site owner** | Change the destination address or turn the form off without editing pages. | Worker configuration in his Cloudflare account. | n/a |

Nobody logs in. The site has no accounts and the form must not add any.

---

## 3. Behaviour

### 3.1 Where it appears
- On every page of the four courses: GCSE, A-level, KS3 and KS2 (topic pages, practice and mixed pages, hubs, glossaries, parents/teachers pages). Whether it also appears on teacher answer-key pages is an open question (Q6). It does not appear on the main marketing pages (Home, Contact and so on), which already have a contact route (Q7 asks if Greg wants it there too).
- It is added once, in the shared page template or builder (`templates/`, `scripts/page-shell.mjs` and the per-course build scripts), not hand-copied into page sources. A new page gets it automatically.
- Placed after the main content and before the footer. Collapsed by default, as a native disclosure ("details" element) headed "Tell us about this page", so it never pushes content down or distracts a child mid-question.

### 3.2 What the open form contains
1. A short, plain sentence: "We read every note. Please don't type your name, school, or any way to contact you. We can't reply."
2. **About this page** (read-only): page title and page address, filled in by the page. The values are set when the page is built, so they work without JavaScript. Shown as text so the sender can see exactly what will be sent.
3. Three text boxes with suggested prompts as visible labels:
   - "What do you like about this page?"
   - "Is anything wrong, confusing or broken?"
   - "How could we make it better?"
   Each is optional, but at least one must have text. Each has a character limit shown as the person types. The exact limit is for the architect to set (section 5), with the form and server using the same figure.
4. **"I am a..."** choice: Student / Parent / Teacher / Rather not say (default "Rather not say"). Optional.
5. A **Send** button.
6. A hidden spam trap field that people never see (section 5).

The suggested prompts are the field labels, not pre-typed text the person has to delete. (Greg said "auto-fills ... suggested prompts". Reading it as visible prompts plus a prefilled page name. Q5 asks him to confirm.)

### 3.3 Sending
- The browser sends the form to the site's own address (proposed `POST /api/feedback`, same origin). The server checks it, then emails Greg.
- With JavaScript: the form sends in the background, the button shows "Sending...", then the form is replaced by "Thank you. Your note has been sent." Focus moves to that message, which is announced to screen readers.
- Without JavaScript: the form still works as an ordinary form post and the server answers with a small plain "Thank you" page with a link back to the page they came from. (Q8: Greg may prefer to drop this and show the form only when JavaScript is on. The spec recommends keeping it, since the book pages work without a server.)
- The email Greg receives contains: course, page title, page address, role, the three answers, and the time received. Nothing else about the sender (no IP address, no browser details, no cookies). The subject line names the page, for example "Feedback: [page title]".

### 3.4 Errors, empty states and edge cases
| Situation | What happens |
|---|---|
| All three boxes empty | Not sent. A message beside the boxes: "Please write something in at least one box." Focus goes to the first box. |
| Text over the limit | Counter turns to a warning at the limit; the server also refuses it with the same message. |
| Server unreachable or error | "Sorry, that didn't send. Your words are still here, please try again in a minute." Text is kept in the boxes. |
| Too many sends from one place (rate limit) | "You have sent a few notes already. Please try again later." Text kept. |
| Email provider failure on the server side | The visitor sees the "didn't send" message. Nothing is queued or stored. The server's own log (see section 5) records the failure without the note's text. |
| Honeypot filled or sent impossibly fast | The server pretends success (shows thank-you) and sends nothing, so bots learn nothing. |
| Offline | Same as server unreachable. |
| Page has unusual characters in its title | Treated as plain text everywhere (never as markup) in the form, the email and the thank-you page. |
| Two quick double-clicks on Send | The button disables while sending; one note only. |
| Someone types a name, phone number or email address anyway | See Q4: the spec proposes a visible warning only, no automatic detection. The email goes to Greg regardless; Greg should not reply or store such details. |

### 3.5 Privacy page wording
There is no site-wide privacy page in `src/pages`. The KS2 and KS3 parents pages each have a section headed "Privacy: what is kept, and where"; the GCSE and A-level equivalents and `book-authoring.md` ("Privacy and accessibility rules") hold the other statements. All of these say, in effect, that nothing is sent anywhere. That becomes untrue for these pages once the form exists, so they must be updated in the same change (AC22). Proposed plain-English wording, for Greg to approve:

> "Every course page has a box called 'Tell us about this page'. If you use it, the words you type, the name and address of the page, and whether you said you are a student, parent or teacher are sent to Greg by email. We don't ask for your name or email and we don't keep your note on this website: it goes to Greg's inbox and nowhere else. Please don't type your name, school or contact details. If you don't use the box, nothing is sent. Your answers and progress in the books still stay on your own device."

Final wording needs Greg's approval (outward-facing words are drafts).

---

## 4. Acceptance criteria

Test types: "Playwright" = browser test in `test/`; "unit" = `test-unit/`; "Worker test" = tests of the Worker code with a stubbed email sender (no real email sent in CI); "manual" = someone does it by hand on a preview deployment.

**Placement**
- **AC1.** Every built page under `courses/gcse/`, `courses/a-level/`, `courses/ks3/` and `courses/ks2/` (except any the open question Q6 excludes) contains exactly one "Tell us about this page" form, collapsed on load. *Playwright: loop the existing page lists, assert one disclosure per page, closed.*
- **AC2.** No main-site page outside the courses has the form (unless Greg answers Q7 otherwise). *Playwright: same loop over the other pages.*
- **AC3.** The form comes from the shared template, not from page sources: no file in `src/pages/` contains the form markup. *Unit test over source files.*
- **AC4.** The page title and address fields hold the correct values for each page, are read-only, and are present in the HTML with JavaScript off. *Playwright with JS disabled, on one page per course.*

**Form content**
- **AC5.** The open form shows the three labelled boxes, the role picker defaulting to "Rather not say", a Send button, and the "don't type your name, school or contact details" note. There is no field for name, email, phone or school. *Playwright asserts the field list is exactly the expected set.*
- **AC6.** Sending with all boxes empty shows the "write something" message, sends nothing, and moves focus to the first box. *Playwright, with the network request counted.*
- **AC7.** Text over the limit is refused by both the page and the server. *Playwright and Worker test.*

**Sending**
- **AC8.** A valid submission makes one `POST` to the site's own `/api/feedback` and shows the thank-you with focus moved to it. *Playwright with the endpoint intercepted.*
- **AC9.** With JavaScript off, a valid submission works as a normal form post and returns a thank-you page with a link back. *Playwright with JS disabled against the local Worker.*
- **AC10.** On a server error or rate limit the visitor's text is still in the boxes and a plain message is shown. *Playwright with a stubbed 500 and 429.*
- **AC11.** The Send button is disabled while sending; a double click produces one request. *Playwright.*

**Server**
- **AC12.** The Worker accepts only `POST` with the expected content type; any other method or type returns an error and sends nothing. *Worker test.*
- **AC13.** The Worker rejects unknown fields, wrong types, over-size bodies, an invalid role value, and a page address that is not a path on this site. *Worker test with a table of bad inputs.*
- **AC14.** A filled honeypot, or a submission faster than the minimum time, sends no email but returns the same success reply as a real one. *Worker test.*
- **AC15.** More than the allowed number of submissions from one network address in the window is refused with a clear status. The numbers are set by the architect (Q10). *Worker test with a stubbed clock.*
- **AC16.** The email contains only the fields listed in 3.3. It contains no IP address, no user-agent and no cookie. *Worker test inspecting the message handed to the stubbed sender.*
- **AC17.** User text in the email and in any HTML reply is treated as plain text: markup and header-injection tests (line breaks in the page title or role) change nothing. *Worker test.*
- **AC18.** The recipient address is not in any file in git, any built page, or any response. It exists only as Worker configuration. *A repo-wide search test for the address and for `mailto`-style text near the form; manual check of the deployed page source and responses.*
- **AC19.** The Worker stores nothing: no database, KV or R2 binding is configured for it, and its logs contain no note text. *Config test on `wrangler.json`; manual review of the log output.*

**Security and privacy of the page**
- **AC20.** Content-Security-Policy is no looser than today: `connect-src 'self'` and `form-action 'self'` remain, `script-src 'self'` remains, and no new third-party host is added. *Unit test that parses `public/_headers`; Playwright console shows no CSP violations on a page with the form open.*
- **AC21.** A page with the form open makes no request to any other website (the existing "no third-party requests" test still passes with the form included). *Existing book test, extended to every course.*
- **AC22.** The statements that say nothing is sent are updated to describe the form (3.5): KS2 parents, KS3 parents, the GCSE and A-level parents/teachers pages, the A-level `how-to-use` page, and `docs/book-authoring.md`. *A test that the old "nothing is sent" sentences no longer appear without the form note; Greg reads the wording.*
- **AC23.** The form adds no cookie and no `localStorage` key. *Playwright inspects storage before and after a send.*

**Accessibility**
- **AC24.** Every box and the picker has a visible label tied to it; errors are text, tied to the field and announced; the thank-you is announced. *Playwright role queries; manual screen-reader check by someone other than the author.*
- **AC25.** Zero axe-core violations on every page with the form closed and open, light and dark, and at 320px wide, with an error showing and with the thank-you showing. Colour pairings are computed against WCAG AA and recorded with the colour tokens. *Existing `test/accessibility.spec.ts`, extended.*
- **AC26.** The whole form works by keyboard alone, and the open/close control is a real button with a visible focus ring. *Playwright keyboard test.*
- **AC27.** The form does not break the heading order on any page (no skipped levels). *Existing heading test, plus axe.*

**Delivery**
- **AC28.** On a preview deployment with the real email route, one real test note reaches Greg's inbox with the right page title and address, and the sender's details are absent. *Manual, by Greg, once the route is set up.*
- **AC29.** `npm test` and `npm audit --omit=dev` pass, and the per-course test scoping (`scripts/test-scope.mjs`) treats a change to the shared form as "shared" (so the full suite runs). *CI gate; unit test for the scope rule.*

---

## 5. Security and privacy rules

**Review gates (binding, repo `CLAUDE.md`).** This sends data from children's browsers to a server. It needs `security-architect` review of the design **before any build**, and `security-engineer` review **before release**. A failed gate blocks it. The tester reviews the acceptance criteria. `ux-designer` should look at the form on phones.

**Personal data involved.** None is asked for. But free text typed by children can contain personal data (a name, a school, a phone number) however clearly we ask them not to. So the design treats every note as possibly containing personal data:
- the form states plainly not to type name, school or contact details;
- the server keeps nothing: no store, no logging of note text;
- the only copy is the email in Greg's inbox. Greg's own handling (do not forward, delete when no longer needed) is a question for him (Q11).
- The server must not record the sender's IP address anywhere except transiently for rate limiting (Q10 covers how, without storing it).

**Who may do what.**
- Anyone on the internet can submit (no login). That is why abuse controls matter.
- Only Greg (Cloudflare account) can set or change the destination address and the email route. Those account settings stay Greg's (guardrails).
- The recipient address lives only in Worker configuration or a Worker secret, never in page source, the repo, test output, or responses. (The repo already has a plain `mailto:` address in `templates/footer.html`; that is existing, outside this spec, and is flagged only because the global rule is "no plain email in page source".)

**Spam and abuse controls without third-party scripts.** A hidden honeypot field; a minimum time-to-submit measured by the server (a signed timestamp issued with the page or a build-time-independent check, for the architect to design, since pages are static); a size limit on the body and each field; an allowed-values check on role; a per-network-address rate limit. No CAPTCHA script unless the architect insists (then Greg decides, as it needs a CSP change and a third party).

**Abuse cases to test (security-engineer to expand).**
1. A script posting thousands of notes to flood Greg's inbox or exhaust the email quota.
2. Notes crafted to inject extra email headers (line breaks in the subject, page title or role) and so redirect the message or add recipients.
3. Markup or script in any field, in the email body (HTML mail) or any reply page.
4. A forged "page address" aimed at a different site, to make Greg open a malicious link from an email.
5. Using the endpoint as an email relay: choosing the recipient, subject or sender through the form. Nothing but the three notes, role and page may be influenced by the sender.
6. Cross-site posting from another website, or a form hosted elsewhere that posts to ours (consider checking the origin).
7. Very large or oddly encoded bodies, to crash or slow the Worker.
8. Someone deliberately posting offensive or abusive text. Greg receives it; no one else can see it. (Q12: does he want any filtering? The spec proposes none.)
9. A child posting their own personal details despite the warning. Mitigation: the warning, no storage, Greg's handling rule.
10. Probing the deployed page and responses for the recipient address.
11. Rate-limit bypass using many addresses, and the opposite: a school sharing one address getting blocked, because many pupils share one public IP. Limits must be generous enough for a classroom.
12. Error messages or status codes that reveal configuration (route names, bindings, address).

**Items the architect must settle.** Worker plus static assets setup (the repo today has a static `assets` directory only, with no Worker script; it must route `/api/*` to a Worker while pages stay static); where the rate-limit counter lives without storing personal data; how the time-to-submit check works on static pages; origin checking; email route (Q1); whether the email is plain text only (recommended). Also: `wrangler.json` currently has no `"previews": {}`; the repo rule says to add it whenever the file is edited.

**Children's data law.** Whether UK data-protection rules for children's services (for example the ICO's Children's code) apply and what they require of a form that children can type free text into: I can't cite it from here. Q13.

---

## 6. Out of scope

- Replies to the sender, or any way to contact them back (we collect no address on purpose).
- Accounts, logins, names, emails, phone numbers, school names as form fields.
- Storing, listing, searching or displaying feedback on the website; a dashboard; a database.
- Public comments or ratings ("stars", "was this helpful"), or showing other people's feedback.
- Analytics of any kind, including counting form use.
- CAPTCHA or any third-party script (unless the architect requires it and Greg agrees).
- Attachments, screenshots, or automatic capture of the browser, device or answers the student gave in the book.
- Automatic detection or removal of personal details or offensive words (see Q4, Q12).
- Translations.
- The main marketing pages, unless Greg says otherwise (Q7).
- Any change to answer checking, progress storage or the existing `localStorage` data.

---

## 7. Open questions

**For Greg**

- **Q1. How does the email get sent? (needs your decision and an account setting.)** Option A: Cloudflare Email Routing with a `send_email` binding on the Worker. This keeps everything inside Cloudflare, with no extra account or key, but the destination address must be verified in your Cloudflare account (an account setting only you can make), and the sending/routing setup must be confirmed against Cloudflare's current rules by the architect. Option B: a third-party email service with an API key held as a Worker secret. This needs you to create an account and agree to the provider, and brings a new third party that receives children's free text; its terms, location and price are unknown to me. The spec recommends A, subject to the architect. I haven't checked either provider's current limits or price.
- **Q2. Which address receives the notes**, and is it a normal inbox or a dedicated one (for example one that can be turned off if it gets spammed)? Only you can say; it must not appear in the repo.
- **Q3. Who else, if anyone, may read these notes?** (A tutor assistant, a second author.) Affects the privacy wording.
- **Q4. When a child types personal details anyway:** warning only (proposed), or also a simple on-page check that blocks text that looks like an email address or phone number? The check would catch some but not all.
- **Q5. Confirm the reading of "auto-fills ... suggested prompts":** visible prompt labels over empty boxes (proposed) rather than text already typed in the boxes.
- **Q6. Answer-key pages** (teacher keys, noindex): include the form, or leave it off? And the recordings review page and hidden previews?
- **Q7. Main-site pages** (Home, Books, Contact...): leave without the form (proposed)?
- **Q8. No-JavaScript behaviour:** keep the plain-post fallback (proposed) or show the form only when JavaScript is on?
- **Q9. Role picker:** keep "Student / Parent / Teacher / Rather not say"? Does it matter to you for under-13s that this is collected at all?
- **Q10. Rate-limit numbers and spam thresholds** (notes per hour per address, minimum seconds before sending, maximum length per box). Technical; the architect proposes, you approve. A classroom sharing one public IP must not be locked out.
- **Q11. Your own handling rule** for what arrives: how long you keep the emails, and what you do if one contains a child's personal details. This should be written in the privacy wording.
- **Q12. Offensive messages:** accept that you may receive them, with no filtering (proposed)?
- **Q13. Legal check.** Do you want a legal or data-protection check of the wording and the under-13 position before release? I can't cite the requirements, so the spec makes no legal claim.
- **Q14. Privacy page wording** in 3.5: approve or edit. Also: should there be one site-wide privacy page, since none exists today?
- **Q15. Priority and schedule.** Where this sits against the rest of the backlog. No date is promised here.
- **Q16. Cost.** I don't know whether the chosen email route has a cost or free-tier limit at your expected volume. Needs the architect's check and your approval for any spend.

**For the security architect (design gate)**
- Q17. Worker plus static assets configuration, rate-limit design without storing identities, time-to-submit method on static pages, origin checking, and whether a verified destination address can be set only in Worker configuration.

**For the client:** none. This is Greg's own site.

---

## Related

- `CLAUDE.md` (repo): children's data rule, privacy rules, accessibility rules, per-course test gate.
- `docs/book-authoring.md`: "Privacy and accessibility rules".
- `public/_headers`: current Content-Security-Policy (`connect-src 'self'`, `form-action 'self'`, `script-src 'self'`).
- `docs/backlog.md`: "Next: page feedback form".
