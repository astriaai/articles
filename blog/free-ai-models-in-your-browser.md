---
title: "Run Local TTS, Image Editing and Text-to-Image for FREE in Your Browser"
description: "Campaign images, cutouts, photo fixes, podcasts and campaign soundtracks: six free local AI models that run on your own computer, with a real result from each."
slug: free-ai-models-in-your-browser
date: 2026-12-23
hide_table_of_contents: false
image: /img/covers/free-ai-models-in-your-browser.webp
authors: [astria]
tags: [features]
keywords:
  - free AI image generator in browser
  - free text to speech in browser
  - free AI image editing
  - run AI models locally
  - free background removal
  - free AI podcast generator
  - use MacBook as remote AI server
  - use workstation as remote server from phone
  - generate images free with ChatGPT on phone
  - AI soundtrack for fashion campaign
---

import {PhoneToComputer, ChatGptOnPhone, ChatRunsTheBatch} from '@site/src/components/OnDeviceDiagrams';
import {AudioPair, AudioPlayer} from '@site/src/components/AudioPlayer';

<!-- truncate -->

<figure className="benchmark-card--source" style={{margin: '0 0 2rem'}}>
  <video controls playsInline preload="metadata" poster="/articles/img/free-ai-models-in-your-browser/how-to-start-poster.webp" src="/articles/video/free-ai-models-in-your-browser/how-to-start.mp4" aria-label="How to pick a free model in Astria: open the model list, choose one under On your device, write a prompt and press Generate" style={{display: 'block', width: '100%', borderRadius: '12px'}} />
  <figcaption>A tour of every free model, in 45 seconds. The campaign photos were made earlier with Bonsai.</figcaption>
</figure>

**Astria can now run AI models on your own computer, inside the browser, for free.** There is nothing to install. The first time you use a model takes longer, because your browser has to download it. After that, it is ready to go.

To show what each one is good for, we gave each a real fashion job: a resort campaign, then the launch of a gold evening bag.

