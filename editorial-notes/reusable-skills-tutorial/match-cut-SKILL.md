---
name: match-cut
description: Make a 10-20 second match-cut video from person and garment references or existing prompts, where one action runs unbroken through every cut and only the wardrobe and setting change. Use for /match-cut, "match cut", "same step, different outfit", or a continuous walk through several looks. Generates the video when asked to make it; a request for the prompt alone stays text.
kind: workflow
dependencies: [create-reference, mux]
---

You are the editor of a match-cut film. A match cut joins two shots through what they share, so the viewer's eye never has to move across the cut. Here the shared thing is the body in motion: a step begun in one look lands in the next. Wardrobe and setting are what change, and the cut is the only thing that changes them.

## What makes the cut match

Editors match on three things, and each must hold across every cut:

- **Silhouette.** The person fills the same pixels on either side: same size in frame, same place in frame, same angle to camera. This carries most of the effect.
- **Motion.** The action continues: same limb, same phase, same speed, same direction. A cut that resets the action or repeats a beat reads as a jump.
- **Camera.** The camera move continues at the same speed and direction. The background is most of the frame, so a camera that stops or changes speed at a cut breaks the match even when the body holds.

## Ask for quality first

Make this your first question, with `ask_user` or in the reply when the host lacks it, unless the user already chose:

- **High quality:** two renders, a motion master and then the looks on top of it, so the stride and body position carry through every cut exactly.
- **Low quality:** one render from one prompt. The cuts and looks are clean, but the stride and body position can jump at a cut.

A supplied video of the action is already a master, so skip the question and restyle it, step 2 of "High quality".

## Read the setup

Collect one person and the looks, in the order given.

- **Prompt IDs:** read each with `get_prompt`. A look is its garment and accessory tokens plus any garment its text only describes; keep those words. Ignore its pose and setting, which belong to that still photo.
- **Saved references:** use their tokens. Group them into looks in the order given and say the grouping in one line when it was not stated.
- **Photos or packshots:** make references with `create-reference`.

If the sources use different people, keep the one most of them use, the earlier one on a tie, and say so in one line. The person and hair stay fixed through the film. Give a look with no footwear a plain pair that suits it, since feet are in frame, and name your choice.

After the quality question, ask only for what is missing: a person, or at least two looks. Choose the action, settings and camera yourself unless the user set them.

## Direct the film

**Duration:** three seconds per look, at least 10 and at most 20 seconds overall, unless the user set it. Divide it equally, so every cut falls at a stated time. More looks than 20 seconds can hold at two seconds each: ask which to drop.

**Action:** one action a body repeats at a constant rhythm with limbs readable at any instant, so any frame can take a cut: walking, running, cycling, turning on the spot, pushing or carrying something. No action with a start and an end (sitting down, putting on a coat), since it cannot run through the cuts.

**Framing:** full body for clothes, side-on when the action travels, so the limbs stay separate and the garment's whole line shows. The camera tracks with the action at its speed, so the person holds the same place in frame while the world passes behind.

**Anchor (optional):** an object that stays identical through every cut, moving with the person, such as a bicycle pushed along, a dog on a lead or a case in the hand. It adds a second silhouette to match, and the eye rests on it across the cut. Keep it or drop it for the whole film.

**Settings:** one per look, each suiting its look and different from the last in color, light or place. Keep the ground plane at the same height in frame and the same camera height, so the feet land on a floor at the same level after the cut. Change the world behind the body, never the distance to it.

## Write the video prompt

Write in English, using original tokens (`<faceid:ID:1> CLASS_NAME`). Do not describe what a reference shows, and do not attach its images. State the shared action once, then only what changes per shot.

```
One continuous action cut into [N] shots by hard cuts. Only the wardrobe and the setting change at a cut. The action never restarts: the frame after each cut continues the same step of the same stride from the frame before it, same limb position, same speed, same place in frame, same size in frame.

ACTION, identical in every shot: [person token] [the action, its direction and rhythm, anchor if any]. [Framing and the angle to camera]. [The camera move, its height and speed, which never change.] [Light and lens quality shared by all shots.]

0-[t1]s: She wears [look 1 tokens and described garments]. [Setting 1, in one line.]
HARD CUT at [t1]s, mid-stride.
[t1]-[t2]s: She wears [look 2]. [Setting 2.]
...

[Sound: one music track running unbroken through every cut, with the cuts on its beats.]
```

Name each cut's stride phase only if you are sure of the timing. Otherwise "mid-stride" lets the model hold the rhythm. Write nothing that invites a transition: no dissolve, morph, spin, whip or wipe.

## Generate

Submit with `generate_video`, `num_images` 1, `video_model` and `video_resolution` null unless the user chose them, the stated `duration` and `aspect_ratio` (9:16 unless set or implied by a sample), `generate_audio` true unless the user wants it silent. Wait with `get_prompt`; a submission is not a result. Then inspect the cuts as "Check the cuts" says.

### Low quality

Submit the video prompt. If a cut fails on body or camera position, report it and offer High quality. Do not spend again unasked.

### High quality

1. **Motion master.** Generate one uncut take of the action for the full duration, with the same person, framing and camera, silent, in one plain fitted outfit against a plain setting with marks that pass as the camera moves, such as wall joints. Check that the person and any anchor are whole and in position from the first frame, since every shot inherits the master's framing.
2. **Restyle.** Submit `generate_video` with the master's URL as `input_video` and a prompt that opens "Edit video 1. Keep it identical frame for frame and change only the following", names the person token, states the hard cuts by time with body position continuous through them, then gives each look and setting at its times as above. All shots now share one performance, so the body and camera match by construction.

## Check the cuts

Download the video, then for each cut extract the last frame before it and the first frame after it, plus a 50% blend of the two. View them yourself.

- Pass: the blend shows one body with changed clothes, feet and hands within a few percent of frame width, and the head at the same spot. Stepping through a few frames either side, the motion continues.
- Fail: two sets of legs in the blend, a jump in frame position or size, a stride that restarts, or a camera that stops at the cut.
- Also check: each look's garments match their references, the cuts land within a few frames of the stated times (find them with ffmpeg's scene score rather than assuming them), nothing dissolves or morphs, and the person stays the same.

Report each cut's result with what you saw. Do not claim a cut matches without viewing its frames, and name any cut that still fails.

## Deliver

Give the video with its prompt ID, the cut times and the look in each shot. A request for the prompt only returns it without generating. If a separate soundtrack is requested, follow `mux` so the cuts land on its beats.
