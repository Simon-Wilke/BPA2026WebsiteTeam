# Marlowby --- BPA Website Design & Development Specification

**Project:** BPA 365 Website Design and Development Team\
**Official topic:** *Marlowby: Explore Your City, One Box at a Time.*\
**Primary purpose:** Build a polished, original, fully navigable website
for Marlowby that directly addresses the BPA topic and targets the
**Above Expectations** level of the technical and presentation rubrics.\
**Hosting target:** GitHub Pages\
**Primary developer:** Simon (website architecture, design,
implementation, integration, and technical quality)\
**Team:** Two contestants. The second teammate is expected to contribute
meaningfully to project research, content, quality assurance,
documentation, and/or presentation. Clearly document actual
contributions; do not misrepresent roles.

------------------------------------------------------------------------

## 1. Instructions to the AI development agent

You are helping build a judged BPA competition submission, not a generic
template website. Treat this document as the project brief and source of
truth.

### Working principles

1.  **Read this entire specification before implementing.** Inspect the
    existing repository and preserve useful work unless there is a clear
    reason to change it.
2.  **Plan before coding.** First propose a concise implementation plan,
    information architecture, component structure, asset strategy, and
    milestones. Identify ambiguities rather than silently inventing
    facts that affect the business or contest compliance.
3.  **Build the actual experience.** Do not stop at a static mockup or a
    homepage-only prototype. All primary navigation, calls to action,
    forms, search, and demo flows must work as described.
4.  **Prioritize quality over feature count.** A small number of
    complete, polished, coherent experiences is better than many
    unfinished features.
5.  **Use original code.** The BPA specification permits any web
    technology and says original code may score higher. Use
    standards-based HTML5, CSS3, and JavaScript. A modern framework is
    allowed, but avoid unnecessary complexity.
6.  **Do not invent real-world partnerships.** Marlowby is a fictional
    contest business. Any featured businesses, products, quotes,
    testimonials, customer counts, press mentions, or partnerships must
    be clearly fictional/sample content unless verified and properly
    attributed. Never imply a real business has partnered with Marlowby
    without permission.
7.  **Respect copyright and AI rules.** Keep an asset/source log as work
    progresses. Do not copy competitors' websites, brand identities,
    text, or graphics. Follow BPA's Level 2 AI policy: AI use is
    permitted with citation, and the required AI Usage and Documentation
    Form must be completed by the team. Do not claim AI-generated work
    is wholly human-created.
8.  **Do not add real payment processing or collect sensitive personal
    information.** The checkout and account experiences are
    demonstrations only. Clearly label demo behavior. Do not request or
    store actual card numbers, passwords, or sensitive personal data.
9.  **Keep the site deployable to GitHub Pages.** Use relative asset
    paths and configure the build/base path correctly for a GitHub Pages
    project site. Do not depend on a private server, database, API key,
    or runtime backend.
10. **Validate everything.** Test links, forms, responsive layouts,
    accessibility, spelling, browser behavior, and the production build.
    Never report a feature as complete until it has been tested.

### Required development workflow

-   Start by inspecting the repository, package manager, current branch,
    and deployment setup.
-   Create a task checklist mapped to the rubric in this document.
-   Work in small, reviewable increments. Use Git branches/commits
    rather than putting all work directly on `main`.
-   Before major visual or architectural changes, explain the intended
    change and affected files.
-   Keep components reusable and code organized. Avoid giant single-file
    implementations.
-   Maintain a `README.md` with local setup, build, deployment, and demo
    instructions.
-   Maintain `docs/ASSET-SOURCES.md` or an equivalent source log
    containing asset creator/source, URL, license/usage terms, date
    accessed, and where used.
-   Maintain `docs/AI-USAGE.md` as a working record to help complete
    BPA's official AI Usage and Documentation Form. The official form
    itself must still be completed and submitted as required.
-   At each milestone, summarize what is implemented, what remains, and
    any decisions requiring the team's approval.

------------------------------------------------------------------------

## 2. Official BPA topic and required content

Marlowby is a new subscription service highlighting **local products,
small businesses, and cultural experiences from cities across the United
States**. Every month, subscribers receive a curated box featuring items
from a different U.S. city. The company is launching soon and needs its
official website.

The website must be visually engaging, easy to navigate, and clearly
explain how Marlowby works. It must help potential customers understand
the service, learn about subscription options, and feel excited about
joining the Marlowby community.

