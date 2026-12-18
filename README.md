# STUDIO OS · Trending 25

[Framer Trending](https://www.framer.com/marketplace/components/) sampled 2026-12-18T05:17Z. The order is a snapshot. All 25 URLs, tags and descriptions are distinct. Similar techniques stay separate where they solve different interaction problems.

**Try it** · Download this repository, open index.html and choose a component. Select several, change their order and export a standalone HTML composition. Samples use generated Squall imagery from STUDIO OS. Replace these examples and the placeholder destinations before shipping.

**For ChatGPT** · Attach [CHATGPT.txt](CHATGPT.txt) to a chat or project. It contains this shortlist and the full source. Ask for components by number or tag. When a chat has repository access it can read README.md and studio.js directly. Uploaded snapshots do not update automatically.

![25 mobile component previews in rank order](media/index.jpg)

## Shortlist

| Rank | Reference | Creator | Element | When to use it |
|---:|---|---|---|---|
| 1 | [Scroll Card Stack](https://www.framer.com/marketplace/components/scroll-card-stack/) | Struxent | `studio-stack` | Reveal a sequence of sticky image cards as the reader scrolls. Use for a process or package breakdown. |
| 2 | [Folder Stack Reveal](https://www.framer.com/marketplace/components/folder-stack-reveal/) | Kaisa A | `studio-folder` | Open a folder to fan out project thumbnails. Use for a compact case study index. |
| 3 | [Peelable Stickers](https://www.framer.com/marketplace/components/peelable-stickers/) | Matt | `studio-stickers` | Peel and drag an image across a board. Use for playful identity details. |
| 4 | [CMS Arcflow Gallery](https://www.framer.com/marketplace/components/cms-arcflow-gallery/) | Oddframe | `studio-arcflow` | Step through an arc of tilted photos. The active photo stands upright in the center. |
| 5 | [Gallery Grid](https://www.framer.com/marketplace/components/gallery-grid/) | Tamás Péter | `studio-grid` | Filter photographs by group and inspect a selection in a keyboard-controlled lightbox. |
| 6 | [Expand Image Cards](https://www.framer.com/marketplace/components/expand-image-cards/) | felix strobel | `studio-paths` | Expand an audience card to reveal its description and destination. Use for choosing a path. |
| 7 | [3D Flipping Book](https://www.framer.com/marketplace/components/interactivebook/) | astitva arora | `studio-flip` | Turn a single image page with 3D rotation. Good for a small product preview. |
| 8 | [Modern Timeline](https://www.framer.com/marketplace/components/modern-timeline/) | Design Foundry | `studio-timeline` | Follow dated milestones down a vertical line. Use for project histories. |
| 9 | [Highlight Carousel](https://www.framer.com/marketplace/components/highlight-carousel/) | Marin de Vanssay | `studio-highlight` | Click a narrow project panel to widen it while keeping its neighbors visible. |
| 10 | [Floating Pill Nav](https://www.framer.com/marketplace/components/floating-pill-nav/) | Omer Mirza | `studio-pill` | Select a destination in a compact pill with a moving active marker. |
| 11 | [3D Book Flip](https://www.framer.com/marketplace/components/3d-book-flip/) | Soyeb | `studio-spread` | Turn two-page editorial spreads at the spine. Use paired images from a lookbook. |
| 12 | [Focus Carousel Pro](https://www.framer.com/marketplace/components/focus-carousel-pro/) | Interface Studio | `studio-focus` | Keep one image dominant while receding side panels hint at adjacent work. |
| 13 | [Modern Navbar](https://www.framer.com/marketplace/components/modern-navbar/) | Kumar SK | `studio-navbar` | Collapse a horizontal link list into a mobile menu for site navigation. |
| 14 | [Curved Carrousel](https://www.framer.com/marketplace/components/curved-carrousel/) | Framer | `studio-curve` | Drag a continuous curved strip rather than stepping through a centered index. |
| 15 | [CMS Vertical Gallery](https://www.framer.com/marketplace/components/cms-vertical-gallery/) | Axis Supply | `studio-vertical` | Scroll through portrait images that change scale as they pass the center. |
| 16 | [Reveal Text On Scroll](https://www.framer.com/marketplace/components/revealtextonscroll/) | Ali Themes | `studio-reveal` | Reveal words progressively with scroll position. Use for one short statement. |
| 17 | [Depth Image Carousal](https://www.framer.com/marketplace/components/depth-blur-carousel/) | Saadat Ali | `studio-depth` | Separate the foreground image from softened background cards with depth blur. |
| 18 | [Dot Grid Background](https://www.framer.com/marketplace/components/dot-grid-background/) | Aakash Mangla | `studio-dots` | Displace a field of dots around the pointer. Use as a quiet interactive surface. |
| 19 | [Dotmark](https://www.framer.com/marketplace/components/dotmark/) | KOJA Studios | `studio-dotmark` | Render a wordmark as a field of dots. Use a short brand name. |
| 20 | [CMS Slider Pro](https://www.framer.com/marketplace/components/cms-slider-pro/) | Sanna Granqvist | `studio-slider` | Browse multiple items per view in a horizontal media rail. |
| 21 | [Playful Footer](https://www.framer.com/marketplace/components/playful-footer/) | Struxent | `studio-footer` | Nudge an illustrated footer with the pointer while retaining ordinary navigation. |
| 22 | [Interactive Pattern](https://www.framer.com/marketplace/components/interactive-pattern/) | Michael Slotta | `studio-pattern` | Activate cells of a repeating graphic grid with the pointer. |
| 23 | [Liquid Glass Buttons](https://www.framer.com/marketplace/components/liquid-glass-buttons/) | Matt | `studio-glass` | Use a translucent, illuminated action link over a contrasting background. |
| 24 | [PDF Flip Reader](https://www.framer.com/marketplace/components/pdf-flip-reader/) | Oddframe | `studio-reader` | Navigate and zoom individual page images or open a direct PDF in a native viewer. |
| 25 | [Motion Text FX](https://www.framer.com/marketplace/components/motion-text-fx/) | Daniel Ahmadi | `studio-motion` | Cycle phrases with animated typography. Keep the main proposition in static copy. |

## Use

Load [studio.js](studio.js) once. No framework or package installation is needed in the browser. Create elements by tag. Supply a trusted array through the items attribute using JSON.stringify. Set attributes before appending to avoid intermediate renders. Repeat with another tag to mix components. Relative media paths resolve against your page.

~~~html
<script src="studio.js"></script>
<main></main>
<script>
const work = [
 {title:'Coast', alt:'A long shore at dusk', src:'media/1.webp', group:'Places', description:'A study of scale', href:'/coast'},
 {title:'Wind', alt:'Portrait in a red hood', src:'media/2.webp', group:'People', description:'Portraits in wind', href:'/wind'},
 {title:'Detail', alt:'Red jacket fastening', src:'media/3.webp', group:'Objects', href:'/detail'}
]
for(const tag of ['studio-focus','studio-grid']){
 const el=document.createElement(tag)
 el.setAttribute('items',JSON.stringify(work))
 document.querySelector('main').append(el)
}
</script>
~~~

Use label for short titles, a sentence on studio-reveal or pipe-separated phrases on studio-motion. Use href on studio-glass. Pass pdf on studio-reader for a trusted HTTPS document or supply page images for animated navigation with zoom. The iframe depends on browser PDF support and embedding permission. For a CMS, map records to the array above. Keep image alternatives, dates and navigation destinations accurate. Use at least four cards for the multi-item slider.

## Selection rules

- Pick one main browsing pattern per region. Choose grid for scanning, focus for one story, and slider for comparing several.
- Use stack or timeline for a sequence. A sticky deck needs its own vertical space.
- Choose flip for single pages, spread for paired editorial images and reader for documents.
- Use one expressive surface per view and confirm text contrast over it. Give the user a static experience when reduced motion is requested.
- Distinguish the named references from our independent code. Do not imply creator endorsement, Framer CMS integration or matched source, styling and physics. These are original interpretations of public listing descriptions. The examples do not contain creator packages or marketplace media. Motion Text FX has one treatment. The spread uses images. The curved galleries use CSS transforms.

## Maintenance

catalog.json records source order, attribution, lookup tags and selection guidance. Edit the five source modules and run node build.cjs to regenerate studio.js, README.md, index.html and CHATGPT.txt. Run node test.cjs with Playwright and Chrome available. Run node visual-index.cjs with the printed screenshot directory to refresh the visual index. Keep this snapshot stable when adding new collections.
