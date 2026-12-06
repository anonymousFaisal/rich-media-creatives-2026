# Nagad Mega Campaign — Rich Media Creative Concepts

Dec 6, 2026 · @Reachable Creative

## Overview

The recommendation: run the whole campaign on one platform idea, **The Shutter**, with four executions under it, each tied to a phase or a format. All five ideas share one end card, so they read as one campaign over 12 weeks.

**The brief in short**

- **Brand:** Nagad. Nationwide mega campaign for acquisition, churn-back and retention; the goal is to keep customers transacting through the whole period, with Eid-ul-Fitr folded in.
- **Mechanic:** any eligible transaction gives a chance to win; more transactions, more chances.
- **Prizes:** 8 motorbikes and 8 iPhones, 2 rewards every week for 8 weeks, handed over by mega influencers.
- **Dates:** pre-launch 20 Dec 2026, launch 25 Dec 2026, end 15 Mar 2027.
- **Ask from partners:** interactive, gamified and rich media work; influencer amplification; first-of-its-kind, award-worthy executions.

**Insight**

Customers make many small Nagad transactions every week (recharge, bills, send money), but a lucky draw feels like a lottery that always goes to someone else, because they never see their own chances grow. Every execution below makes a transaction feel like a visible chance.

**Why one platform**

Competitors already give away motorbikes and iPhones, so a bike and a phone on a banner do not set Nagad apart. A Dhaka shop shutter that goes up a little more each week is local, ownable and carries all three phases, the weekly winners and the influencer content in one device.

**The five ideas**

| # | Idea | Role | Main format | Phase |
| --- | --- | --- | --- | --- |
| 1 | The Shutter | Campaign platform | Full takeover, floating, banners | All |
| 2 | Eid Salami Envelope | Eid finale | Takeover, floating | Phase 03 |
| 3 | Phone to Prize Reveal | Always-on explainer | Floating, 300x250, 320x480 | All |
| 4 | Carrom Queen | Engagement game | Floating, takeover | Phase 02 |
| 5 | Nagad Ladders Board | Engagement game | Floating, takeover | Phase 02 |

Assumptions: formats and channels were not named in the brief, so this plan covers publisher script-tag takeovers on Bangla news portals plus DSP/GDN floating and banners. Copy is in Bangla with English glosses.

## Phase map

The Shutter runs the full 12 weeks, from 20 December to 15 March, and the other four ideas plug into its phases.

&#91;embedded content: campaign phases · 4 phases, 5 ideas\]

The two games rotate through the 8 sustenance weeks so the campaign stays fresh, and every execution ends on the same end card: the shutter half-up with the week's 2 prizes inside.

## Idea 1: The Shutter (শাটার উঠবে)

A Dhaka shop shutter is the campaign: every transaction is a push that lifts it, and every week it goes up on 2 more prizes behind it.

**Core line:** "আপনার লেনদেনই চাবি" (Your transaction is the key)

**Hook (0–2 s):** a rusty corrugated metal shutter slides down over the news page. Light leaks through the slats, a padlock hangs on it, then it rattles as if something inside revved its engine.

### By phase

**Pre-launch (20–25 Dec): locked shutter**

