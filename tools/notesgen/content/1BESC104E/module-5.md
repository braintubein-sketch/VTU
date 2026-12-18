---
code: 1BESC104E
subject: Essentials of Information Technology
scheme: VTU 2025 Scheme
module: 5
title: HTML, Website Development and Computer Graphics
syllabus: Introduction to HTML and website development: what is HTML?, Cascading Style Sheets (CSS), website design and storyboarding, structure of a website. Computer graphics: the scope of computer graphics, overview of 3D graphics, modelling, rendering. (Text: Roy, Daniel and Agrawal, Fundamentals of Information Technology: Chapter 12; Brookshear and Brylow, Computer Science: An Overview: Chapter 10 (10.1 to 10.4))
---

# 5.1 What is HTML?

**HTML (HyperText Markup Language)** is the **standard language for creating web pages**. It describes the **structure and content** of a page (headings, paragraphs, links, images, lists, tables, forms) using **tags**. HTML was created by **Tim Berners-Lee** (1990) as part of the World Wide Web; the current version is **HTML5**.

- **HyperText:** text containing **links (hyperlinks)** to other documents.
- **Markup language:** the content is "marked up" with tags that tell the browser what each part is; HTML is **not a programming language** (it has no logic or calculations).
- A web page is a plain **text file** with the extension **.html**, which a **browser** reads and **renders** (displays).

## 5.1.1 Tags, elements and attributes

- A **tag** is a keyword in angle brackets: `<p>`. Most tags come in pairs: an **opening tag** `<p>` and a **closing tag** `</p>`.
- An **element** is the opening tag, the content and the closing tag: `<p>Welcome</p>`. Some elements are **empty** (no content, no closing tag): `<br>`, `<img>`.
- **Attributes** give extra information inside the opening tag as name="value" pairs: `<a href="notes.html">`, `<img src="logo.png" alt="Braintube logo">`.
- Elements can be **nested** inside each other, and must be closed in the reverse order.

## 5.1.2 Structure of an HTML document

```
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>My First Page</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Welcome to My Page</h1>
    <p>This is a <b>simple</b> web page.</p>
    <a href="https://vtu.ac.in">Visit VTU</a>
    <img src="campus.jpg" alt="College campus" width="300">
    <ul>
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </body>
</html>
```

- `<!DOCTYPE html>` tells the browser that this is an HTML5 document.
- `<html>` is the **root** element containing the whole page.
- `<head>` contains **information about the page** (not displayed): the `<title>` shown on the browser tab, character set, links to stylesheets and scripts, and meta descriptions used by search engines.
- `<body>` contains the **visible content** of the page.

## 5.1.3 Common HTML tags

| Tag | Purpose |
|---|---|
| `<h1>` to `<h6>` | Headings, from most important (h1) to least (h6) |
| `<p>` | Paragraph |
| `<br>`, `<hr>` | Line break; horizontal rule (line) |
| `<b>`, `<strong>`, `<i>`, `<em>` | Bold, strong importance, italic, emphasis |
| `<a href="...">` | Hyperlink (anchor) to another page or site |
| `<img src="..." alt="...">` | Image; alt gives a text description (accessibility) |
| `<ul>`, `<ol>`, `<li>` | Unordered (bulleted) list, ordered (numbered) list, list item |
| `<table>`, `<tr>`, `<th>`, `<td>` | Table, table row, header cell, data cell |
| `<form>`, `<input>`, `<button>` | Form for user input (text boxes, checkboxes, submit) |
| `<div>`, `<span>` | Generic block and inline containers (for styling) |
| `<header>`, `<nav>`, `<main>`, `<footer>` | HTML5 semantic sections of a page |

A small **table** in HTML:

```
<table border="1">
  <tr><th>Subject</th><th>Credits</th></tr>
  <tr><td>Calculus</td><td>4</td></tr>
  <tr><td>Physics</td><td>4</td></tr>
</table>
```

A simple **form** that collects a student's details:

```
<form action="/register" method="post">
  <label>Name: <input type="text" name="name" required></label>
  <label>Email: <input type="email" name="email"></label>
  <label>Branch:
    <select name="branch">
      <option>CSE</option><option>ECE</option>
    </select>
  </label>
  <input type="checkbox" name="hostel"> Need hostel
  <button type="submit">Register</button>
</form>
```