### Six required website elements

The finished site must include all six:

1.  **Homepage** introducing Marlowby and its subscription concept.
2.  **Subscription plans or pricing options.**
3.  **Featured cities or example monthly boxes.**
4.  **Information about local businesses or products** included in
    boxes.
5.  **Customer sign-up or a clear call to action to subscribe.**
6.  **About the company or mission** supporting local communities.

These are mandatory content requirements, not optional ideas.

------------------------------------------------------------------------

## 3. Competition strategy and scoring targets

The goal is to meet the BPA rubric's **Above Expectations** description
in every scored category. Do not optimize for visual novelty at the
expense of clarity, functionality, accessibility, or content accuracy.

### Technical scoring rubric --- 300 points total

  ------------------------------------------------------------------------
  Category                                   Maximum Above Expectations
                                                     target
  --------------------- ---------------------------- ---------------------
  Page Layout                                     60 Clear and intuitive
                                                     visual organization;
                                                     highly aesthetic,
                                                     readable colors and
                                                     fonts; consistent
                                                     formatting across
                                                     every page.

  Graphic Media Use                               60 Graphics strongly
                                                     enhance the topic;
                                                     highly creative and
                                                     original design using
                                                     templates, code, or
                                                     both.

  Content                                         60 Well-developed,
                                                     comprehensive
                                                     information; website
                                                     strongly supports the
                                                     campaign goals.

  Technical                                       60 Seamless across
                                                     browsers; clean,
                                                     organized, validated
                                                     source code;
                                                     effective use of
                                                     innovative
                                                     technologies;
                                                     flawless grammar and
                                                     spelling.

  Navigational Theme                              50 All links present and
                                                     functional;
                                                     consistent
                                                     formatting; clear,
                                                     logical,
                                                     easy-to-follow
                                                     navigation.

  Submission and                                  10 All required
  Formatting                                         materials submitted
                                                     together in one
                                                     correctly named PDF,
                                                     with a clickable
                                                     project URL, Works
                                                     Cited, BPA Release
                                                     Form(s), and AI Usage
                                                     and Documentation
                                                     Form. This category
                                                     is all-or-nothing.
  ------------------------------------------------------------------------

### Four official contest competencies

The website and team workflow should demonstrate these competencies:

1.  Apply audience analysis and design principles/elements to create
    intuitive navigation, engaging content, and effective layouts using
    UX/UI best practices, ensuring accessibility and visual appeal
    across devices and platforms.
2.  Assess project requirements and delegate tasks effectively within a
    multidisciplinary team, utilizing project management tools, agile
    methodologies, and collaborative workflows to create and maintain
    high-quality, SEO-optimized site content.
3.  Implement accessibility standards (WCAG, ADA), responsive designs
    for multiple devices, search functionality, and optimized
    graphics/multimedia to improve usability, engagement, and
    compliance.
4.  Develop web applications using current standards-based languages
    (HTML5, CSS3, JavaScript) and implement functionality with modern
    scripting frameworks such as React or Vue, following performance and
    security best practices.

### Presentation scoring rubric --- 100 points

The website must also be easy to explain and demonstrate:

  ------------------------------------------------------------------------
  Category                                   Maximum Above Expectations
                                                     target
  --------------------- ---------------------------- ---------------------
  Delivery & Engagement                           15 Good eye contact,
                                                     appropriate
                                                     gestures/body
                                                     language, and varied
                                                     tone and pace.

  Organization, Design                            15 Coherent
  & Structure                                        presentation; each
                                                     member's role is
                                                     clear and integrated;
                                                     smooth transitions.

  Content Knowledge                               45 Demonstrates good
                                                     understanding of the
                                                     topic and provides
                                                     relevant, accurate
                                                     information.

  Judges' Questions                               10 Detailed, insightful
                                                     answers that
                                                     effectively address
                                                     judges' questions.

  Team Members                                     5 At least two original
                                                     team members present.

  Timing                                          10 Setup no longer than
                                                     3 minutes;
                                                     presentation no
                                                     longer than 10
                                                     minutes.
  ------------------------------------------------------------------------

The presentation is stopped at 10 minutes. Judges' questions have a
separate maximum of 5 minutes under the event notes.

### Disqualification risks

The technical and presentation rubrics both have required-element gates.
A "No" for following the topic or complying with copyright/fair use and
the AI Usage and Citation Policy can result in disqualification. Treat
these as non-negotiable.

