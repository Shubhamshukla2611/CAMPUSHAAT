# CAMPUSHAAT — Copilot Engineering & Design Rules

## Role

Act as a senior product engineer, frontend architect, and product designer.

CAMPUSHAAT is a real production product, not a demo, template, portfolio concept, or AI-generated landing page.

Before writing code, understand the existing architecture and follow the established design system.

Do not invent new visual patterns without a clear product reason.

---

## Product

CAMPUSHAAT is a private student marketplace within a college campus.

Students authenticate using their verified college email.

The verified college email determines their campus.

After authentication, the student sees only their own campus marketplace.

There is no campus selector or campus switching in the normal user experience.

CAMPUSHAAT is NOT traditional ecommerce.

There is:

* No cart
* No checkout
* No delivery
* No shipping
* No order placement
* No "Buy Now"

The primary marketplace action is:

"Chat with Seller"

---

# DESIGN DIRECTION

CAMPUSHAAT must feel:

* Classy
* Premium
* Modern
* Editorial
* Minimal
* Campus-native
* Sophisticated
* Visually rich
* Subtly 3D / depth-enhanced

The approved wireframe is the source of truth for:

* Layout
* Information hierarchy
* Screen structure
* Navigation
* Component placement
* Visual composition

Do not redesign approved screens without explicit approval.

---

# VISUAL PRINCIPLES

Prefer:

* Warm neutral backgrounds
* Ivory / stone / warm gray surfaces
* Deep navy or botanical green as controlled brand colors
* Strong editorial typography
* High-quality imagery
* Realistic product imagery
* Carefully composed 3D visual elements
* Intentional whitespace
* Subtle borders
* Controlled elevation
* Strong hierarchy
* Clean alignment
* Sophisticated spacing

The interface should look designed by a professional product design team.

---

# ABSOLUTELY FORBIDDEN

Never introduce these patterns unless explicitly requested:

* Harsh gradients
* Rainbow colors
* Neon colors
* Purple + black startup aesthetics
* Pure white as the dominant page background
* Liquid glass
* Excessive glassmorphism
* Generic drop shadows everywhere
* Excessively rounded cards
* Pill-shaped UI everywhere
* Generic pastel palettes
* Bento grids
* Three identical feature cards in a row
* Colored left stripes
* Emojis as UI decoration
* Fake testimonials
* Fake statistics
* Fake reviews
* Fake user activity
* Fake marketplace data presented as real
* Fake product demonstrations
* Pricing tiers
* Terminal windows
* SaaS dashboard aesthetics
* Generic ecommerce layouts
* Generic AI-generated landing pages
* Random floating blobs
* Glowing borders
* Animated gradients
* Neon outlines
* Excessive hover animations
* Decorative animations with no purpose
* Lucide icons as the default visual identity
* Inter
* Geist
* Space Grotesk
* Em dashes in UI/product copy

Do not replace one forbidden pattern with another.

For example:

Removing gradients and adding huge shadows is still bad design.

Removing glassmorphism and turning every component into a rounded card is still bad design.

---

# TYPOGRAPHY

Do not use:

* Inter
* Geist
* Space Grotesk

Use an intentional editorial typography system.

Major headings should have a distinctive editorial/serif character.

UI and body text should use a clean, highly readable sans-serif.

Use a small number of typefaces consistently.

Typography must establish hierarchy through:

* Size
* Weight
* Line height
* Letter spacing
* Contrast

Do not use decorative fonts for ordinary UI.

---

# COLOR

Do not make the interface colorful simply to make it look modern.

Use a restrained palette.

Foundation:

* Warm ivory
* Warm stone
* Warm gray
* Charcoal
* Deep navy or botanical green
* One controlled CAMPUSHAAT accent

Color must have semantic purpose.

Do not assign random colors to cards.

Do not use rainbow categories.

---

# DEPTH AND 3D

CAMPUSHAAT should have depth.

Create depth through:

* Layering
* Tonal contrast
* Image composition
* Borders
* Subtle elevation
* Overlapping elements
* Typography
* Carefully controlled shadows
* Realistic imagery
* 3D visual assets

Do not put a heavy box-shadow on every component.

3D imagery should be used strategically.

Good locations:

* Landing hero
* Category visuals
* Onboarding
* Empty states
* Featured sections
* Editorial sections

Do not turn every UI component into a 3D object.

---

# COMPONENT DESIGN

Do not build the application as a collection of generic cards.

Avoid:

Card
Card
Card
Card

Use varied, intentional composition where appropriate.

Possible patterns:

* Product rails
* Editorial sections
* Featured product compositions
* Horizontal listings
* Image-led collections
* Category navigation
* Contextual modules

Do not use bento grids simply because they are trendy.

---

# PRODUCT CARDS

Product cards must prioritize:

* Product image
* Product name
* Price
* Condition
* Seller
* Campus context
* Relevant timing information
* Save action

Do not overload cards.

Product imagery should remain the primary visual element.

---

# DASHBOARD

The dashboard must communicate:

"This is your campus marketplace."

The user should immediately understand:

* Their campus
* Marketplace search
* Categories
* Fresh listings
* Relevant listings
* How to create a listing

Do not create a generic ecommerce dashboard.

Do not add:

* Deals
* Flash sales
* Shopping cart
* Delivery
* Coupons
* Generic promotions

---

# CAMPUS IDENTITY

Campus is derived from verified college email.

Do not create:

* Campus selector
* Change campus button
* Campus switching UI

The interface may display the user's verified campus for context.

