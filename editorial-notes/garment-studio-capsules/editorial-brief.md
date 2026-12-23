# Garment Studio editorial brief

Working title: How to design a capsule collection with fashion flats  
Proposed slug: `design-capsule-collection-fashion-flats`  
Search description: Build a three-piece capsule in Astria Garment Studio. Adjust a fashion flat, add print and trim, then compare two fabric finishes on the same model.

## Search intent and vocabulary

| Designer’s question | Search phrases to address | Evidence the article should show |
| --- | --- | --- |
| How do I design a capsule collection? | capsule collection design, fashion collection planning, capsule collection examples | Three named ranges, each with an intended wearer, three garments and two ways to style them |
| How do I make a flat sketch for clothing? | fashion flats, technical flat sketch, fashion design templates | Add wide-leg trousers, change leg length, see the new outline |
| How do I show print and trim across a range? | garment colorways, repeat print, contrast stitching, fashion line sheet | A red flag tab repeated on two pieces, a pocket opening echoed on a shirt, a petal motif repeated across separates |
| How will my fabric look on a model? | fabric texture rendering, fashion sketch to model, garment visualization | Matched poplin and satin views, plus a close crop of the same part of the dress |

These phrases are editorial targets inferred from designers’ tasks and vendor teaching materials. Search volume and ranking difficulty were not measured. The existing collection-production and lookbook guides start with products. This guide starts one decision earlier, with a silhouette the designer can still change.

The British Academy of Fashion Design uses **range planning** to describe looking across a collection by category, colour and fabric, and discusses repeating details across related pieces. This supports **fashion range plan** as a secondary phrase for the three side-by-side flats. Lead with *design a capsule collection* and *fashion flats* to reach someone making clothes. *Capsule wardrobe* also attracts readers shopping for outfits. [British Academy of Fashion Design collection guide](https://www.fashiondesignacademy.co.uk/blog/how-to-design-a-fashion-collection--from-idea-to-finished-range)

## Why this sequence will feel familiar

Adobe's Illustrator fashion lesson walks through alternate colorways, moves into technical flats, and adds dimensions to communicate design decisions. Borrow the question a designer asks when looking at a flat: where does the hem fall, and what repeats across the range? [Adobe fashion illustration lesson](https://www.adobe.com/learn/illustrator/paths/illustration/illustrator/series/fashion-illustration---from-sketches-to-vibrant-designs/illustrator/web/create-color-variations-for-portfolio)

CLO teaches designers to review fabric, print, trim and topstitch variations together in Colorway mode. Borrow that comparison structure: keep the outfit and casting steady, change the dress fabric, and look at the light on the folds. [CLO getting-started guide, Colorway Mode](https://support.clo3d.com/hc/en-us/article_attachments/48293801440281)

Keep the published walkthrough focused on Astria's own controls. Terms such as *fit simulation*, *sewing pattern* and *production-ready tech pack* would promise evidence that this concept-render exercise cannot supply.

## Product review

Reviewed the November 22 Garment Studio rebuild in `sdbooth` commit `f1c7fa203` and the in-place launch change in `41d022391`. Checked the production home skill, title editing, garment picker, Shape, Style, File and Save. The triangle labelled **Render on a model** exports an individual flat for each piece and includes filled File fields and notes in the request it sends to the current Agent chat. This is an important distinction for the narration: a rough or glossy finish is an instruction used to make a new image. It is not a live change to a simulated cloth.

Save creates an editable board entry in the workspace. The Download menu offers a PNG for review and an SVG for vector work. Avoid describing a board PNG as an editable project. Play exports each flat at 1024 pixels on its long side. Preserve the original vector or full-board export for publication-quality flat illustrations.

## Story and audience

Lead with a fitting-room question: would you cut these trousers this long for someone who rides a bike? Let a beginner shorten them before introducing the word *parametric*. Follow the wearer from a single practical decision to two outfits made from the same three pieces. Use Clay Shift for a new shape, and Night Petal for the fabric comparison.

Keep the competitor research here. Keeping vendor claims out of the reader-facing guide also keeps its focus on the actual exercise. Use the separate walkthrough draft and point to the video before the introduction when preparing the blog page.

## Production and visual review

The working boards are in **Skills (1161)**. Three earlier design trials remain in Articles, under board IDs 47802307, 47802308 and 47802309. The filmed examples and the flats used for the finished looks come from Skills. Each attached collection sheet is the second image on its saved board entry. The editor itself displays the parametric flats.

| Skills board | Agent chat | Work demonstrated | Articles render |
| --- | --- | --- | --- |
| Salt Index, 47802348 | 14266 | Enter a title, add and shorten a wide-leg trouser, then ask for two coordinating pieces and a repeated flag tab. Rename the captions in a follow-up. | 47802376 |
| Clay Shift, 47802351 | 14264 | Start from a blank board. The Agent builds an angled three-slot pocket on the apron and echoes the slope on the shirt. | 47802377 |
| Night Petal, 47802352 | 14265 | Start from a blank board. Use a petal print and a curved overlay. Update the dress File from matte cotton poplin to silk satin and add a smooth finish. The saved board carries satin. | 47802378, poplin; 47802379, satin |

The source vectors are the original studio SVG downloads. The saved 1600 × 1200 board PNGs record the original review state. The nine individual Play references each have a 1024-pixel long edge, which the studio sets at export. The synthetic face, **UGC creator - copper coils**, is the Skills reference 6010260, copied into Articles as 6046562. Its source is a detailed original 1024 × 1024 portrait. Neither the flats nor the portrait were enlarged for submission. Visually checked all nine isolated flats, the three boards, the portrait and all four renders.

All four photographs used Articles (896), Nano Banana 2 (tune 4180298), 4K requested, one result each. The returned originals are 4800 × 3584. The two Night Petal runs use identical flat and face references, seed 16249, aspect ratio and styling text. Only the dress fabric direction differs. The picture and material text were delivered by the Play workflow in Skills. The four generations were submitted separately in Articles as requested. The actual messages are saved in the Play text files. The exact submission text and IDs are in production.json.

Salt Index retains the stripes, cropped wide leg and open hoodie. The small red tee tab is visible on the left look; the untucked tee conceals the trouser waistband. Clay Shift retains the ochre, chalk and umber palette and the divided angled pocket. Night Petal retains the narrow neckline binding, repeated blush motif and curved ink panels. The satin shows a brighter elongated highlight. The stance, garment folds and the waistband of the separate skirt also vary. Use the matched dress detail for the material story. Whole-capsule sheets pair the original vector flats with the reviewed on-model photographs. The public-facing text makes no claims about physical fit, weave measurement or verified factory specifications.

## Walkthrough export

English, **77.875 seconds**, 1280 × 800, H.264 video with AAC audio and burned-in English captions. A WebVTT sidecar and the source MP3 are in media. Narration was generated in **Articles (896)** with **Gemini 3.8 Flash TTS**, tune **6031660**, voice **Sulafat**, prompt **47802360**. The exact spoken script and voice style are in production.json. Screen actions were captured on the live Skills UI. The edit cuts between the live steps, completed boards, cast reference and final renders. The article preview places the video immediately after the title.

Compared the exported MP4 audio transcription against the final script after normalizing punctuation, spacing and capitalization. The words matched. Checked the rendered frames at skill selection, title, garment picker, measurements, Style, File, agent message, tab detail, Play, casting, pocket detail and the final fabric comparison. The encoded video and decoded narration lengths differ by 19 milliseconds. The workspace media check is in verified-board-media.json.
