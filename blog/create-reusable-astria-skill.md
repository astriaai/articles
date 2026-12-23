---
title: "How to Create a Reusable Astria Skill"
description: "Create a match-cut video, refine it with your agent, then extract a reusable Astria skill and test it with fresh references."
slug: create-reusable-astria-skill
date: 2026-11-05
image: /img/reusable-skills/skills-gallery-cover.png
authors: [astria]
tags: [guides]
keywords: [create an Astria skill, reusable workflow, match-cut video, AI agent, create_skill]
---

import ArticleLanguages from '@site/src/components/ArticleLanguages';

<!-- truncate -->

<ArticleLanguages slug="create-reusable-astria-skill" />

## Examples from earlier skill development sessions

These four videos come from the November 4–5, 2026 Match Cut, Song and UGC Try-on development sessions, including Music Duo. They show the kinds of formats a skill can guide, along with issues found during those sessions. Use the controls to play sound.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem', margin: '1.5rem 0 2rem'}}>
  <div>
    <h3>Music Duo</h3>
    <video controls playsInline preload="none" poster="https://mp.astria.ai/cdn-cgi/image/width=640,fit=scale-down,format=auto,quality=82,metadata=none,onerror=redirect/weuiwld9mfspk71s4ysa5iw33l6o" aria-label="Music Duo skill example" style={{display: 'block', width: '100%', aspectRatio: '3 / 4', objectFit: 'contain', background: '#111', borderRadius: '0.5rem'}}>
      <source src="https://mp.astria.ai/qzo6sv0oomp4rczc60q2opeg6w8j" type="video/mp4" />
      <a href="https://mp.astria.ai/qzo6sv0oomp4rczc60q2opeg6w8j">Watch the Music Duo example</a>
    </video>
    <p style={{marginTop: '0.75rem'}}>Music Duo: the drum-led test from the Song session. Its review still found synchronization and clothing issues.</p>
  </div>
  <div>
    <h3>Song</h3>
    <video controls playsInline preload="none" poster="https://mp.astria.ai/cdn-cgi/image/width=640,fit=scale-down,format=auto,quality=82,metadata=none,onerror=redirect/sut68xouao8q0rxyo9utnoa2011g" aria-label="Song skill example" style={{display: 'block', width: '100%', aspectRatio: '3 / 4', objectFit: 'contain', background: '#111', borderRadius: '0.5rem'}}>
      <source src="https://mp.astria.ai/xnhvskc215fo2vm9vv4z2xg5ao7s" type="video/mp4" />
      <a href="https://mp.astria.ai/xnhvskc215fo2vm9vv4z2xg5ao7s">Watch the Song example</a>
    </video>
    <p style={{marginTop: '0.75rem'}}>Song: the third test film, with explicit lyrics in the video prompt. Framing and the end of the sung line still needed work.</p>
  </div>
  <div>
    <h3>Match Cut</h3>
    <video controls playsInline preload="none" poster="https://mp.astria.ai/cdn-cgi/image/width=640,fit=scale-down,format=auto,quality=82,metadata=none,onerror=redirect/lxfthniwjmo4itw9ar8x3517o2v9" aria-label="Match Cut skill example" style={{display: 'block', width: '100%', aspectRatio: '3 / 4', objectFit: 'contain', background: '#111', borderRadius: '0.5rem'}}>
      <source src="https://mp.astria.ai/f9pbm7l1n2e3q7b446a52m7k96h2" type="video/mp4" />
      <a href="https://mp.astria.ai/f9pbm7l1n2e3q7b446a52m7k96h2">Watch the Match Cut example</a>
    </video>
    <p style={{marginTop: '0.75rem'}}>Match Cut: the motion-master version. Its cut review found better stride continuity, with framing and garment differences still present.</p>
  </div>
  <div>
    <h3>UGC Try-on</h3>
    <video controls playsInline preload="none" poster="https://mp.astria.ai/cdn-cgi/image/width=640,fit=scale-down,format=auto,quality=82,metadata=none,onerror=redirect/hkj4j3bsdysnoki0gqw2yjpv1drf" aria-label="UGC Try-on skill example" style={{display: 'block', width: '100%', aspectRatio: '3 / 4', objectFit: 'contain', background: '#111', borderRadius: '0.5rem'}}>
      <source src="https://mp.astria.ai/viwn46914j62izbu9u3yph0x7iug" type="video/mp4" />
      <a href="https://mp.astria.ai/viwn46914j62izbu9u3yph0x7iug">Watch the UGC Try-on example</a>
    </video>
    <p style={{marginTop: '0.75rem'}}>UGC Try-on: draft 9, with numbered changing shots and approved music. Some complete outfits were still shown too briefly.</p>
  </div>
</div>

Skills are sets of instructions that an AI agent or large language model (LLM) can follow to use tools and work through a complex creative process. With image and video generation tools, an agent can review your product references, brand DNA and existing materials, develop a creative idea within your brief, generate images, turn them into video, pair the result with music, add narration and more.

The useful part is the direction you give it: the context, creative choices and checks that make the result right for your brand. Once you have a process you like, a skill lets you reuse those instructions on a new project.

In this article, we'll use **match-cut video** as an example. It's a familiar technique in Hollywood filmmaking: a cut connects shots through a matching movement, shape or composition. Here, we'll focus on making the same action feel continuous across several cuts, even when the scene, outfit or actor changes.

**Start by making one example. Refine it, then ask the agent to turn the successful workflow into a skill.**

![Astria Skills gallery showing Create Lookbook, In The Bag, Day In A Life, UGC Try On, Song and Match Cut](/img/reusable-skills/skills-gallery-cover.png)

## 1. Describe the first example