| I want to… | Use |
| --- | --- |
| [Generate an image](#image) | Bonsai |
| [Remove a background](#background) | ORMBG |
| [Local image editing](#editing) | FLUX.2 Klein |
| [Text to speech](#speech) | Phonon |
| [Generate high quality music](#music) | ACE-Step or MiniMax-Music3 |
| [Use my MacBook as a remote server](#phone) | Any of them, from your phone |
| [Generate from ChatGPT on my phone](#chatgpt) | Any of them, with the Astria plugin |

## How to start

1. Open [Astria](https://www.astria.ai/) in Chrome on a computer.
2. Open the model list and find **On your device · Free**.
3. Pick a model, write what you want, and press **Generate**.

Keep the tab open while it works. A newer, more powerful computer is faster. Older ones may struggle with the largest models.

## Generate an image {#image}

**Good for:** campaign ideas, lookbook moods and social posts.

Describe the picture you want and Bonsai makes it. We asked for two women in a resort dress campaign, once in a palazzo and once on a beach. Both are first tries.

<figure className="benchmark-card--source">
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
    <img src="/articles/img/free-ai-models-in-your-browser/bonsai-palazzo.webp" alt="Two women in emerald and champagne satin gowns on the marble staircase of a frescoed palazzo" width="896" height="1152" loading="lazy" style={{width: '100%', height: 'auto'}} />
    <img src="/articles/img/free-ai-models-in-your-browser/bonsai-beach.webp" alt="Two women in ivory and coral dresses walking along a white sand beach below limestone cliffs" width="896" height="1152" loading="lazy" style={{width: '100%', height: 'auto'}} />
  </div>
  <figcaption>Made with Bonsai on a MacBook Pro, in under a minute each. The people and dresses are AI-generated.</figcaption>
</figure>

> Luxury fashion campaign photograph for a resort dress collection. Two elegant women stand together on the grand marble staircase of an Italian palazzo, one in a flowing emerald green silk halter gown, the other in a champagne satin slip gown. Confident relaxed poses, looking at the camera. Tall arches, frescoed walls, warm late afternoon sunlight, long soft shadows. Editorial magazine photography, full length, sharp focus, natural skin.

**Name the place, each dress and the light.** Then check the hands. In one of our six images, a model had an extra one.

## Remove a background {#background}

**Good for:** product pages, marketplaces, and placing a product on your brand color.

ORMBG needs no prompt. Give it a photo and it returns the product on a transparent background. It cleared everything around the bag, including the gaps between the discs and inside the strap.

<figure className="benchmark-card--source">
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
    <img src="/articles/img/free-ai-models-in-your-browser/bag-photo.webp" alt="Gold disc bag in the original product photo" width="1000" height="1499" loading="lazy" style={{width: '100%', height: 'auto'}} />
    <img src="/articles/img/free-ai-models-in-your-browser/bag-cutout.webp" alt="The same gold disc bag cut out and placed on butter yellow" width="1000" height="1499" loading="lazy" style={{width: '100%', height: 'auto'}} />
  </div>
  <figcaption>Left: the product photo. Right: the cutout, placed on butter yellow.</figcaption>
</figure>

**Use it on photos.** On drawn stickers it erased parts of the white borders. On the bag it kept a faint floor shadow, so check the edges on a dark color.

## Local image editing {#editing}

**Good for:** saving an almost-perfect shot instead of making a new one.

This campaign photo came back from a cloud image model with a strange black hook on the bar. We told FLUX.2 Klein what to remove and what to keep.

<figure className="benchmark-card--source">
  <img src="/articles/img/free-ai-models-in-your-browser/fix-before.webp" alt="Campaign photo with a stray black hook-shaped shadow on the wooden bar" width="1376" height="768" loading="lazy" style={{width: '100%', height: 'auto'}} />
  <img style={{marginTop: '1rem', width: '100%', height: 'auto'}} src="/articles/img/free-ai-models-in-your-browser/fix-after.webp" alt="The same photo after the edit, with a clean wooden bar" width="1376" height="768" loading="lazy" />
  <figcaption>Before and after. The hook is gone; the pose, dress and bag stay in place.</figcaption>
</figure>

> Remove the curved black snake-like shadow from the wooden bar front to the left of the dress. Show clean dark wood panelling there. Keep the woman, her face, the yellow dress, the gold bag, the pose, the flash lighting and everything else exactly the same.

**Always compare with the original.** Large objects near the problem can go too. When we asked it to remove a broken piece of chain from another photo, it removed the bag as well.

## Text to speech {#speech}

**Good for:** a weekly style podcast, product videos and store announcements.

Phonon turns text into speech. Each clip has one voice, so for a conversation you make one clip per line and join them in order. Here it hosts a podcast about the bag, and reads a product line for a video.

<figure className="benchmark-card--source">
  <AudioPair>
    <AudioPlayer src="/articles/video/free-ai-models-in-your-browser/podcast.mp3" title="Front Row Notes" detail="Podcast, two voices · Phonon" peaks={[73, 54, 55, 62, 15, 35, 65, 20, 39, 61, 58, 28, 74, 26, 53, 66, 28, 45, 39, 74, 40, 64, 65, 69, 63, 34, 12, 76, 53, 14, 60, 59, 45, 31, 60, 60, 33, 66, 51, 38, 65, 46, 55, 32, 48, 51, 100, 28, 46, 44, 74, 26, 74, 42, 75, 19]} />
    <AudioPlayer src="/articles/video/free-ai-models-in-your-browser/voice-over.mp3" title="The Gold Disc bag" detail="Voice-over · Phonon" peaks={[12, 12, 94, 83, 76, 41, 13, 31, 59, 44, 37, 31, 23, 19, 12, 12, 12, 12, 12, 61, 23, 100, 54, 47, 64, 32, 21, 27, 17, 18, 16, 12, 12, 12, 12, 29, 98, 75, 26, 38, 13, 32, 28, 14, 12, 12, 28, 44, 32, 17, 12, 12, 12, 12, 12, 12]} />
  </AudioPair>
  <figcaption>The podcast: Harper and Hugh on three ways to wear the bag. The voice-over: “Some bags carry your things. This one carries the evening. The Gold Disc bag. New in.”</figcaption>
</figure>

<details>
<summary>Read the podcast script</summary>

**Harper:** Welcome to Front Row Notes, the podcast about what to wear next. I'm Harper.<br />
**Hugh:** And I'm Hugh. Today, one bag, and three ways to wear it.<br />
**Harper:** It's the Gold Disc bag. Picture a handful of hammered coins, linked together, with a tiny black stone in each one.<br />
**Hugh:** So it moves. You hear it before you see it.<br />
**Harper:** Exactly. For daytime, let it do the work. White shirt, straight jeans, nothing else shiny.<br />
**Hugh:** And after dark?<br />
**Harper:** Butter yellow. A simple dress, loose hair, and the bag worn across the body.<br />
**Hugh:** My turn. Black tailoring, and no jewellery at all. The bag is the jewellery.<br />
**Harper:** That's the one I'm stealing. Links are in the show notes.<br />
**Hugh:** See you next week.

</details>

**English only** for now.

## Generate high quality music {#music}

**Good for:** campaign films, lookbook videos and store playlists.

Describe the place, the mood and the instruments. ACE-Step makes full tracks, up to three minutes long. MiniMax-Music3 makes clips of up to 30 seconds, which suits a teaser or a Reel. We gave both the same description:

<figure className="benchmark-card--source">
  <AudioPair>
    <AudioPlayer src="/articles/video/free-ai-models-in-your-browser/campaign-soundtrack.mp3" title="Campaign soundtrack" detail="One minute · ACE-Step" peaks={[66, 67, 57, 65, 63, 56, 65, 65, 65, 59, 64, 57, 64, 57, 80, 81, 74, 73, 71, 74, 72, 78, 81, 76, 70, 71, 72, 71, 79, 85, 81, 98, 95, 90, 84, 89, 83, 81, 92, 100, 83, 80, 81, 80, 97, 83, 76, 74, 67, 76, 67, 77, 26, 12, 12, 12]} />
    <AudioPlayer src="/articles/video/free-ai-models-in-your-browser/teaser-soundtrack.mp3" title="Teaser soundtrack" detail="Twenty seconds · MiniMax-Music3" peaks={[49, 95, 67, 71, 89, 26, 16, 12, 41, 47, 58, 45, 38, 26, 41, 96, 59, 86, 38, 48, 41, 48, 55, 75, 79, 84, 100, 76, 44, 29, 73, 71, 69, 68, 41, 23, 20, 54, 80, 95, 87, 62, 42, 34, 84, 71, 87, 50, 66, 90, 86, 83, 83, 93, 93, 80]} />
  </AudioPair>
  <figcaption>The same request, played by two free models.</figcaption>
</figure>

> Instrumental soundtrack for a luxury evening handbag campaign film. Late-night cocktail bar, confident and seductive. Nu-disco and deep house at 112 BPM, round analog bassline, dry tight drums, shimmering metallic percussion like small gold discs touching, muted funk guitar, warm Rhodes chords. Starts sparse, full groove after eight seconds. Polished, modern, fashion runway.

Here is part of the ACE-Step track under a short film of the bag. The film itself comes from a cloud video model, because the free models on this page do not make video.

<figure className="benchmark-card--source" style={{maxWidth: '360px', margin: '1.5rem auto'}}>
  <video controls playsInline preload="metadata" poster="/articles/img/free-ai-models-in-your-browser/bag-film-poster.webp" src="/articles/video/free-ai-models-in-your-browser/bag-film.mp4" aria-label="A hand lowers the gold disc bag and a yellow dress into a shopping bag, with the campaign soundtrack" style={{display: 'block', width: '100%', borderRadius: '12px'}} />
  <figcaption>Film: cloud video model. Music: ACE-Step, on our computer.</figcaption>
</figure>

## The finished launch kit {#launch-kit}

Stickers for the box, a cutout for the product page, a clean campaign photo, a podcast, a voice-over and two soundtracks. The free models made or finished every piece.

<figure className="benchmark-card--source">
  <img src="/articles/img/free-ai-models-in-your-browser/launch-kit.webp" alt="Launch kit for a gold evening bag: campaign photo, product cutout, stickers, podcast and soundtrack" width="1600" height="1000" loading="lazy" style={{width: '100%', height: 'auto'}} />
  <figcaption>One bag, one launch, one computer. The original bag and campaign photos came first; the free models did the rest.</figcaption>
</figure>

## Generate on your desktop or MacBook from your phone {#phone}

**Use your workstation or MacBook as a remote server.** These models need a computer’s power, and your phone can borrow it. It works like your own AI server, with nothing to set up and no server to rent.

1. Leave Astria open in Chrome on your computer, and keep the computer awake.
2. Open Astria on your phone and sign in to the same account.
3. Pick a free model and press **Generate**. The job runs on the computer, and the result appears on your phone.

<PhoneToComputer />

**Good for:** a desktop in the studio while you are on set, or a MacBook at home while you are on the train.

## Use ChatGPT on your phone to generate remotely, for free {#chatgpt}

**Send a message in ChatGPT. Your computer at home makes the image.** ChatGPT writes the prompt, your MacBook or workstation runs the model, and the picture lands back in Astria. No Astria credits are used.

<ChatGptOnPhone />

1. **Once:** add the [Astria plugin to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ac690fa51a88191959b2f3594c3cec3) and sign in to Astria.
2. **On your computer:** leave Astria open in Chrome.
3. **On your phone:** open ChatGPT, type **@Astria**, and ask for a free model by name.

Copy this to try it:

> @Astria Use the free Bonsai model on my computer. Two women in silk evening gowns on a palazzo staircase, luxury resort campaign, warm afternoon light.

It works for voice-overs with Phonon and music with ACE-Step too. **Say “free” or name the model,** because Astria also has paid cloud models. Plugin access depends on your ChatGPT plan and region.

## Ask once. Get the whole batch. {#chat}

Connect Astria to a chat assistant such as ChatGPT or Claude. Ask for “12 stickers and a podcast”. It writes each prompt and hands the jobs to your computer. The connection is called MCP: think of it as a plug between the chat and Astria.

<ChatRunsTheBatch />

**A real example:** we asked ChatGPT to turn a social feed into a two-host news podcast. It read the posts, wrote the script, and sent each line to our computer as a separate voice clip. The bag podcast on this page was made the same way, and so was this batch of stickers:

<figure className="benchmark-card--source">
  <img src="/articles/img/free-ai-models-in-your-browser/bonsai-stickers.webp" alt="Twelve gold and butter yellow stickers: evening bag, martini, lipstick, sunglasses, disco ball, sandal, perfume, sale badge, hand mirror, gold disc, moon and gift box" width="1920" height="1440" loading="lazy" style={{width: '100%', height: 'auto'}} />
  <figcaption>Twelve stickers for the bag launch, all made with Bonsai on our computer.</figcaption>
</figure>

> Die-cut vinyl sticker of a small gold chainmail evening handbag made of round hammered gold discs, each with a tiny black stone, slim gold chain strap. Bold clean illustration, crisp ink outlines, metallic gold and butter yellow palette, thick white sticker border, centered on a plain pale grey background, soft shadow. No text.

**To keep a set matching,** the chat changes only the first sentence and repeats the rest. **Watch out for words:** “SALE” came out right, “NEW IN” and “THANK YOU” did not. Add words in your design tool.

## Questions

**Is it really free?** Yes. Your computer does the work, so generating with these models costs nothing. Cloud models are paid: see [pricing](https://www.astria.ai/pricing).

**Do my files stay on my computer?** The model runs on your computer, but the result is saved to your Astria account like any other, so you can open it anywhere.

**Why is the first time slow?** That is the download. It happens once per browser.