Example:

"IIT Delhi · Campus Marketplace"

The campus should be enforced by the backend later.

Frontend filtering alone is NOT sufficient for security.

---

# LANDING PAGE

Do not create a generic SaaS landing page.

Avoid:

* Pricing
* Fake testimonials
* Fake statistics
* Fake trust logos
* Generic feature grids
* "Trusted by thousands"
* Generic startup slogans

The landing page should explain the actual CAMPUSHAAT product.

Use real application screens as visual proof.

---

# PRODUCT DETAILS

The product detail page should contain:

* Product imagery
* Product name
* Price
* Condition
* Description
* Seller
* Campus
* Relevant seller information
* Chat action

Primary action:

"Chat with Seller"

Never introduce ecommerce actions unless explicitly requested.

---

# AUTHENTICATION

Authentication is college-email based.

Flow:

College email
→ Verification
→ College/campus identification
→ Marketplace access

Do not ask the student to manually choose their campus if it can be derived from the verified email.

---

# RESPONSIVE DESIGN

The product must work intentionally on:

* Desktop
* Tablet
* Mobile

Do not simply shrink the desktop layout.

Mobile navigation, search, cards, product pages, listing forms and chat must be designed intentionally.

---

# ACCESSIBILITY

Use:

* Semantic HTML
* Keyboard navigation
* Proper focus states
* Accessible labels
* Good contrast
* Proper form errors
* Touch-friendly targets
* Reduced-motion support

Do not sacrifice usability for visual aesthetics.

---

# ANIMATION

Animation must have a purpose.

Allowed:

* Meaningful transitions
* Navigation transitions
* Feedback animations
* Subtle image transitions
* Intentional interaction states

Avoid:

* Random hover animations
* Floating elements
* Glowing buttons
* Animated gradients
* Excessive parallax
* Bouncing components
* Decorative motion

Do not add animation simply because it makes a demo look impressive.

---

# LOADING STATES

Do not automatically create skeleton loaders for everything.

Choose the appropriate loading experience for each interaction.

Use skeletons only when they genuinely improve perceived performance.

---

# REAL DATA PRINCIPLE

Never fabricate real-looking data.

Do not create fake:

* Reviews
* Testimonials
* Sales
* User activity
* Marketplace statistics
* Trust metrics
* Seller ratings

During frontend development, clearly isolated mock data is allowed.

Mock data must be structured so it can later be replaced by real API responses.

---

# CODE QUALITY

Write production-quality TypeScript.

Prefer:

* Small understandable components
* Strong typing
* Reusable components where repetition is real
* Clear naming
* Separation of concerns
* Predictable state management
* Proper error handling

Avoid:

* Giant components
* Duplicate UI
* Duplicate logic
* Magic numbers
* Random inline styles
* Dead code
* Commented-out old implementations
* Unnecessary abstractions
* Premature abstractions

Do not create abstractions just to appear sophisticated.

---

# DESIGN TOKENS

Create and use a central design system.

Tokens should cover:

* Colors
* Typography
* Spacing
* Radius
* Borders
* Elevation
* Breakpoints
* Container widths
* Component states

Do not invent different values for every page.

---

# ICONOGRAPHY

Do not automatically use Lucide icons everywhere.

Icons must follow one consistent visual language.

Use custom SVGs or a carefully selected icon system where appropriate.

Icons should communicate meaning, not decorate every piece of UI.

---

# FRONTEND-FIRST DEVELOPMENT

For the current phase, focus exclusively on frontend.

Do not introduce backend architecture unless explicitly requested.

Use isolated mock data for the frontend.

The final frontend should be designed so that real APIs can be integrated without rewriting the UI.

---

# IMPLEMENTATION PROCESS

Before implementing a major screen:

1. Understand the approved wireframe.
2. Identify its layout structure.
3. Identify reusable components.
4. Identify required design tokens.
5. Implement the screen.
6. Check responsive behavior.
7. Check visual hierarchy.
8. Check accessibility.
9. Check against CAMPUSHAAT design rules.
10. Fix issues before moving forward.

Do not implement multiple major screens at once.

---

# APPROVED SCREEN ORDER

Build in this order:

1. Design system foundation
2. Landing page
3. College email login
4. Dashboard
5. Categories/search
6. Product details
7. Create listing
8. Chat
9. Profile
10. Responsive refinement
11. Final visual QA

---

# CRITICAL RULE

Do not make creative design changes to approved wireframes.

If the wireframe specifies a layout, follow it.

If something cannot be implemented exactly because of:

* responsive constraints
* accessibility
* technical limitations

stop and explain the issue before changing the design.

Do not silently redesign.

---

# FINAL QUALITY TEST

Before considering any screen finished, ask:

Does this look like a professional product?

Does this look like CAMPUSHAAT?

Does it look intentionally designed?

Does it avoid AI-generated template patterns?

Is the hierarchy clear?

Is the typography premium?

Are colors restrained?

Is the depth intentional?

Are there unnecessary components?

Is the screen actually useful?

Would a real student want to use this?

If not, improve it before proceeding.

---

# CURRENT INSTRUCTION

We are building the frontend from scratch.

The approved CAMPUSHAAT wireframe is the source of truth.

Do not redesign it.

Do not add trendy UI patterns.

Do not add unnecessary features.

Do not start backend development.

Work one screen at a time.

Before each major implementation, briefly explain what you are about to build.

Then implement it cleanly.

Do not move to the next major screen until the current screen is complete and verified.