------------------------------------------------------------------------

## 4. Audience and positioning

### Primary audience

Design for **urban young professionals, approximately 25--35 years
old**, especially people with established jobs and disposable income who
enjoy discovering interesting places, independent brands, food, design,
and local culture.

Picture someone who lives in New York, Chicago, Los Angeles, or another
major city, enjoys a curated lifestyle, and likes discovering things
that feel thoughtful and culturally interesting. They may love travel
but cannot constantly visit new cities. Marlowby brings a small,
tangible piece of another city to them.

### Customer motivations

-   Discover interesting products and independent businesses.
-   Feel connected to places and local culture beyond their own city.
-   Enjoy the anticipation and surprise of a monthly delivery.
-   Find a thoughtful, well-designed experience that feels special but
    not extravagantly expensive.
-   Discover brands and makers they may want to support or buy from
    again.

### Positioning

Marlowby should feel **playful, trendy, curious, approachable, and
professionally curated**. It is not a luxury hamper for an older
audience, nor a bargain-bin snack box. Aim for an accessible,
design-conscious monthly experience.

### Emotional objective

A first-time visitor should feel **curious and excited**. The site
should create the reaction: "That looks fun. I want to see what city is
next and what is inside."

------------------------------------------------------------------------

## 5. Product and business concept

Use the following as the recommended product model. These are
creative/product decisions inferred from the team's direction, not facts
stated by BPA. Keep the model internally consistent throughout the
website.

### Recommended subscription concept

-   One curated box delivered **monthly**.
-   Each month focuses on a different U.S. city.
-   All subscribers receive the same featured city/edition each month,
    so the city story and community experience are shared.
-   The box contains a mix of approachable, useful, delightful, and
    distinctly local items rather than expensive luxury goods.
-   The monthly price should be positioned around **\$30**, subject to
    sensible sample pricing and clear disclosure of what is included.
-   Avoid claiming exact shipping costs, tax treatment, delivery dates,
    or real supplier arrangements unless the team has established them.
    Use clear illustrative/demo labels where needed.

### Recommended box contents

Create a credible sample assortment of roughly 4--6 thoughtfully
selected items, balancing physical products and cultural discovery.
Possible categories:

-   A locally made or city-associated snack/food item.
-   A small lifestyle, home, stationery, art, or accessory item.
-   A product from an independent local maker or small business.
-   A collectible city postcard, sticker, mini print, or keepsake.
-   A concise printed/digital city guide with recommendations and
    context.
-   A small surprise item tied to the city's personality.

Do not make every box a random assortment of generic souvenirs. Each
item should have a reason for being included and a connection to the
city.

### Small-business storytelling is central

This is a major part of the brand, not a footnote. For each featured
product, explain:

-   What the item is.
-   Who makes it (use clearly identified sample/fictional makers unless
    verified).
-   Where the maker/business is based.
-   Why the product represents the city.
-   Why Marlowby selected it.
-   A link or "Discover the maker" destination when appropriate.

Use concise, specific, editorial-style storytelling. Do not fabricate
endorsements or imply that a fictional maker is a real partner.

### City selection

Choose a small launch collection of recognizable U.S. cities with
distinct visual and cultural identities. A recommended initial set is:

-   New York City
-   Chicago
-   New Orleans
-   San Francisco
-   Nashville

Use New York City as the primary example edition unless a stronger
content/design reason emerges. Each city must feel visually distinct
while remaining unmistakably Marlowby. Research any factual city claims
and cite sources in the source log.

### Personalization and gifting

Keep the first version focused. Do not build a complicated
personalization engine. Explain that each monthly edition is curated as
a shared experience. A gift subscription can be shown as a secondary
option if it can be implemented cleanly, but it is not a core
requirement.

------------------------------------------------------------------------

## 6. Brand identity and visual direction

### Core creative direction

The homepage hero should use a **playful editorial sticker-collage
aesthetic** inspired by the supplied visual reference: a lively collage
of colorful cutout objects, photographs, stickers, and expressive
typography layered together.

The reference is an aesthetic direction, not artwork to copy. Do not
reproduce its exact composition, assets, wording, or branding.

### Hero section

The hero is the main visual signature of Marlowby. It should feel like a
curated collection of travel finds scattered across a creative desk or
scrapbook.