**HTML5 features:** semantic elements (header, nav, section, article, footer), native **audio** and **video** elements (`<video src="lab.mp4" controls>`), the **canvas** element for drawing graphics with JavaScript, new form input types (email, date, number, range) and better support for mobile devices.

# 5.2 Cascading Style Sheets (CSS)

**CSS (Cascading Style Sheets)** is the language that **describes how HTML elements are displayed**: colours, fonts, spacing, layout and responsiveness. CSS **separates content (HTML) from presentation (CSS)**, so the look of a whole website can be changed by editing one stylesheet.

**Syntax:** a CSS **rule** has a **selector** and a **declaration block** of property: value pairs:

```
h1 {
  color: navy;
  font-family: Arial, sans-serif;
  text-align: center;
}
.highlight { background-color: yellow; }   /* class selector */
#main-title { font-size: 32px; }           /* id selector */
```

**Three ways to add CSS:**

1. **Inline CSS:** in the style attribute of an element: `<p style="color: red;">` (affects only that element).
2. **Internal (embedded) CSS:** in a `<style>` element in the `<head>` (affects one page).
3. **External CSS:** in a separate **.css file** linked with `<link rel="stylesheet" href="style.css">` (affects all pages that link it: **the preferred method**).

**Cascading:** when several rules apply to an element, the browser decides which wins by **specificity** (inline > id > class > element) and **order** (later rules override earlier ones); styles are also **inherited** by child elements.

