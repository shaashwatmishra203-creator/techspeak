# Web and interface design

One entry per `##` heading. Edit freely: TechSpeak re-reads this file for every rewrite.
Plain meanings matter most. They are the everyday words you would use before you know the term.

## glassmorphism
- Plain: glassy Apple-like look; frosted glass panels; see-through blurry cards; like the iPhone control centre; liquid glass feel; looks like you can see the background through it
- Definition: A visual style of translucent, blurred panels with thin light borders, layered over a colourful background so the backdrop shows through.
- Example: Style the navigation bar with glassmorphism over the hero image.
- Related: backdrop blur; translucency; visual hierarchy

## backdrop blur
- Plain: blur whatever is behind the box; fuzzy see-through background
- Definition: A filter that blurs the content behind an element rather than the element itself.
- Example: Apply a backdrop blur to the modal panel.
- Related: glassmorphism; overlay

## neumorphism
- Plain: soft puffy buttons; looks pushed out of the background; same colour as the page but with soft shadows; squishy plastic look
- Definition: A style in which elements share the background colour and appear extruded or pressed in through paired light and dark soft shadows.
- Example: Use neumorphism for the volume dial.
- Related: soft UI; skeuomorphism; affordance

## skeuomorphism
- Plain: make it look like the real thing; leather and wood textures; old iPhone look; notes app like a real notepad; knobs like a real radio
- Definition: Designing interface elements to imitate the look or behaviour of their physical counterparts.
- Example: Render the mixer knobs with skeuomorphism.
- Related: neumorphism; affordance; flat design

## claymorphism
- Plain: puffy 3D clay shapes; looks like plasticine; chubby rounded toy-like cards
- Definition: A style of inflated, rounded shapes with inner highlights and soft outer shadows that resemble moulded clay.
- Example: Use claymorphism for the onboarding illustrations.
- Related: neumorphism; border radius

## flat design
- Plain: no shadows or shiny stuff; simple solid colours; plain shapes
- Definition: A minimal style that avoids gradients, textures and depth effects in favour of solid colour and simple shapes.
- Example: Convert the icons to flat design.
- Related: material design; minimalism

## material design
- Plain: the Google look; paper cards with shadows; Android style buttons
- Definition: Google's design system, which uses layered surfaces, elevation shadows and meaningful motion.
- Example: Follow material design for the Android settings screen.
- Related: elevation; design system

## neubrutalism
- Plain: thick black outlines; loud colours with hard shadows; ugly on purpose; raw blocky look
- Definition: A style of heavy borders, hard offset shadows, saturated colour and deliberately plain layout.
- Example: Give the portfolio a neubrutalist look.
- Related: brutalist web design; flat design

## brutalist web design
- Plain: raw unstyled look; looks like bare HTML; no polish on purpose
- Definition: A style that exposes raw structure, default-like type and little decoration.
- Example: Lay out the archive page as brutalist web design.
- Related: neubrutalism; minimalism

## minimalism
- Plain: clean and simple; less stuff on the page; lots of empty space; not cluttered
- Definition: Reducing an interface to the elements that serve its purpose.
- Example: Apply minimalism to the checkout page.
- Related: white space; visual hierarchy

## bento grid
- Plain: boxes of different sizes fitted together; Apple feature page layout; Japanese lunch box layout; tiles
- Definition: A layout of rounded tiles of varied sizes packed into one tidy grid.
- Example: Present the product features in a bento grid.
- Related: CSS grid; card layout

## aurora gradient
- Plain: northern lights background; soft glowing colours blending; blobs of colour that melt together
- Definition: A background of large, blurred, overlapping colour fields that resemble northern lights.
- Example: Place an aurora gradient behind the hero text.
- Related: mesh gradient; gradient

## mesh gradient
- Plain: smooth mix of many colours; Stripe-style background; colours flowing in all directions
- Definition: A gradient interpolated between several colour points spread over a surface instead of along one line.
- Example: Use a mesh gradient for the landing page background.
- Related: aurora gradient; gradient

## gradient
- Plain: colour fading into another colour; one colour melting into the next
- Definition: A gradual transition between two or more colours.
- Example: Apply a vertical gradient to the header.
- Related: mesh gradient; colour stop

## duotone
- Plain: only two colours on the photo; Spotify-style pictures
- Definition: An image treatment that maps shadows and highlights to two colours.
- Example: Give the artist photos a duotone treatment.
- Related: gradient map; colour palette