Open a chat in the Astria workspace for the brand you're working with. Give the agent a concrete creative brief and let it ask for the references it needs. You can also work through a [connected assistant](https://www.astria.ai/mcp) with Astria's tools available.

You don't need to write a skill yet. Start with a request like this:

> Create a match-cut scene using references I provide. Use the ask tool to ask me for the product and character references you need.
>
> Make the action feel continuous across different scenes. If I provide multiple characters, consider how to pair the products and characters across those scenes so the movement carries through each cut.
>
> Review the workspace we're working in, including its branding and existing materials, and match the creative direction to it. Propose a simple action and scene sequence that fit the brand, then create one draft.

A little context makes this brief more useful. You might add: “This is for our autumn outerwear launch. Keep it understated, with city locations and a steady walking action.” The agent then has a reason for its choices of setting, movement and mood.

Supply the requested references and clarify which products belong with which characters. If a pairing is open to interpretation, let the agent propose it. For example, one person might begin a step in a courtyard and another finish it on a station platform, with their body position and direction of travel aligned at the cut.

Keep the first example small enough to review. One clear action across a few scenes gives you something concrete to improve.

## 2. Review and revise the result

Watch the draft at normal speed, then look more closely at the cuts. Does the movement continue naturally? Do the products still match their references? Does the idea feel like it belongs to the workspace's brand?

Ask for specific adjustments where needed:

> The second cut feels like the walk restarts. Match the leg position and direction of movement on both sides of that cut, and keep the camera distance consistent.

> The jacket's shape changed in the final scene. Keep its silhouette and details faithful to the reference, and make the whole outfit visible.

> The locations feel too polished for this brand. Use more everyday city settings while keeping the same action and pacing.

Review the next version and repeat as needed. If a shot is doing too much, simplify the action or reduce the number of scenes. Add music or narration when it serves the creative idea; neither needs to become a requirement for every match-cut video.

The earlier Match Cut development session illustrates why review matters. Its motion-master version improved stride continuity, but also carried over a clipped bicycle wheel and changed garment details. Better transitions alone didn't make the whole result ready.

## 3. Extract the skill once you're happy

Once you have a result and a process you want to repeat, ask the agent to extract the workflow from the conversation:

> Turn the workflow we just refined into a reusable skill. Use `create_skill` with the name `match-cut`, if that name is available, and save it in this workspace. If the name is taken, use a unique name such as `my-brand-match-cut`.
>
> Include how to ask for references, review the workspace's branding, pair products with characters, plan a continuous action, generate the scenes and review the cuts. Carry forward the useful corrections we made.
>
> Keep the instructions concise. Treat this example's people, products and locations as inputs for each run, rather than fixed requirements. Describe when to use the skill and what a successful result should look like.

The agent can write the instructions from the work you've already done. You don't need to turn the conversation into a technical specification yourself.

`create_skill` saves a private personal or workspace skill; saving it does not run it or publish it publicly. Skill names are globally unique lowercase slugs, so use the name returned by the tool for your next test. Workspace members can read and edit a workspace skill.

Read the saved instructions. They should explain the decisions worth repeating: what to ask for, how to use brand context, what should stay continuous and how to review the result. Keep one-off choices, such as a particular actor or courtyard, out of the reusable rules unless they are deliberately part of your format.

## 4. Test it on a separate example

Start a **new chat** in the intended workspace and invoke your saved skill by name. A fresh conversation helps reveal whether the instructions contain what the agent needs without relying on the original chat history.

For example, if your first film used one person and several jackets, try two characters and a different set of products:

> Use my `my-brand-match-cut` skill to create a new example for this workspace. Ask me for fresh references. This time, use two characters and a different product set, and propose a continuous action that fits them and the brand.

Replace `my-brand-match-cut` with the actual saved name. Let the agent work from the skill, supply the new inputs and review the finished output.

Check whether it:

- Asked for missing references and established which products belong to each character.
- Used the current workspace's branding instead of carrying over the first example's creative choices.
- Maintained the action, camera relationship and direction of movement across cuts.
- Preserved the products and gave them enough time and space to be seen.
- Applied the useful corrections from your first round of revisions.

A second example is a test of reuse. It should work with new inputs without needing you to repeat the original conversation.

## 5. Strengthen the instructions through testing

When the new example exposes a gap, ask the agent to update your saved skill with the lesson:

> Update `my-brand-match-cut` using `update_skill`. When multiple characters are supplied, establish the product-to-character pairing before generation. Check body position and direction of travel at each cut. Keep the existing instructions concise and remove anything this change makes redundant.

Then run another example that exercises the changed instruction. Try variations that matter to your work: one character versus several, a new product category, or a brief with a different mood. If the skill is intended for multiple brands, test it in another workspace too.

Make changes in response to observable problems. If a character gets the wrong product, clarify the pairing step. If the agent repeats the first film's locations, make the distinction between brand guidance and example-specific choices clearer. Avoid turning every creative choice from one successful film into a permanent rule.

A saved edit still needs a test. Keep refining until the workflow handles your common briefs reliably, and continue reviewing each new result.

## Read the real files

For complete examples of instructions developed in earlier sessions:

- <a href="/articles/downloads/reusable-skills/ugc-try-on-skill.zip" download="ugc-try-on-skill.zip">UGC Try-on SKILL.md (.zip)</a> — the unedited file at revision `64438ce`.
- <a href="/articles/downloads/reusable-skills/match-cut-skill.zip" download="match-cut-skill.zip">Match Cut SKILL.md (.zip)</a> — revision `8b2d9e2`, with two relative-cost phrases omitted. Use the [current pricing page](https://www.astria.ai/pricing) for generation pricing.

These files require Astria tools and the helper skills named in their frontmatter. Their instructions describe intended behavior; the development videos show why checking the result remains part of the workflow.
