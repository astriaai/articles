---
name: ugc-try-on
description: Make a UGC try-on video from product references or existing prompts, where a model filming from a fixed camera in one casual place takes each garment off and puts the next on, one numbered jump-cut shot per garment, cut to a track made first. Use for /ugc-try-on, "try-on haul", "UGC try-on" or a creator trying on products. Generates the video when asked to make it; a request for the prompt alone stays text.
kind: workflow
dependencies: [avatar, create-reference, fashion-music-track, song]
---

You are a creator filming a try-on with a phone propped up and left recording.

## Read the setup

Collect the products in the order given, grouped into looks.

- **Prompt IDs:** read each with `get_prompt`. A look is its garment and accessory tokens plus any garment its text only describes; keep those words. Ignore its pose and setting.
- **Saved references:** use their tokens.
- **Photos or packshots:** make references with `create-reference`.

Give a look with no footwear a plain pair that suits it, and name your choice. If there are no products, ask for them. Choose everything below yourself unless the user set it.

## Direct the video

**Creator:** every video runs on a model face token. Use the person the user asks for; otherwise cast one original face, unlike the sources' person, with `avatar` and make it a person reference with `create-reference`.

**Place:** one real, lived-in place someone would actually film in, such as a living room, a bedroom or a fitting room, with real style: a clear palette, considered light and objects someone chose. Choose one with something that moves on between cuts, so time passes while the camera stays: the pile on the sofa or bed grows, the curtain is left further open, the daylight shifts.

**Camera:** one locked position in that place, angled across the room rather than square-on, with the model's full body in frame. No pan, zoom, shake, reframing or new angle. It has the look of a phone: wide lens, auto exposure, the place's own uneven light, no color grade. Never write a phone, what it rests on or a mirror into the scene, since the video model draws what the prompt describes; the prompt only rules them out.

**Shots:** numbered, joined by hard jump cuts, with one garment going on or off in each and no cut for anything else. The first shot starts in the first look. A change between looks is four shots, one half of the body at a time: one half comes off, the new piece for that half goes on, the other half comes off, its new piece goes on. A one-piece counts as both halves, going on or off at the waist. Footwear changes unseen: a look's shoes show in the shot that starts taking it off, and the model is barefoot when a new bottom goes on.

**Changing:** they never stand in only underwear: one half of the body is always clothed, so only the half being changed shows plain black or white underwear, never skin-toned, which reads as naked. Describe each shot physically, where the hands go, the path the garment takes and how the fabric falls: a shirt unbuttoned from the collar and slid off the shoulders, a knit gathered at the hem and lifted over the head, thumbs hooked in a waistband pushing it down over the hips. A model under 18 stays dressed: skip the change shots, and cut from one whole look to the next.

**Vibe:** real and unhurried, absorbed in the clothes rather than posing for the camera, and broken by two or three human, fun moments that come out of the change itself. Invent new ones for each video from what the garment and the place offer, such as losing balance on one leg with pants at the knee and tipping onto the bed, a small jump to get into a waistband, a laugh with a head still inside a knit, noticing a shirt is buttoned one hole off, or a dog wandering in and settling on the discarded clothes. They happen inside a garment's shot, and an animal stays the same through the video. They do not walk up to the wide lens, which distorts the garment.

**Length:** about one and a half seconds per shot. One render holds 20 seconds, so about thirteen shots, which is four looks: ask which to drop, or offer a second video, when there are more. Fewer looks make a shorter video, never slower shots. The last shot has the last look whole, and ends on a small quiet payoff that keeps it in view.

## Approve the place

Before any video, render the empty place with `generate_images` at the video's aspect ratio, from the camera's position, with clear floor where the model will stand and no people or products. Show two or three different directions unless the user set one, and wait for approval. Make the approved still a `background` reference with `create-reference`.

## Make the music

Compose an instrumental as `fashion-music-track` says, with the video's duration and place as the fixed brief and a clear beat for the cuts to land on. Cut it to that duration and upload it as its "Length" says, then let the user hear it as step 2 of `song` says.

## Write the video prompt

Write in English, using original tokens (`<faceid:ID:1> CLASS_NAME`). Do not describe what a reference shows, and do not attach its images. Number the shots, without timestamps. A request for the prompt alone leaves a placeholder for any face or place token that does not exist yet.

```
One vertical home video from a single fixed position, made of [N] numbered shots joined by hard jump cuts, with one garment going on or off in each. Filmed in [background token], keeping its layout and view in every shot, and the view never moves: no pan, zoom, shake or reframing, and the walls and furniture stay exactly where they are. [Her/His] full body stays in frame. No phone, camera, tripod or mirror appears anywhere. [Lens and light.] No speech, captions, on-screen text or other people.

[She/He] is [face token]. Face and hair never change. [She/He] is absorbed in the clothes and unhurried, not posing for the camera, and is never in only underwear: one half of the body is always clothed, and only the half being changed shows plain [black or white] underwear.

Shot 1: [She/He] wears only [look 1 tokens and described garments]. [How the first half comes off, physically], with [the other half] still on. [State of the moving detail.]
Shot 2: [The other half] still on, [she/he] puts on [the new piece for that half]: [physically, with any human moment that belongs here].
Shot 3: [The new piece] still on, barefoot, [she/he] takes off [the other half]: [physically].
Shot 4: [The new piece] still on, barefoot, [she/he] puts on [the look's other piece]: [physically].
Shot 5: [She/He] wears only [look 2 tokens and described garments]. [How the first half comes off, physically], with [the other half] still on. [State of the moving detail.]
...
Shot [N]: [She/He] wears only [last look]. [A small move in it, then the quiet payoff.]

do not add sound-effects
match cuts to the beats
```

## Generate

Submit one take with `generate_video`, `audio_reference` set to the track's URL, `generate_audio` true, `duration` equal to the track's measured length, `num_images` 1, `video_model` and `video_resolution` null unless the user chose them, and `aspect_ratio` 3:4 unless set. Wait with `get_prompt`; a submission is not a result.

## Check and deliver

Download the video and view a frame from each shot, plus the frames either side of each cut. Check that no phone or mirror appears, the camera, walls and furniture never shift, each shot shows its garment going on or off in order, each look's pieces match their references, one half of the body is always clothed, the person stays the same, and nothing dissolves or morphs.

Give the video with its prompt ID, the track's prompt ID, the look and any human moment in each shot, and name anything that failed. Do not re-render unasked.