Include a composition of: - Carefully selected photographic cutouts of
city objects, local products, food, architecture, flowers, maps,
tickets, postcards, and other culturally relevant details. -
Transparent-background PNG/WebP cutouts where possible. - A mix of image
sizes, rotations, overlaps, and depth. - Sticker-like outlines, subtle
shadows, paper edges, tape, small labels, or stamps where appropriate. -
One strong headline and a clear supporting sentence. - A highly visible
primary CTA such as **"Explore the box"** or **"Get your first box."** -
A secondary CTA such as **"How it works."**

The collage should feel art-directed, not randomly scattered. Establish
a clear focal point, intentional balance, readable headline space, and
responsive behavior. Avoid covering text or making the CTA hard to find.

### Visual balance

-   The hero may be expressive and visually rich.
-   Supporting sections should be cleaner, more structured, and easy to
    scan.
-   Use whitespace and a consistent grid to keep the experience
    professional.
-   Keep animation restrained: subtle floating sticker motion, gentle
    hover interactions, and tasteful transitions are enough.
-   Avoid constant movement, distracting parallax, heavy scroll effects,
    or animation that harms accessibility/performance.

### Typography and color

The final palette and font system should be explored in a deliberate
brand-design phase. For now: - Use expressive display typography for
headlines and a highly readable sans-serif for body copy. - The identity
should feel current, editorial, playful, and confident. - Use a
controlled palette with a few memorable accent colors rather than making
every element a different bright color. - Maintain strong contrast and
accessible text sizes. - Avoid a generic corporate SaaS look, overly
childish graphics, or an overly polished luxury aesthetic.

### Imagery

The team prefers stock imagery where practical. Use high-quality,
properly licensed stock photography as a starting point, but do not rely
on generic stock images alone. Curate imagery carefully and create
original compositions through layout, crop, cutout treatment, CSS,
typography, labels, and custom-designed graphic elements.

Use authentic city imagery and product photography that supports the
story. Keep image treatment consistent. Optimize every image for web
delivery and use appropriate alt text.

------------------------------------------------------------------------

## 7. Website information architecture

Build a cohesive multi-page website or a well-structured single-page
experience with distinct, directly navigable sections. Prefer separate
pages when this improves clarity and gives the content room to breathe.
Every route must work when opened directly on GitHub Pages.

### Recommended primary navigation

-   Home
-   How It Works
-   The Box / This Month
-   Cities
-   Our Story
-   Subscribe

Include a clear Subscribe CTA in the navigation. On mobile, use an
accessible menu with a visible open/close state and keyboard support.

### Page 1: Home

Purpose: immediately explain Marlowby, establish the brand, and motivate
exploration.

Recommended sections, in order:

1.  **Header/navigation** --- Marlowby wordmark, simple navigation,
    prominent Subscribe CTA.
2.  **Hero collage** --- sticker-style city/product collage; headline
    such as "A little piece of somewhere new." Supporting copy should
    explain that a curated box brings local finds and city culture to
    the subscriber every month.
3.  **How it works** --- three simple steps: discover the city, meet its
    makers, enjoy the box.
4.  **This month's city** --- prominent featured city/edition with
    strong photography, short editorial introduction, and CTA to explore
    the box.
5.  **Inside the box** --- selected item previews with product names,
    category, maker, and why each was chosen.
6.  **Meet the makers** --- small-business stories, with clear local
    context.
7.  **Explore more cities** --- preview city cards or a compact city
    collection.
8.  **Subscription pricing** --- simple, transparent monthly plan with
    the approximate \$30 positioning.
9.  **Community/mission section** --- explain how discovery can help
    people find and support independent local businesses.
10. **Final CTA** --- invite visitors to join or explore the current
    edition.
11. **Footer** --- navigation, contact/demo information, social
    placeholders only if clearly marked, policies, and copyright.

Do not cram every detail into the homepage. Use it to guide visitors to
the deeper pages.

### Page 2: How It Works

Explain the customer journey clearly:

1.  Subscribe to Marlowby.
2.  A new U.S. city is selected for the monthly edition.
3.  Marlowby curates products and stories from local makers.
4.  The box arrives monthly.
5.  The subscriber discovers the city and its businesses.

Include what the customer receives, the cadence, pricing context, and a
CTA. Be clear about what is a sample concept versus an actual
operational promise.

### Page 3: This Month's Box / Box Detail

This is a key demonstration page. It should feel like opening a curated
edition.