**Selectors:** **element** selectors (p, h1), **class** selectors (.highlight, for any number of elements with class="highlight") and **id** selectors (#main-title, for one unique element).

**Common CSS properties:**

| Property | Purpose | Example |
|---|---|---|
| color | Text colour | color: #1f3a5f; |
| background-color | Background colour | background-color: #f2f2f2; |
| font-family, font-size, font-weight | Typeface, size, boldness | font-size: 18px; |
| text-align | Horizontal alignment of text | text-align: center; |
| margin, padding | Space outside and inside the border | margin: 10px; padding: 8px; |
| border | Border width, style and colour | border: 1px solid gray; |
| width, height | Size of the element | width: 50%; |
| display | How the element is laid out (block, inline, flex, grid, none) | display: flex; |

**Layout with flexbox:** `.menu { display: flex; justify-content: space-between; }` arranges the child elements of .menu in a row with equal spacing; CSS **grid** arranges elements in rows and columns.

## 5.2.1 The CSS box model

Every HTML element is treated as a **rectangular box** made of four layers: the **content**, the **padding** (space between content and border), the **border**, and the **margin** (space outside the border, separating it from other elements).

:::fig The CSS box model
type: draw
size: 160 70
poly 6 4 154 4 154 66 6 66 hidden
poly 18 12 142 12 142 58 18 58 thick fill=grey
poly 24 17 136 17 136 53 24 53 thin fill=cream
poly 42 26 118 26 118 44 42 44 thin fill=blue
text 80 34 "Content" center bold size=6.8
text 80 47.5 "Padding" center size=6.2
text 80 55 "Border" center size=6.2
text 80 62 "Margin" center size=6.2
:::

Responsive web design uses flexible layouts and **media queries** (for example `@media (max-width: 600px) { ... }`) so that a site looks good on phones, tablets and desktops.

# 5.3 Website Design and Storyboarding

Building a good website needs planning before coding. The usual process:

:::fig Steps in designing a website
type: steps
cols: 4
1. Purpose and audience | why the site exists; who will use it (students, customers) | blue
2. Content planning | what information, images and features are needed | cream
3. Site map | list of pages and how they are organised | green
4. Storyboard and wireframes | sketch of each page's layout and the navigation between pages | pink
5. Visual design | colours, fonts, logos, consistent style | lav
6. Development | write HTML, CSS and scripts; add content | grey
7. Testing | different browsers, screen sizes, links, speed, accessibility | blue
8. Publishing and maintenance | domain name, web hosting; regular updates | green
:::

**Storyboarding** is borrowed from film-making: a **storyboard** is a series of **sketches (panels) showing each page of the website and how the user moves from one page to another**. Each panel shows the page title, the layout of content areas (header, navigation, main content, sidebar, footer), images and the links to other pages. A **wireframe** is a simple, black-and-white layout plan of a page, without design details.

**Benefits of storyboarding:** visualises the whole site before coding; helps the team and the client agree on the structure; reveals missing pages and confusing navigation early; saves time and cost.

**Principles of good web design:**

- **Clear purpose** and well-organised content; important information easy to find.
- **Consistent layout and navigation** on every page (same menu, header and footer).
- **Readability:** good contrast, readable font sizes, short paragraphs, headings.
- **Fast loading:** compressed images, minimal heavy scripts.
- **Responsive (mobile-friendly)** design, since most users browse on phones.
- **Accessibility:** alt text for images, keyboard navigation, sufficient colour contrast, for users with disabilities.
- **Usability testing** with real users.

# 5.4 Structure of a Website

The **structure (architecture) of a website** is the way its pages are organised and linked:

- **Linear (sequential) structure:** pages are visited in a fixed order (page 1 → 2 → 3), like a book or a step-by-step tutorial or online test.
- **Hierarchical (tree) structure:** a **home page** links to main sections, each of which links to sub-pages: the most common structure (for example a university site: Home → Departments → CSE → Faculty).
- **Network (web) structure:** pages are freely linked to many others, with no strict order (for example Wikipedia).
- **Hybrid structure:** combines these, such as a hierarchy with some cross-links.

:::fig Hierarchical (tree) structure of a website
type: draw
size: 160 64
poly 64 48 96 48 96 58 64 58 thick fill=blue
poly 8 26 48 26 48 36 8 36 thick fill=cream
poly 60 26 100 26 100 36 60 36 thick fill=cream
poly 112 26 152 26 152 36 112 36 thick fill=cream
poly 0 4 26 4 26 14 0 14 thin fill=green
poly 30 4 56 4 56 14 30 14 thin fill=green
line 80 48 28 36 thin
line 80 48 80 36 thin
line 80 48 132 36 thin
line 28 26 13 14 thin
line 28 26 43 14 thin
text 80 51.5 "Home" center bold size=6.4
text 28 29.5 "Notes" center size=6
text 80 29.5 "Updates" center size=6
text 132 29.5 "Contact" center size=6
text 13 7.5 "Sem 1" center size=5.6
text 43 7.5 "Sem 2" center size=5.6
:::

**Elements of a website's structure:** the **home page** (index.html: the entry point), **navigation menus** (header menu, sidebar, breadcrumbs showing the path), a **footer** (contact, copyright, policies), and well-organised **folders** for files, for example:

```
mysite/
  index.html
  about.html
  css/style.css
  images/logo.png
  notes/sem1.html
```

Links may be **absolute** (full URL: https://example.com/notes/sem1.html) or **relative** (path from the current page: notes/sem1.html); relative links keep a site working when it is moved to another server.

# 5.5 Computer Graphics

## 5.5.1 The scope of computer graphics

**Computer graphics** is the branch of computer science that applies computer technology to the **production and manipulation of visual representations (images)**. A related field, **image processing**, analyses and enhances existing images (for example face recognition or photo filters).

- **2D graphics:** two-dimensional shapes, fonts, photographs, drawings, user interfaces, and image editing (Photoshop, GIMP).
- **3D graphics:** creating images of **three-dimensional scenes** from digital models: video games, animated films, CAD (computer-aided design), architectural walk-throughs, flight simulators, medical imaging, scientific visualisation, virtual and augmented reality.
- **Animation:** a sequence of images (**frames**) shown rapidly (24 to 60 frames per second) to create the illusion of motion.

**Basic terms:** a digital image is a grid of **pixels**. **Resolution** is the number of pixels (for example 1920 × 1080, full HD); the **aspect ratio** is width to height (16:9). **Colour depth** is the number of bits per pixel: 8 bits give 256 colours, **24 bits** (8 each for red, green and blue) give 2^{24} ≈ **16.7 million colours**. On the web, colours are written as **hexadecimal RGB codes**: #RRGGBB, where each pair is 00 to FF (0 to 255).

:::note Example 1 (colour codes)
What colours are #FF0000, #FFFFFF, #000000 and #FF8000?
#FF0000: red 255, green 0, blue 0 = **pure red**; #FFFFFF: all 255 = **white**; #000000: all 0 = **black**; #FF8000: red 255, green 128, blue 0 = **orange**.
:::

## 5.5.2 Overview of 3D graphics

Producing an image with 3D graphics involves three steps:

:::fig The three steps of 3D graphics
type: flow
Building the scene | digital models of objects, lighting and background placed in a 3D world | blue
Capturing the image | project the scene onto a projection plane, like taking a photograph | cream
Displaying the image | the computed pixel colours are stored in the frame buffer and shown on the screen | green
:::

1. **Building the scene:** create **digital models** of the objects (shape, surface properties, location) and define the **lighting** and **background**. This is like building a film set, but entirely in the computer.
2. **Capturing the image:** the scene is **projected** onto a **projection plane** (like a camera's film), through a **window** that defines the visible portion. In **perspective projection**, lines (projectors) from the objects converge at a **centre of projection** (the viewer's eye), so distant objects appear smaller: realistic images. In **parallel projection**, the projectors are parallel, so sizes are preserved: used in engineering and architectural drawings. Determining the colour of each pixel of the image is called **rendering**.
3. **Displaying the image:** the pixel data are stored in a **frame buffer** (an area of memory) and displayed on the screen; for animation, a new image must be produced for every frame.

:::note Example 2 (frame buffer size)
A display has a resolution of 1920 × 1080 pixels with 24-bit colour. Find the frame buffer size, and the data rate needed to refresh it 60 times a second.
Size = 1920 × 1080 × 3 bytes = **6 220 800 bytes ≈ 6.22 MB**; at 60 frames/s: 6.22 × 60 ≈ **373 MB per second**. For 4K (3840 × 2160), each frame needs about **24.9 MB**, which is why powerful **GPUs** are needed for 3D graphics and games.
:::

## 5.5.3 Modelling

**Modelling individual objects** requires describing their **shape** and **surface characteristics**:

- **Shape: polygonal mesh.** The surface is approximated by a collection of small, flat polygons (usually **triangles**), each defined by its **vertices** (corners). More, smaller polygons give a smoother appearance. A **normal vector** at each surface point (perpendicular to the surface) is used to calculate lighting. For example, a cube can be modelled with 8 vertices and 12 triangles (2 per face).
- **Curved surfaces:** described mathematically by **Bezier curves and surfaces**, defined by a few **control points**; the curve's shape is changed by moving the control points (used in car-body and font design).
- **Procedural models:** objects too complex to describe point by point are generated by **programs** (procedures): **fractals** (self-similar shapes for mountains, coastlines, clouds), **particle systems** (thousands of tiny particles following physical rules for fire, smoke, water, explosions, hair) and **grammar-based models** (rules that "grow" trees and plants).
- **Surface characteristics:** **colour**, **texture** (patterns such as wood grain or brick, applied by **texture mapping**: wrapping a 2D image onto a 3D surface), **reflectivity** (shiny or dull) and **transparency**.

**Modelling the entire scene:** the individual models are placed into the scene by **transformations** (translation, rotation, scaling), together with the **lights** (their type, position, colour and intensity), the **camera** (projection plane and centre of projection) and the background. The whole description is often organised as a **scene graph**.

## 5.5.4 Rendering

**Rendering** is the process of **determining how the objects in the scene would appear when projected onto the projection plane**: computing the colour of every pixel. It depends on how light interacts with surfaces:

- **Specular light:** light reflected in a single direction like a mirror (angle of reflection = angle of incidence), producing **shiny highlights**.
- **Diffuse light:** light scattered in all directions from a rough surface, giving the surface its basic colour (matte look).
- **Ambient light:** general background light that does not come from a particular source (it lights surfaces not directly lit).
- **Refracted light:** light passing through transparent materials (glass, water), bending as it goes.

**The rendering pipeline** (the sequence of steps, performed in hardware by the **graphics processing unit, GPU**, through interfaces such as OpenGL, DirectX and Vulkan):

:::fig The rendering pipeline
type: steps
cols: 4
Clipping | remove the parts of objects outside the view volume (the region seen through the window) | blue
Scan conversion (rasterisation) | find the pixels covered by each projected triangle | cream
Hidden-surface removal | keep only the surface nearest the viewer at each pixel (z-buffer) | green
Shading | compute each pixel's colour from light, surface properties and texture | pink
:::

1. **Clipping:** only objects (or parts) inside the **view volume** (the region of space visible through the window) are kept; the rest are discarded.
2. **Scan conversion (rasterisation):** determines which **pixels** of the image lie inside each projected polygon.
3. **Hidden-surface removal:** where several surfaces project onto the same pixel, only the one **nearest the viewer** should be seen. The **z-buffer (depth buffer)** method stores, for each pixel, the depth of the nearest surface found so far; a new surface replaces it only if it is closer. (The **painter's algorithm** instead draws polygons from back to front.)
4. **Shading:** determines the colour of each pixel from the light and surface properties. **Flat shading** uses one colour per polygon (faceted look); **Gouraud shading** computes colours at the vertices and **interpolates** them across the polygon (smoother); **Phong shading** interpolates the **normal vectors** and computes the lighting at every pixel (realistic highlights). **Bump mapping** varies the normals to give the appearance of a rough surface without changing the geometry, and **texture mapping** applies images to surfaces.

The pipeline handles light that comes **directly** from light sources (**local lighting**). For photorealistic images, **global lighting** methods such as **ray tracing** (following light rays as they reflect and refract between objects) and **radiosity** are used, at a much higher computational cost (used in films and, increasingly, in games with modern GPUs).

## 5.5.5 Practice problems (with answers)

:::panel
1. Write the HTML for a link to vtu.ac.in with the text "VTU". Answer: <a href="https://vtu.ac.in">VTU</a>
2. Write a CSS rule that makes all paragraphs blue with 16 px text. Answer: p { color: blue; font-size: 16px; }
3. Which CSS method is best for styling a whole website? Answer: an external stylesheet.
4. Which website structure suits an online step-by-step test? Answer: linear.
5. Find the frame buffer size for 1280 × 720 pixels with 24-bit colour. Answer: 2 764 800 bytes ≈ 2.76 MB.
6. Which hidden-surface method stores a depth value for every pixel? Answer: the z-buffer.
:::

# Quick Revision

:::panel
- HTML: markup language for the structure and content of web pages; tags, elements, attributes, nesting; HTML5.
- Document structure: <!DOCTYPE html>, <html>, <head> (title, meta, links), <body> (visible content).
- Common tags: h1 to h6, p, br, a href, img src alt, ul/ol/li, table/tr/th/td, form/input, div/span, header/nav/main/footer.
- CSS: separates presentation from content; selector { property: value; }; inline, internal, external (preferred); cascading by specificity and order; element, class and id selectors; box model (content, padding, border, margin); media queries for responsive design.
- Website design: purpose and audience → content → site map → storyboard and wireframes → visual design → development → testing → publishing and maintenance. Principles: consistency, readability, speed, mobile-friendly, accessibility.
- Website structures: linear, hierarchical (most common), network (web), hybrid; home page, navigation, footer; folders; absolute vs relative links.
- Computer graphics: producing and manipulating images; 2D and 3D; image processing; animation (frames).
- 3D graphics: build the scene → capture the image (perspective or parallel projection onto a projection plane) → display (frame buffer).
- Modelling: polygonal meshes (vertices, triangles, normals), Bezier surfaces, procedural models (fractals, particle systems, grammars), surface properties (colour, texture mapping); scene with lights and camera.
- Rendering: specular, diffuse, ambient, refracted light; pipeline: clipping → scan conversion → hidden-surface removal (z-buffer) → shading (flat, Gouraud, Phong; bump and texture mapping); GPU; ray tracing and radiosity for global lighting.
:::

# 5.6 Important Exam Questions

:::panel
1. What is HTML? Explain tags, elements and attributes with examples.
2. Explain the structure of an HTML document. Write HTML for a page with a heading, paragraph, link, image, list and table.
3. What is CSS? Explain the three ways of applying CSS and the use of selectors.
4. Explain the CSS box model.
5. Explain the steps in website design. What is storyboarding and why is it useful?
6. Explain the principles of good website design.
7. Explain the different structures of a website with diagrams.
8. Explain the scope of computer graphics.
9. Explain the three steps in producing a 3D image. Compare perspective and parallel projection.
10. Explain modelling of individual objects and of the entire scene.
11. Explain rendering: light-surface interaction and the rendering pipeline (clipping, scan conversion, hidden-surface removal, shading).
:::