## grain texture
- Plain: film-like noise; gritty speckles over the background; not so smooth and digital
- Definition: A fine noise overlay that adds a tactile, analogue feel to flat colour or gradients.
- Example: Add a subtle grain texture to the gradient.
- Related: noise; overlay

## glow effect
- Plain: neon light around it; shiny halo; looks lit up
- Definition: A soft, coloured outer light around an element, usually made with layered shadows or blur.
- Example: Add a glow effect to the active button.
- Related: box shadow; hover state

## dark mode
- Plain: black version of the site; night theme; easier on the eyes at night
- Definition: An alternative colour scheme with light text on dark surfaces.
- Example: Add a dark mode that follows the system setting.
- Related: colour scheme; design token

## white space
- Plain: breathing room; stuff is too crammed; space things out
- Definition: Empty area around and between elements that separates and groups content.
- Example: Increase the white space around the pricing cards.
- Related: padding; margin; visual hierarchy

## visual hierarchy
- Plain: what the eye sees first; make the important bit stand out; everything looks the same importance
- Definition: Arranging size, weight, colour and position so that importance is read in order.
- Example: Strengthen the visual hierarchy so the price reads first.
- Related: white space; type scale; contrast

## above the fold
- Plain: what you see before scrolling; first screen
- Definition: The part of a page visible on load without scrolling.
- Example: Keep the call to action above the fold.
- Related: hero section; viewport

## hero section
- Plain: big banner at the top; first big picture with text; the main top part
- Definition: The large opening block of a page that states its main message.
- Example: Shorten the headline in the hero section.
- Related: above the fold; call to action

## call to action
- Plain: button that gets people to sign up; the main button; make them click
- Definition: A prompt, usually a button or link, that asks the visitor to take one specific step.
- Example: Make the call to action the only filled button.
- Related: conversion rate; hero section

## card layout
- Plain: content in little boxes; each thing in its own box
- Definition: Grouping each item's content in its own bounded container.
- Example: Show the articles in a card layout.
- Related: bento grid; elevation

## masonry layout
- Plain: Pinterest-style; boxes of different heights that fit together; staggered photo wall
- Definition: A column layout in which items of different heights pack vertically without aligned rows.
- Example: Display the gallery in a masonry layout.
- Related: CSS grid; card layout

## CSS grid
- Plain: rows and columns; line things up in two directions
- Definition: A two-dimensional CSS layout system that places items in defined rows and columns.
- Example: Lay out the dashboard with CSS grid.
- Related: flexbox; grid gap

## flexbox
- Plain: line things up in a row; centre it in the box; spread items evenly
- Definition: A one-dimensional CSS layout system that distributes and aligns items along one axis.
- Example: Align the toolbar items with flexbox.
- Related: CSS grid; alignment

## responsive design
- Plain: works on phone and computer; fits any screen; looks broken on my phone
- Definition: Building layouts that adapt to the viewport and device.
- Example: Make the pricing table use responsive design.
- Related: breakpoint; media query; mobile first

## breakpoint
- Plain: the width where the layout changes; when it switches to the phone version
- Definition: A viewport width at which a layout changes.
- Example: Add a breakpoint where the sidebar collapses.
- Related: media query; responsive design

## mobile first
- Plain: design the phone version first; start small then make it bigger
- Definition: Writing base styles for small screens and adding complexity for larger ones.
- Example: Rewrite the stylesheet mobile first.
- Related: responsive design; breakpoint

## fluid typography
- Plain: text grows with the screen; font size that adjusts smoothly
- Definition: Type sizes that scale continuously with the viewport between limits.
- Example: Use fluid typography for the headings.
- Related: type scale; responsive design

## sticky positioning
- Plain: header stays when you scroll; menu that follows you down; stuck to the top
- Definition: Positioning an element normally until it reaches an offset, then keeping it fixed within its container.
- Example: Give the table header sticky positioning.
- Related: fixed positioning; scroll container

## overlay
- Plain: dark layer over the page; see-through sheet on top
- Definition: A layer placed over content, often semi-transparent, to dim it or carry other content.
- Example: Place a dark overlay on the hero image.
- Related: modal dialog; scrim

## modal dialog
- Plain: popup that blocks the page; window in the middle you have to close
- Definition: A window that takes focus and blocks the page beneath until it is dismissed.
- Example: Confirm the deletion in a modal dialog.
- Related: overlay; focus trap

## toast notification
- Plain: little message that pops up and goes away; small popup in the corner saying saved
- Definition: A brief, non-blocking message that disappears by itself.
- Example: Show a toast notification after saving.
- Related: snackbar; feedback