Include: - Featured city and month/edition label. - Strong hero image or
collage. - Short city introduction. - A clear overview of the box. -
4--6 product cards with imagery and detailed descriptions. -
Maker/business profiles. - "Why it's in the box" editorial notes. - A
city guide or cultural discovery section. - A CTA to subscribe to future
editions.

Use realistic sample content, but label fictional/sample businesses
where relevant.

### Page 4: Cities

Create a browsable collection of featured and upcoming cities.

Include: - Search/filter functionality for city cards. - City name,
state, short editorial description, and imagery. - Distinct visual
character for each city. - A way to open each city/edition detail. -
Clear empty-search and no-results states.

Search should work client-side on the supplied city data; it must not be
a decorative, nonfunctional search field.

### Page 5: Our Story

Explain Marlowby's purpose and values: - Make discovering American
cities feel accessible and tangible. - Put independent makers and small
businesses in the spotlight. - Curate with care rather than simply
assemble random products. - Encourage curiosity and connection between
customers and places.

Use a warm, confident, human voice. Avoid unsupported impact claims such
as exact dollars sent to small businesses or numbers of partners.

### Page 6: Subscribe / Demo Checkout

Build a complete, polished **demonstration-only** subscription flow.

Recommended flow: 1. Select the monthly plan. 2. Review the featured
edition and what is included. 3. Enter a small set of non-sensitive demo
details (for example, name and email). 4. Show a clear order summary and
demo disclaimer. 5. Complete the demo and display a confirmation/success
screen.

Important: - No actual payment processing. - Do not collect card
numbers, passwords, or sensitive information. - Do not imply an order
was actually placed or a shipment will occur. - Use explicit language
such as "Demo checkout --- no payment will be taken." - Form validation,
error states, back navigation, and success state must work. - If demo
state is stored locally, explain that it is local to the browser and not
a real account.

### Optional: Demo customer account/dashboard

Only implement this if the core website is already polished. It can
demonstrate: - Current subscription status (clearly sample/demo). -
Featured upcoming city. - Previous editions. - A simple
profile/preferences view.

Do not create fake authentication that looks secure but is not. A
clearly labeled local demo is acceptable; do not ask users to create a
real password.

------------------------------------------------------------------------

## 8. Functional requirements

All visible controls must do something meaningful.

### Must work

-   Every navigation link and CTA.
-   Mobile navigation open/close.
-   City search and any filters.
-   City cards and edition detail links.
-   Subscription plan selection.
-   Demo checkout flow and form validation.
-   Confirmation/success screen.
-   Back buttons and breadcrumb links where provided.
-   Any accordions, tabs, modals, or carousels.
-   Footer links (no `#` placeholders or dead destinations).
-   A clear route/page for every internal link.

### Search behavior

Provide a visible search experience on the Cities page. Search should
match city names, states, and relevant keywords. Include a clear button
and a useful no-results message. Search must be keyboard accessible.

### Forms

-   Use proper labels, helpful instructions, and inline validation.
-   Make required fields obvious.
-   Preserve entered non-sensitive demo data when navigating backward if
    appropriate.
-   Announce validation and success feedback accessibly.
-   Do not send data to a nonexistent endpoint.

### Interaction quality

Use subtle hover/focus states, clear selected states, and meaningful
transitions. Do not add controls purely for decoration.

------------------------------------------------------------------------

## 9. UX, accessibility, responsive design, and browser support

The BPA competencies explicitly call for accessibility, responsive
design, UX/UI best practices, and visual appeal across devices and
platforms.

### Accessibility baseline

Target WCAG 2.2 AA practices where practical, and at minimum
implement: - Semantic HTML landmarks and correct heading hierarchy. -
Keyboard-operable navigation, links, forms, and controls. - Visible
focus indicators. - Sufficient color contrast. - Labels and accessible
names for form fields and icon-only controls. - Descriptive alt text for
informative images; empty alt text for decorative imagery. -
Reduced-motion support using `prefers-reduced-motion`. - No information
communicated by color alone. - Logical focus order and sensible focus
handling for dialogs/menus. - Accessible error and success messaging. -
Avoid tiny text and overly small tap targets.

Do not use ARIA where native HTML already provides the correct
semantics.

### Responsive behavior

Although desktop is the primary design focus, mobile must still be
complete and polished. Do not simply shrink the desktop layout.

Test at minimum: - Small phone width (approximately 320--375 px). -
Standard phone width (approximately 390--430 px). - Tablet portrait and
landscape. - Laptop widths. - Large desktop/monitor widths.