- Takeover and floating show the shutter locked, with chalk graffiti "২৫ ডিসেম্বর" (25 December).
- Tap the shutter: it shakes and a headlight flashes through the slat gaps. A peek, no reveal.
- Copy: "ভেতরে কী? ২৫ ডিসেম্বর শাটার উঠবে" (What's inside? The shutter goes up on 25 December)

**Launch (25 Dec): the shutter goes up**

- Full takeover. The user drags up; the shutter rolls into its drum with a ratchet feel.
- Behind it: a garage with 16 bays, 8 bikes and 8 iPhones, under warm lights.
- Copy: "প্রতি সপ্তাহে ২টি। ৮ সপ্তাহ। আপনার লেনদেনই চাবি।" (2 every week. 8 weeks. Your transaction is the key.)
- CTA: "নগদে লেনদেন করুন" (Transact with Nagad)

**Sustenance (Jan–Feb): weekly bays**

- The ad works out the current week from the date.
- Past bays show "পুরস্কার দেওয়া হয়েছে" (prize handed over). This week's 2 bays are lit.
- Once a winner is confirmed, that bay plays the influencer handover clip.
- Weekly line: "এই সপ্তাহে খুলছে আরও ২টি" (2 more open this week)

**Eid (25 Feb–15 Mar): the last shutter**

- The shutter wears fairy lights and a crescent moon.
- The final 2 bays become "শেষ শাটার" (the last shutter), and the last bay opens on the Salami Envelope (Idea 2).

### Takeover timeline (launch version)

| Time | What the user sees | What the user does |
| --- | --- | --- |
| 0–2 s | Shutter slides over the page, light leaks, rattle | Watches |
| 2–4 s | Hand icon and "টেনে তুলুন" (drag it up) on the handle | Drags up (auto-lifts after 4 s if idle) |
| 4–7 s | Shutter rolls into its drum, garage lights flicker on bay by bay | Watches |
| 7–10 s | 16 bays, this week's 2 glowing, headline and CTA | Taps CTA or closes |

### Look and motion

- **Look:** corrugated metal texture with rust and posters, warm sodium streetlight orange in Nagad's colour family, stencil-style Bangla type.
- **Signature move:** the shutter roll. Each slat goes over the drum in turn, with `steps()` ratchet clicks while dragging, then an `elastic.out` overshoot and bounce as it settles.
- **Supporting moves:** garage tube lights flicker on one bay at a time; dust particles in the light shafts; the bike's headlight sweeps the frame.
- **GSAP:** Draggable for the lift, timeline with labels per phase state, CustomEase for the ratchet, light canvas particles for dust.
- **Sound (tap to unmute):** shutter rattle, ratchet clicks, one engine rev.

### Influencer integration

Each weekly winner's bay becomes a video window for the influencer handover clip. Pairs with the Peephole idea (from the earlier round) if Nagad wants the handover shot from the winner's door.

### Formats

- **Full takeover:** the full story above.
- **Floating 300x600:** a narrow shutter; tap to lift halfway and see this week's 2 bays.
- **Banners:** frame 1 locked shutter, frame 2 shutter half-up with light pouring out, frame 3 prizes and CTA. End frame = shutter half-up, which is also the backup image.

**Why it is strong:** one ownable, local device carries all three phases and the influencer content. **Risk:** the weekly live state needs a confirmed winner schedule from Nagad.

## Idea 2: Eid Salami Envelope (এবারের সালামি, একটু বড়)

For Phase 03 only: the classic Eid salami envelope is the ad, and what is inside is the last weeks' bike or iPhone.

**Core line:** "এবারের সালামি, একটু বড়" (This year's salami is a bit bigger)

**Hook (0–2 s):** a crisp festive envelope with a ribbon slides onto the page, visibly too fat for what an envelope should hold. It wobbles once, as if something inside is pushing.

### Takeover and floating timeline

| Time | What the user sees | What the user does |
| --- | --- | --- |
| 0–2 s | Envelope slides in, wobbles, a gold edge glints | Watches |
| 2–4 s | Dotted tear line along the top, "ছিঁড়ে খুলুন" (tear it open) | Swipes along the tear line (auto-tears after 4 s if idle) |
| 4–7 s | Paper rips with a jagged edge; banknote-style paper slips out first, then a bike key, then an iPhone rises out | Watches |
| 7–10 s | Prizes settle in front of the open envelope, crescent moon and lights behind, headline and CTA | Taps CTA or closes |

### Look and motion

- **Look:** festive paper with a subtle Eid pattern, gold foil edge, Nagad colours, crescent moon and string lights in the background, soft night-blue sky.
- **Signature move:** the tear. The torn edge follows the user's finger (a clip-path or SVG mask driven by Draggable), with small paper fibres and a curl on the torn flap.
- **Supporting moves:** banknote-style paper flutters out with a little physics; the bike key spins once and catches the light; the iPhone rises with a slow push-in.
- **Sound (tap to unmute):** paper rip, a soft chime when the prize appears.

### Copy

- Headline: "এবারের সালামি, একটু বড়" (This year's salami is a bit bigger)
- Support: "ঈদের আগে শেষ ২ সপ্তাহ, শেষ পুরস্কার" (Last 2 weeks before Eid, the last prizes)
- CTA: "নগদে সালামি পাঠান" (Send salami with Nagad), or "নগদে লেনদেন করুন" (Transact with Nagad)

### Link to the platform

The final shutter bay opens on a giant salami envelope, so the platform ends on the Eid moment. The envelope also nudges the real Eid behaviour of sending salami through Nagad, which is a transaction in itself.

### Formats

- **Full takeover:** the full tear interaction.
- **Floating 300x600 or 250x450:** the envelope sits in the corner; tear to reveal.
- **Banners:** frame 1 fat envelope, frame 2 envelope half torn with light, frame 3 prizes and CTA.

**Why it is strong:** it is the most culturally exact moment in the campaign, and it ties the reward to a habit people already have. **Risk:** Eid-ul-Fitr 2027 depends on the moon, so the final week's copy needs a flexible date.

## Idea 3: Phone to Prize Reveal (floating)

A phone completes a Nagad transaction, and the success tick sets off a prize-pool reveal: the bike and the iPhone jump out from behind the phone and land in front of it.

**Core line:** "প্রতিটি লেনদেনে +১ চান্স" (+1 chance with every transaction)

**Hook (0–2 s):** a phone slides up into the corner with the Nagad app mid-payment, the progress ring already turning.

### Floating timeline (300x600)

| Time | What the user sees |
| --- | --- |
| 0–2 s | Phone slides in; the screen shows a clean Nagad payment (recharge, bill or send money) |
| 2–3 s | Progress ring completes; "লেনদেন সফল" (Transaction successful) tick pops |
| 3–5 s | The tick sends out a shockwave; the phone tilts back slightly in 3D |
| 5–7 s | The bike jumps out from behind the phone on the left, the iPhone on the right, each on an arc, landing in front with squash and settle |
| 7–9 s | A "+১ চান্স" chip flies from the tick to a chance counter |
| 9–10 s | Headline and CTA; end frame holds |

### Look and motion

- **Look:** clean, premium product-style scene. Nagad colours, soft gradient backdrop, a blurred light behind the prizes so they read as in front of the phone.
- **Signature move:** the side jump. Prizes come out from behind the phone with anticipation (a small dip), arc out sideways, overshoot the landing, then settle; one lands a beat after the other, like characters walking on in a prize-pool reveal.
- **Depth:** the phone's 3D tilt plus scale and blur on the prizes as they pass from behind to in front. CSS 3D transforms on the phone, z-order swap on the prizes at the peak of the arc.
- **Variants:** rotate the transaction on the phone screen (recharge, bill pay, merchant pay, send money) so each impression also shows one more eligible service.

### Copy

- Headline: "লেনদেন যত, চান্স তত" (More transactions, more chances)
- Support: "৮ সপ্তাহে ৮টি বাইক + ৮টি আইফোন" (8 bikes + 8 iPhones in 8 weeks)
- CTA: "নগদ অ্যাপ খুলুন" (Open the Nagad app)

### Formats

- **Floating 300x600 / 250x450:** the full sequence.
- **300x250 and 320x480:** phone on one side, prizes jump to the other.
- **Eid version:** the screen shows a salami transfer, and the prizes arrive with string lights in the background.

### Notes

- The phone screen follows Nagad's real app UI, cleaned up. It must read as an ad scene, never as a real system notification.
- To pass the competitor swap test, the success tick shockwave and the chance counter carry the Nagad identity, not the prizes.

**Why it is strong:** the clearest explanation of the mechanic, and easy to adapt to every size. **Risk:** on its own it is the least distinctive idea, so it relies on motion craft and the shared end card.

## Idea 4: Carrom Queen (কুইন পকেটে)

A one-shot carrom game where the red Queen is Nagad: whatever shot the user plays turns into a trick shot that pockets the Queen, and the follow-up "cover" shot is a real Nagad transaction.

**Core line:** "কুইন পকেটে! এবার কভার করুন।" (Queen's in! Now cover it.)

**Why carrom:** carrom is played in homes and tea stalls across Bangladesh, and the red piece is the Queen. The carrom rule that a pocketed Queen must be "covered" by the next shot is the campaign message: your cover shot is one Nagad transaction.

**Hook (0–2 s):** a top-down wooden carrom board fills the frame with a soft overhead lamp. The striker clicks into place on the baseline and the red Queen pulses once in the centre.

### Gameplay

1. **Aim:** drag back from the striker; an aim line shows direction, the drag length sets power.
2. **Shoot:** release. The striker really travels where the user aimed.
3. **The trick:** at the first rebound, the game takes over with the pre-authored trick path closest to the user's angle and power (2–4 bank shots, off a white coin, off the cushion).
4. **The pocket:** slow motion on the last bank. The Queen rolls around the pocket lip, hangs for a beat, and drops.
5. **Lucky moment:** speed snaps back, coins jump, a stamp lands: "কুইন পকেটে!" (Queen pocketed!)
6. **Cover:** a second striker appears with "এবার কভার করুন" (Now cover it). Tapping it shows the cover card: "আপনার কভার শট = একটা নগদ লেনদেন" (Your cover shot = one Nagad transaction), then the CTA.

### Timeline

| Time | What happens |
| --- | --- |
| 0–2 s | Board appears, striker clicks in, Queen pulses |
| 2–5 s | User aims and shoots (auto-shot after 5 s if idle) |
| 5–8 s | Trick path, slow-motion lip roll, drop |
| 8–10 s | "Lucky" stamp, cover card, CTA |

### Making the trick feel like the user's shot

- Author 4–6 trick paths in advance. The game picks the one closest to the user's angle and power, so the shot always starts where they aimed.
- No physics engine: the paths are fixed timelines (MotionPath), which guarantees the result and keeps it light on budget Android.
- A slight random wobble on rebounds keeps repeat plays from looking identical.

### Look and motion

- **Look:** warm wood grain, chalky powder on the board, worn corner pockets, a single overhead lamp with soft vignette. The Queen in Nagad red-orange with a small embossed Nagad mark.
- **Signature move:** the slow-motion lip roll before the drop, then a hard snap back to full speed.
- **Supporting moves:** powder puffs on each strike, coins knocked with small spins, a camera push-in on the pocket.
- **Sound (tap to unmute):** carrom clacks, a soft board slide, a crowd-style "oooh" on the lip roll.

### Copy

- Headline: "ভাগ্য আজ আপনার দিকে" (Luck is on your side today)
- Message: "প্রতিটি লেনদেনে ভাগ্য আরও বাড়ে" (Your luck grows with every transaction)
- CTA: "নগদে কভার করুন" (Cover it with Nagad)
- Small line: "শুধু খেলা, পুরস্কারের চান্স শুধু লেনদেনে" (Just a game; prize chances come only from transactions)

### Formats

- **Floating 300x600:** full game, board seen top-down.
- **Full takeover:** bigger board, the page dims like a lamp-lit room.
- **Banners (non-interactive):** a pre-played trick shot as a 6-second animation, ending on the Queen in the pocket and the CTA.

**Why it is strong:** local, instantly understood, and the "cover" rule ties play to transacting in one line. Most likely to be played twice and shared. **Risk:** the game must never suggest that a game score affects the real draw.

## Idea 5: Nagad Ladders Board (লেনদেনের সিঁড়ি)

A Nagad-themed board game where the dice faces are transactions: every roll is a transaction that moves you up the board, and ladders lift you toward the prize rows. No snakes, so nobody loses inside a reward campaign.

**Core line:** "প্রতিটি লেনদেন এক ধাপ উপরে" (Every transaction is a step up)

**Why not classic snakes and ladders or Monopoly:** a snake means losing, which is the wrong feeling for a reward campaign, and Monopoly's look is too recognisable to borrow. A ladders-only board keeps the climbing story and stays Nagad's own.

**Hook (0–2 s):** a board unfolds on the page like a paper game board, and a big Nagad-coloured die drops onto it with a bounce.

### The board

- **8 rows = 8 weeks.** The board mirrors the real campaign. Each row ends in 2 prize squares, one bike and one iPhone.
- **The current week's row glows,** worked out from the date. Past rows show "পুরস্কার দেওয়া হয়েছে" (prize handed over).
- **Ladders** sit on some transaction squares and lift the token up a row.
- **The token** is a small Nagad-orange piece, or a tiny motorbike.

### The die

Six faces, each an eligible Nagad service with a simple icon:

1. মোবাইল রিচার্জ (Mobile recharge)
2. বিল পে (Bill pay)
3. সেন্ড মানি (Send money)
4. মার্চেন্ট পেমেন্ট (Merchant payment)
5. অ্যাড মানি (Add money)
6. সালামি / গিফট (Salami / gift), switched to a seasonal face for Eid

Every roll shows a real Nagad service, so the game quietly teaches which transactions count.

### Gameplay (2–3 rolls, under 10 s)

1. Tap or flick the die. It tumbles in 3D and lands on a transaction face.
2. The token hops forward square by square, each hop with a small squash.
3. The second roll always lands on a ladder square: the token climbs a row with a camera tilt up the board.
4. The token reaches the glowing current-week row; the 2 prize squares light up.
5. End card: "আরও লেনদেন, আরও উপরে" (More transactions, further up) and CTA.

### Timeline

| Time | What happens |
| --- | --- |
| 0–2 s | Board unfolds, die drops |
| 2–4 s | Roll 1, token hops |
| 4–7 s | Roll 2, ladder climb |
| 7–10 s | Prize row lights up, end card |

### Look and motion

- **Look:** a paper or cardboard board-game look with print texture, slightly worn edges, Nagad colours, Bangla numerals on the squares.
- **Signature move:** the ladder climb. The token runs up the ladder rungs with stepped timing while the camera tilts up the board in 2.5D.
- **Supporting moves:** 3D die tumble with a bounce and settle; squares flip to show the transaction icon as the token lands.
- **Alternative skin:** if the team wants something more instantly familiar, use a Ludo-style look (token runs home, home = prize). The ladders board tells the climb story better.

### Copy

- Headline: "প্রতিটি লেনদেন এক ধাপ উপরে" (Every transaction is a step up)
- End card: "আরও লেনদেন, আরও উপরে" (More transactions, further up)
- CTA: "নগদে লেনদেন করুন" (Transact with Nagad)
- Small line: "শুধু খেলা, পুরস্কারের চান্স শুধু লেনদেনে" (Just a game; prize chances come only from transactions)

### Formats

- **Floating 300x600:** tall board, the best fit.
- **Full takeover:** the board unfolds across the page.
- **Banners:** a pre-played roll and ladder climb; 728x90 works as a horizontal board strip.

**Why it is strong:** the mechanic matches the campaign almost exactly (transaction = move, 8 rows = 8 weeks). **Risk:** board games can run long; it has to stay at 2–3 rolls.

## Feasibility, delivery and guardrails

All five ideas can be built in HTML5, CSS and GSAP. The only dependencies on Nagad are the weekly winner schedule and the handover clips.

Key: Ready = fits usual specs as is. Check = something to confirm. Stretch = needs a different delivery path or extra effort.

| Idea | Status | What it needs | Lighter fallback |
| --- | --- | --- | --- |
| 1 The Shutter: takeover, floating, banners | Ready | Standard build | — |
| 1 The Shutter: weekly live bays | Check | Confirmed draw and handover schedule from Nagad; week worked out from date (Dhaka time); handover clips swapped in weekly as a creative update | One fixed version per phase (3 builds) |
| 2 Eid Salami Envelope | Ready | Moon-dependent Eid date in copy | Copy without a fixed date |
| 3 Phone to Prize Reveal | Ready | Nagad's real app screens for the phone UI | Stylised generic payment screen in Nagad colours |
| 4 Carrom Queen: floating and takeover | Ready | 4–6 authored trick paths; no physics engine | Single trick path |
| 4 Carrom Queen: banners | Ready | Pre-played animation | — |
| 5 Ladders Board | Ready | Date-based current row | Fixed board without week state |
| Takeovers with sound and full-page effects | Check | Publisher script tag on BD portals (Prothom Alo, Kaler Kantho, bdnews24 and others); confirm each portal's takeover spec | Floating version inside the ad frame |

### Delivery notes

- **Takeovers** run best as publisher script tags: they allow full viewport, larger assets and page-level effects. They must not break the host page and need a clear close button.
- **DSP / GDN floating and banners:** click handling per network (clickTag for GDN, network macros for DSPs, confirm per DSP). Programmatic banners usually must stop animating within 30 s, so each banner ends on a strong end frame that doubles as the backup image.
- **Sound:** browsers block autoplay audio, so every sound is tap to unmute.
- **Bangla fonts:** heavy as webfonts; subset them, or render headlines as SVG.
- **Budget Android:** test on devices first; simplify only if older phones struggle.

### Guardrails

- **Games are games.** Carrom and the board game carry a visible "শুধু খেলা" (just a game) line. A game result never implies a better chance in the real draw.
- **No fake live data.** The weekly bays and rows show only what Nagad has confirmed. No invented counters or "live" numbers.
- **No fake system screens.** The phone in Idea 3 is clearly an ad scene, not a real notification.
- **Real winners only.** Handover clips and winner bays show real, consented winners; districts rather than personal details unless Nagad clears more.

## Build spec, assets and QA

Weights follow the studio standard; network caps are noted where they apply and must be confirmed with each network.

### Build spec

| Idea | Format | Size | Channel | Click | Length | Tech | End frame |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 Shutter | Full takeover | Full viewport | Publisher script tag | Publisher click URL | \~10 s + interaction | GSAP, Draggable, CustomEase, canvas dust | Open garage, this week's bays, CTA |
| 1 Shutter | Floating | 300x600 | DSP / script tag | Network macro | ≤ 30 s | GSAP | Shutter half-up, 2 bays |
| 1 Shutter | Banners | 300x250, 320x480, 728x90, 320x50 | DSP / GDN | clickTag / macro | ≤ 30 s, no loop | GSAP | Shutter half-up + CTA |
| 2 Salami | Takeover, floating | Full viewport, 300x600 | Script tag / DSP | Per channel | \~10 s + interaction | GSAP, Draggable, SVG mask | Prizes in front of open envelope |
| 3 Phone reveal | Floating, banners | 300x600, 300x250, 320x480 | DSP / GDN | clickTag / macro | \~10 s | GSAP, CSS 3D | Prizes beside phone + chance counter |
| 4 Carrom | Floating, takeover | 300x600, full viewport | DSP / script tag | Per channel | \~10 s + interaction | GSAP, Draggable, MotionPath | Queen in pocket, cover card |
| 5 Ladders | Floating, takeover | 300x600, full viewport | DSP / script tag | Per channel | \~10 s + interaction | GSAP, CSS 3D die | Prize row lit, CTA |

Network caps to note: GDN HTML5 ZIP up to 600 KB; DV360 animation up to 30 s; confirm everything else with the network.

### Asset list

| Asset | Used in | Spec |
| --- | --- | --- |
| Motorbike cut-out | All | Transparent PNG/WebP, about 1200 px wide, 3/4 front view |
| iPhone cut-out | All | Transparent PNG/WebP, about 1000 px tall, front and angled |
| Nagad logo and wordmark | All | SVG |
| Nagad brand fonts | All | From Nagad's guideline; Bangla and English, subset |
| Shutter texture | 1 | Tileable corrugated metal with rust, about 1080 px tall |
| Garage interior and bay lights | 1 | Layered PNG/WebP for parallax |
| Influencer handover clips | 1 | 8 clips, MP4 720p, under 10 s, muted with Bangla captions |
| Salami envelope and paper | 2 | Layered artwork for front, flap and torn edge |
| Nagad app screens | 3 | Real screens from Nagad (recharge, bill pay, send money, merchant pay, salami) |
| Carrom board, coins, Queen, striker | 4 | Top-down artwork, Queen with Nagad mark |
| Board, die faces, token | 5 | Board artwork in 8 rows, 6 transaction icons |
| Sound (optional) | 1, 2, 4 | Shutter rattle, ratchet, engine rev, paper rip, carrom clack; short MP3s |

### QA checklist

- [ ] Clicks fire on every network (clickTag and each DSP macro tested)
- [ ] Banners stop animating within 30 s and end on the backup frame
- [ ] Week logic correct at each week boundary in Dhaka time (UTC+6)
- [ ] Close button visible and working on every takeover and floating ad
- [ ] Sound is muted until tapped
- [ ] Bangla text renders correctly at the smallest sizes (320x50)
- [ ] Smooth on a budget Android phone and a mid-range one
- [ ] No console errors; all paths relative; HTTPS only
- [ ] "Just a game" line visible on both games

## Open questions and next steps

Six answers from Nagad unlock the weekly live versions; everything else can start now.

### Questions for Nagad

- [ ] Which day and time is each weekly draw, and when is each handover filmed?
- [ ] Which influencers hand over the prizes, and can handover clips reach us within a day or two of filming?
- [ ] Which transactions are eligible (including P2P), so the die faces and phone screens match the T&C?
- [ ] Can we name winners' districts in the ads?
- [ ] Nagad brand guideline: fonts, colour codes, logo files, and current app screens.
- [ ] Which portals and networks are booked, and which takeover specs apply?

### Next steps

1. Build the Shutter takeover mock (launch version), as the lead piece.
2. Build the Carrom Queen floating mock, to prove the trick-shot feel early.
3. Mock the Phone Reveal floating, Ladders Board and Salami Envelope.
4. Adapt the winning pieces to the banner suite and run the QA round.