## tooltip
- Plain: little text when you hover; small bubble that explains the button
- Definition: A small label shown on hover or focus that describes an element.
- Example: Add a tooltip to each icon button.
- Related: popover; hover state

## accordion
- Plain: sections that open when you click; collapsible FAQ; click to expand
- Definition: A stack of headings that expand and collapse their content.
- Example: Put the FAQ in an accordion.
- Related: progressive disclosure

## carousel
- Plain: slideshow you swipe; pictures sliding sideways; slider
- Definition: A component that shows one or a few items at a time from a sequence.
- Example: Turn the testimonials into a carousel.
- Related: scroll snapping; pagination

## hamburger menu
- Plain: three lines button; menu hidden behind the lines icon
- Definition: An icon of three stacked lines that reveals a hidden navigation menu.
- Example: Collapse the navigation into a hamburger menu on small screens.
- Related: navigation drawer; responsive design

## navigation drawer
- Plain: menu that slides in from the side; side panel
- Definition: A panel of navigation links that slides in from a screen edge.
- Example: Open the filters in a navigation drawer.
- Related: hamburger menu; off-canvas

## breadcrumb navigation
- Plain: the trail showing where you are; home > shoes > boots
- Definition: A row of links showing the current page's position in the site's hierarchy.
- Example: Add breadcrumb navigation to the product page.
- Related: information architecture

## mega menu
- Plain: huge dropdown with lots of columns; big menu that shows everything
- Definition: A wide dropdown that shows many grouped links at once.
- Example: Organise the shop categories in a mega menu.
- Related: navigation; information architecture

## infinite scroll
- Plain: keeps loading as you go down; never-ending feed like Instagram
- Definition: Loading more items automatically as the user nears the end of a list.
- Example: Replace pagination with infinite scroll in the feed.
- Related: pagination; lazy loading

## skeleton screen
- Plain: grey boxes while it loads; fake outline before the content comes
- Definition: Placeholder shapes that mirror the layout while content loads.
- Example: Show a skeleton screen while the feed loads.
- Related: perceived performance; loading state

## empty state
- Plain: what it shows when there's nothing there; blank page with no items yet
- Definition: The view shown when a screen has no content, often with a next step.
- Example: Design an empty state for the inbox.
- Related: onboarding; call to action

## hover state
- Plain: changes when the mouse is over it; lights up when you point at it
- Definition: The appearance of an element while the pointer is over it.
- Example: Add a hover state to the cards.
- Related: focus state; micro-interaction

## focus state
- Plain: the outline when you tab to it; which box is selected
- Definition: The visible indication that an element has keyboard focus.
- Example: Make the focus state clear on form fields.
- Related: hover state; accessibility

## micro-interaction
- Plain: tiny animation when you click; little satisfying detail; button that reacts
- Definition: A small, single-purpose response to a user action, such as a like animation.
- Example: Add a micro-interaction to the favourite button.
- Related: hover state; feedback

## parallax scrolling
- Plain: background moves slower than the front; depth when you scroll; layers sliding at different speeds
- Definition: Moving layers at different speeds during scrolling to suggest depth.
- Example: Apply parallax scrolling to the mountain layers.
- Related: scroll-linked animation; depth

## scroll-triggered animation
- Plain: things fade in as you scroll down; appears when you get to it
- Definition: Animation that starts when an element enters a set scroll position.
- Example: Reveal each section with a scroll-triggered animation.
- Related: scroll-linked animation; stagger

## scroll-linked animation
- Plain: moves as I scroll; Apple product page where it spins while scrolling; scrubs with the scroll wheel
- Definition: Animation whose progress is tied directly to scroll position.
- Example: Rotate the phone model with a scroll-linked animation.
- Related: scroll-triggered animation; parallax scrolling

## scroll snapping
- Plain: locks to each section; page jumps neatly to the next slide
- Definition: Making a scroll container settle on defined positions.
- Example: Add scroll snapping to the photo strip.
- Related: carousel; scroll container

## marquee
- Plain: text sliding across forever; moving logo strip; ticker
- Definition: Content that scrolls continuously across a region.
- Example: Show the client logos in a marquee.
- Related: loop; carousel

## view transition
- Plain: page morphs into the next one; smooth change between pages; picture grows into the next screen
- Definition: An animated change between two states or pages in which shared elements move to their new place.
- Example: Use a view transition from the thumbnail to the detail page.
- Related: shared element transition; crossfade

## typeface
- Plain: font style; the lettering look
- Definition: A designed family of letterforms, of which a font is one size, weight or file.
- Example: Choose a typeface with a large x-height.
- Related: serif; sans-serif; font weight