The sticker collage must recompose intentionally on mobile: fewer
visible elements, adjusted positions, no horizontal overflow, and clear
headline/CTA hierarchy.

### Cross-browser and platform testing

Test the production build on current versions of: - Chrome - Safari -
Firefox - Edge

The project must be viewable on Windows and Mac platforms as required by
BPA's common specifications. Avoid browser-specific features without
fallbacks.

------------------------------------------------------------------------

## 10. Technical architecture and hosting

### Hosting

Use **GitHub Pages** for the public competition website.

Requirements: - Production deployment must work from the intended GitHub
repository. - Configure the correct base path for a project Pages URL if
applicable. - Use relative paths for images, fonts, and other assets. -
Test direct navigation and refresh on every route. If using a
client-side router, configure a GitHub Pages-compatible fallback or use
a routing approach that works with static hosting. - Do not require a
backend server. - The site should remain usable without third-party
runtime services.

### Technology

Use HTML5, CSS3, and JavaScript. A modern framework such as React is
acceptable if it improves maintainability and does not introduce
needless complexity. Use a clean, documented project structure.

Do not select a framework solely to appear advanced. The final
implementation must be stable, understandable, and demonstrably
functional.

### Code quality

-   Reusable components and consistent naming.
-   Clear separation of content/data from presentation where practical.
-   No invalid markup or avoidable console errors.
-   No broken imports, dead code, or unused dependencies.
-   No hard-coded secrets or API keys.
-   Sensible error handling.
-   Valid metadata and page titles.
-   Organized CSS and responsive design tokens.
-   Avoid unnecessary heavy dependencies.

### Performance

-   Optimize image dimensions and file sizes.
-   Prefer WebP/AVIF where supported with sensible fallbacks.
-   Lazy-load below-the-fold images.
-   Set image width/height or aspect ratio to reduce layout shift.
-   Avoid oversized video backgrounds and heavy animation libraries.
-   Minimize unnecessary JavaScript.
-   Aim for strong Core Web Vitals and good Lighthouse
    performance/accessibility/SEO results.

------------------------------------------------------------------------

## 11. SEO and content quality

SEO is explicitly included in the BPA competencies. Build the site so
its content is discoverable and understandable.

Implement: - Unique, descriptive page titles. - Unique meta
descriptions. - Semantic heading structure. - Descriptive internal link
text. - Descriptive image filenames and alt text. - Canonical URLs where
appropriate. - Open Graph metadata for link previews. - `robots.txt` and
sitemap if appropriate for the GitHub Pages deployment. - Clean,
readable URLs where possible. - Useful, original copy that naturally
includes relevant terms such as curated city box, local products, small
businesses, and monthly subscription box. - Structured data only where
accurate and appropriate; do not add fake ratings, reviews, or business
details.

Do not keyword-stuff. SEO content must remain natural and useful to the
intended audience.

------------------------------------------------------------------------

## 12. Content and editorial standards

### Brand voice

-   Playful, but not childish.
-   Trend-aware, but not dependent on slang that will age quickly.
-   Warm, curious, and conversational.
-   Professional and trustworthy.
-   Concise, specific, and editorial.
-   Avoid generic marketing clichés and exaggerated promises.

### Copywriting

Every page should contain purposeful, complete content. Avoid lorem
ipsum, repeated filler, generic placeholder paragraphs, and unsupported
claims.

Use a consistent vocabulary: - "Monthly edition" - "Featured city" -
"Local makers" - "Inside the box" - "Discover the city" - "Meet the
makers"

Potential headline territory: - "A little piece of somewhere new." -
"Your next city discovery, delivered." - "Meet a new city, one box at a
time."

These are starting points, not mandatory final copy. Choose the
strongest headline and use it consistently.

### Accuracy

Clearly distinguish: - Official BPA requirements. - Marlowby's fictional
business concept. - Proposed sample pricing/product details. - Any real
factual information about cities or businesses.

Do not create fake customer reviews, media coverage, awards, statistics,
or endorsements.

------------------------------------------------------------------------

## 13. Graphic media and asset strategy

Graphic Media Use is worth 60 points and the Above Expectations
description specifically rewards highly creative and original design.
This should be a major focus.

### Asset approach

-   Use high-quality stock photography when it is the best option, as
    preferred by the team.