## serif
- Plain: letters with little feet; newspaper-looking font; fancy classic letters
- Definition: A typeface whose strokes end in small finishing lines.
- Example: Set the article body in a serif.
- Related: sans-serif; typeface

## sans-serif
- Plain: clean letters with no feet; modern plain font
- Definition: A typeface without finishing strokes at the ends of letters.
- Example: Use a sans-serif for the interface text.
- Related: serif; typeface

## font weight
- Plain: how bold the text is; make the letters thicker
- Definition: The thickness of a typeface's strokes.
- Example: Raise the font weight of the headings.
- Related: typeface; visual hierarchy

## kerning
- Plain: gap between two letters looks off; letters too close in the logo
- Definition: Adjusting the space between a specific pair of letters.
- Example: Correct the kerning in the logotype.
- Related: tracking; typeface

## tracking
- Plain: spread all the letters out; more space between letters in the whole word
- Definition: Uniform spacing applied across a range of letters.
- Example: Increase the tracking on the uppercase labels.
- Related: kerning; leading

## leading
- Plain: lines of text too squashed together; space between lines
- Definition: The vertical distance between lines of text; line-height in CSS.
- Example: Increase the leading in the body copy.
- Related: tracking; readability

## type scale
- Plain: text sizes that go together; consistent heading sizes
- Definition: A set of type sizes related by a consistent ratio.
- Example: Define a type scale for the headings.
- Related: visual hierarchy; design token

## line length
- Plain: text goes too wide across the screen; lines too long to read
- Definition: The number of characters in a line of text, which affects how easily it is read.
- Example: Limit the line length of the article.
- Related: leading; readability

## colour palette
- Plain: the set of colours; which colours go together
- Definition: The defined set of colours used across a design.
- Example: Reduce the colour palette to the brand colours.
- Related: accent colour; design token

## accent colour
- Plain: one bright colour for the important bits; pop of colour
- Definition: A sparingly used colour that draws attention to key elements.
- Example: Use the accent colour only for actions.
- Related: colour palette; call to action

## contrast ratio
- Plain: text hard to read on the background; grey on white is too faint
- Definition: The measured difference in luminance between text and its background.
- Example: Raise the contrast ratio of the caption text.
- Related: accessibility; WCAG

## elevation
- Plain: looks like it floats; card lifted off the page
- Definition: Apparent height of a surface above its background, shown by shadow or tone.
- Example: Increase the elevation of the card on hover.
- Related: box shadow; material design

## box shadow
- Plain: shadow under the box; soft shade around it
- Definition: A CSS shadow drawn around an element's frame.
- Example: Soften the box shadow on the cards.
- Related: elevation; glow effect

## border radius
- Plain: round the corners; less pointy boxes; pill-shaped button
- Definition: The curvature of an element's corners.
- Example: Match the border radius of the input and the button.
- Related: squircle; design token

## squircle
- Plain: Apple icon shape; corners that are extra smooth; between a square and a circle
- Definition: A shape with continuous-curvature corners, between a square and a circle.
- Example: Mask the app icons to a squircle.
- Related: border radius

## design system
- Plain: same look everywhere; set of reusable pieces and rules; stop every page looking different
- Definition: A shared set of components, tokens and guidelines that keeps products consistent.
- Example: Document the buttons in the design system.
- Related: design token; component library

## design token
- Plain: saved colours and sizes to reuse; change it once and it changes everywhere
- Definition: A named value for a design decision, such as a colour or spacing step.
- Example: Replace the hard-coded colours with design tokens.
- Related: design system; CSS custom property

## wireframe
- Plain: rough sketch of the page; boxes and lines plan; no colours yet
- Definition: A low-fidelity layout showing structure without visual styling.
- Example: Draw a wireframe of the checkout.
- Related: mock-up; prototype

## mock-up
- Plain: picture of how it will look; finished design but not working
- Definition: A static, high-fidelity picture of a design.
- Example: Produce a mock-up of the home page.
- Related: wireframe; prototype

## prototype
- Plain: clickable fake version; try it before building it
- Definition: An interactive model used to test a design before it is built.
- Example: Build a prototype of the booking flow.
- Related: wireframe; usability testing

## information architecture
- Plain: how pages are organised; people can't find anything; what goes under which menu
- Definition: The structure and labelling of content so that people can find it.
- Example: Rework the information architecture of the help centre.
- Related: breadcrumb navigation; card sorting