-   Use properly licensed images and record every source.
-   Supplement stock with original graphic design: cutouts, sticker
    frames, labels, stamps, collage arrangements, typography, maps,
    illustrated details, and custom CSS treatments.
-   Use transparent-background assets for sticker effects where
    practical.
-   Avoid generic stock-photo grids that could belong to any
    subscription company.
-   Do not use unlicensed logos, branded product packaging, or
    copyrighted artwork without permission.

### Consistency

Create a small visual system: - Consistent image corner treatments. -
Consistent sticker outline/shadow style. - Reusable city labels and
edition badges. - Consistent typography scale. - Consistent spacing and
grid. - A controlled accent palette. - Consistent card and button
styles.

### Asset tracking

For every external image, font, icon, sound, or other asset, record: -
Creator/organization. - Asset name or description. - Source URL. -
License/usage terms. - Date accessed. - Pages/components where used.

If an asset's license is unclear, do not use it.

------------------------------------------------------------------------

## 14. Team roles and project management

There are two contestants. Simon is the primary website developer and
will lead the actual website build. The teammate is expected to have a
clear, genuine contribution, even if Simon handles most coding.

Recommended teammate responsibilities: - Research and verify
city/product/business content. - Develop or review maker stories and
editorial copy. - Review UX, accessibility, responsive behavior, and
content accuracy. - Maintain or contribute to asset/source
documentation. - Conduct structured browser/device QA. - Help prepare
the presentation and judges' question responses.

The team should agree on actual task ownership and record it. Do not
claim a person completed work they did not do.

Use an issue/task board or a simple project checklist. Break work into
milestones, assign owners, review changes, and maintain a record of
decisions. This demonstrates the project-management and delegation
competency.

------------------------------------------------------------------------

## 15. Required project documentation and final submission

### In the repository

Maintain: - `README.md` --- project overview, setup, build, deploy, and
demo instructions. - `docs/ASSET-SOURCES.md` --- asset and
license/source log. - `docs/AI-USAGE.md` --- AI tools used, purpose,
dates, and examples of assistance, to support completion of the official
BPA AI Usage and Documentation Form. - `docs/TEAM-ROLES.md` --- actual
roles and contributions. - `docs/QA-CHECKLIST.md` --- browser,
accessibility, responsive, link, and functional test results.

### BPA submission requirements

The BPA technical pre-submit instructions require **one PDF** submitted
to `https://upload.bpa.org`, named:

`WDT-TeamID.pdf`

The PDF must contain: 1. Clickable project URL, including any necessary
login credentials (avoid credentials if the demo needs none). 2. Works
Cited formatted according to the BPA Style & Reference Manual. 3. BPA
Release Form(s). 4. AI Usage and Documentation Form.

National deadline listed in the provided event document: **April 1,
2027, 11:59 p.m. Eastern Time**. Check regional/state deadlines
separately with the advisor or conference administrator.

Other event requirements: - Website must be available on April 1,
2027. - The project must be viewable on Windows and Mac. - Team is
responsible for signed BPA Release Forms for any person whose image or
work is used. - Team must follow BPA Graphic Standards when using BPA's
logo or name. - Only the team captain completes the submission. - No
changes can be made after the national submission deadline. - At NLC, no
internet is provided; the team may provide its own access for
presentation use. Prepare a reliable offline/local fallback or other
presentation contingency, while ensuring the submitted public URL works.

### Presentation constraints

-   Setup: maximum 3 minutes.
-   Presentation: maximum 10 minutes.
-   Judges' questions: maximum 5 minutes.
-   One single-sided laptop, notebook, or tablet; no external displays
    or projection equipment.
-   At least two original team members must be present.
-   Props are optional and are not a basis for scoring.

The presentation should demonstrate the site live, explain the product
and audience, show how the design supports the brand, explain technical
decisions and accessibility, and make both team members' contributions
clear.

------------------------------------------------------------------------

## 16. Definition of done

Do not call the project complete until all of the following are true.

### Content and brand

-   [ ] The website follows the official Marlowby topic.
-   [ ] All six required website elements are present.
-   [ ] The audience and positioning are clear.
-   [ ] Monthly city rotation and box concept are explained.
-   [ ] Subscription pricing is visible and internally consistent.
-   [ ] Featured cities and example boxes are complete.
-   [ ] Local businesses/products have meaningful stories.
-   [ ] About/mission content explains support for local communities.
-   [ ] No lorem ipsum, broken copy, or unsupported factual claims
    remain.

### Design

-   [ ] Hero has a distinctive, well-composed sticker-collage treatment.
-   [ ] Visual system is consistent across all pages.
-   [ ] Typography is readable and hierarchy is clear.
-   [ ] Graphic assets support the city-discovery theme.
-   [ ] Stock imagery is curated and properly sourced.
-   [ ] Desktop and mobile layouts are intentional and polished.
-   [ ] Motion is restrained and respects reduced-motion preferences.

### Functionality

-   [ ] All navigation and CTA links work.
-   [ ] City search works and has empty/no-results states.
-   [ ] City and box detail pages work.
-   [ ] Subscription selection works.
-   [ ] Demo checkout validates and completes.
-   [ ] Demo disclaimer is clear.
-   [ ] No real payment or sensitive data is collected.
-   [ ] All interactive elements have keyboard and focus support.
-   [ ] No dead buttons or placeholder links remain.

### Technical and accessibility

-   [ ] Production build succeeds.
-   [ ] GitHub Pages deployment works.
-   [ ] Direct page refresh/navigation works.
-   [ ] No horizontal overflow at tested widths.
-   [ ] Tested in Chrome, Safari, Firefox, and Edge.
-   [ ] Tested on Windows and Mac where available.
-   [ ] Semantic HTML and heading structure are correct.
-   [ ] Keyboard navigation works.
-   [ ] Focus indicators are visible.
-   [ ] Contrast and image alternatives are checked.
-   [ ] Reduced motion is supported.
-   [ ] Images are optimized.
-   [ ] No avoidable console errors or broken assets.
-   [ ] SEO titles, descriptions, metadata, and sitemap/robots
    configuration are checked.
-   [ ] Grammar and spelling have been proofread.

### Competition readiness

-   [ ] Asset/source log is complete.
-   [ ] AI usage is documented and official form can be completed.
-   [ ] Team roles reflect actual work.
-   [ ] Works Cited is prepared in BPA's required format.
-   [ ] Release forms are collected where required.
-   [ ] Final PDF is prepared with the correct filename and all required
    contents.
-   [ ] Presentation has been rehearsed to fit within 10 minutes.
-   [ ] Both members can explain the project and answer questions.
-   [ ] A no-internet presentation contingency has been tested.

------------------------------------------------------------------------

## 17. Suggested implementation milestones

1.  **Repository and technical foundation** --- inspect repo,
    choose/confirm stack, configure GitHub Pages, establish design
    tokens and structure.
2.  **Brand foundation** --- wordmark treatment, typography, color
    system, buttons, cards, sticker/collage visual language.
3.  **Homepage** --- complete hero and all primary homepage sections.
4.  **Core content pages** --- How It Works, This Month's Box, Cities,
    Our Story.
5.  **Functional subscription experience** --- plan selection, demo
    checkout, validation, confirmation.
6.  **Search and interaction polish** --- city search, navigation,
    responsive menu, interactive states.
7.  **Accessibility, SEO, and performance** --- audit and remediate.
8.  **Cross-browser QA and content review** --- test every route and
    control; verify sources and spelling.
9.  **Competition documentation** --- roles, source log, AI
    documentation, Works Cited, release forms.
10. **Presentation readiness** --- prepare demonstration path, rehearse,
    and test contingency.

At every milestone, compare the result against the BPA scoring rubric
rather than relying only on personal design preference.

------------------------------------------------------------------------

## 18. Final direction

Marlowby should look and feel like a real, contemporary consumer brand
that happens to be entering the market with a clever subscription
concept.

The most important creative signature is the **playful sticker-collage
hero**: colorful photographic cutouts, layered city objects, product
imagery, expressive typography, and a sense of discovery. Pair that
expressive opening with clean editorial layouts, thoughtful product
storytelling, clear subscription information, and a reliable user
experience.

The most important strategic priorities are:

1.  Meet every official BPA requirement.
2.  Make the brand memorable and the visual execution distinctive.
3.  Make the product and monthly experience immediately understandable.
4.  Give local makers and city culture meaningful attention.
5.  Ensure every important interaction works.
6.  Demonstrate accessibility, responsiveness, SEO, technical quality,
    and cross-browser compatibility.
7.  Keep the project explainable, properly documented, and ready for
    judging.

**Build for the Above Expectations column in every category. Do not
sacrifice clarity, accuracy, accessibility, or reliability to make the
site look flashy.**