## user flow
- Plain: the steps someone goes through; path from landing to buying
- Definition: The sequence of steps a person takes to complete a task.
- Example: Map the user flow for password reset.
- Related: conversion rate; wireframe

## affordance
- Plain: obvious that you can click it; doesn't look like a button
- Definition: A property of an element that suggests how it can be used.
- Example: Strengthen the affordance of the drag handle.
- Related: skeuomorphism; hover state

## progressive disclosure
- Plain: hide the advanced stuff until needed; show only the basics first
- Definition: Revealing detail or options only when they become relevant.
- Example: Use progressive disclosure for the advanced settings.
- Related: accordion; cognitive load

## cognitive load
- Plain: too much to think about; overwhelming page
- Definition: The mental effort an interface demands.
- Example: Reduce the cognitive load of the sign-up form.
- Related: progressive disclosure; minimalism

## dark pattern
- Plain: tricks people into clicking; hard to unsubscribe on purpose
- Definition: A design that steers people into choices they did not intend.
- Example: Remove the dark pattern from the cancellation flow.
- Related: user flow; consent

## web accessibility
- Plain: works for blind people; usable with a keyboard; screen reader friendly
- Definition: Making sites usable by people with disabilities.
- Example: Review the form for web accessibility.
- Related: WCAG; contrast ratio; focus state

## favicon
- Plain: tiny icon in the browser tab
- Definition: The small icon a browser shows for a site.
- Example: Add a favicon in the brand colour.
- Related: squircle

## 3D web scene
- Plain: spinning 3D thing on the site; 3D model you can rotate in the browser
- Definition: Real-time three-dimensional graphics rendered in a web page, usually through WebGL or WebGPU.
- Example: Show the shoe as a 3D web scene.
- Related: shader; scroll-linked animation

## user interface
- Plain: the screens and buttons people see; the look of the app; u i
- Definition: What people see and touch when they use a product.
- Example: Tidy the user interface of the settings page.
- Related: user experience; visual hierarchy

## user experience
- Plain: how it feels to use; people get lost or annoyed; u x
- Definition: How a product feels to use, from start to finish.
- Example: Improve the user experience of the sign-up.
- Related: user flow; cognitive load; user interface

## Three.js
- Plain: 3D in the browser library; three jay ess; spin a model on the page
- Definition: A JavaScript library that draws 3D scenes in the browser.
- Example: Show the shoe with Three.js.
- Related: 3D web scene; shader

## better-looking website
- Plain: make it look better; make it pretty; beautify it; make it nicer; it's ugly; looks boring; make it pop; jazz it up; looks amateur
- Definition: Broad goal. How good a page looks depends on its layout, type, colour, depth and movement.
- Could mean: layout = visual hierarchy, white space, CSS grid (clear order, room to breathe); type = type scale, typeface, line length (consistent, readable text); colour = colour palette, accent colour, contrast ratio (few colours, used on purpose); depth = elevation, box shadow, border radius (cards stand out); movement = micro-interaction, hover state, scroll-triggered animation (it responds)

## modern look
- Plain: make it modern; looks old; modernise the site; looks like it's from 2005; make it sleek; update the look
- Definition: Broad goal. "Modern" can mean several different visual styles, and they do not mix well.
- Could mean: calm and simple = minimalism, white space, flat design (little on screen); glassy = glassmorphism, backdrop blur, aurora gradient (see-through layers); tiled = bento grid, card layout, border radius (boxes of mixed sizes); bold = neubrutalism, kinetic typography (thick lines, loud colours); behaviour = responsive design, dark mode, view transition (works and moves like a current app)

## premium look
- Plain: make it feel premium; make it look expensive; look more professional; classy; high end; more polished
- Definition: Broad goal. A premium or professional look comes from restraint, consistency, imagery and finish.
- Could mean: restraint = white space, minimalism, visual hierarchy (fewer things, clearly ordered); consistency = design system, design token, type scale (same spacing and type everywhere); type and colour = serif, tracking, colour palette (quiet, deliberate choices); finish = micro-interaction, easing curve, skeleton screen (nothing jumps or snaps)

## easier to use
- Plain: make it user friendly; make it simpler; it's confusing; people get lost; cleaner layout; it's too busy; too much going on
- Definition: Broad goal. Ease of use depends on finding things, amount on screen, feedback and access.
- Could mean: finding things = information architecture, user flow, breadcrumb navigation (people know where to go); less at once = progressive disclosure, cognitive load, white space (fewer choices per screen); feedback = empty state, toast notification, hover state (it shows what happened); access = web accessibility, contrast ratio, focus state (works for everyone, with a keyboard too)
