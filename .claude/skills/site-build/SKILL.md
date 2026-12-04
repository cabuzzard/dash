---
name: site-build
description: Build a conversion microsite for a real business — research, brief, brand, build, visuals, one action, review, deploy. The Duncan Rogoff process, one site, one action, mobile first.
---

# Site-build skill

Build a conversion microsite for a real business, the Duncan Rogoff way.
Source: his masterclass summary, "Building $10,000 Websites and Micro-SaaS
Products With AI" (Claude Code Club, ~1h 51m), as Evan pasted it Dec 3, 2026.
Nothing here invents a price, link, CTA, or brand value — every client fact
comes from the brief and the brand file, both filled in per job.

## The point

Sell a business outcome, not hours of programming. A site is worth money
because it produces qualified leads, sales, bookings, inquiries, confidence,
and conversions. One site, one action, mobile first.

## The 7 steps, in order

1. **Research the business and its customers.** Pull the business's existing
   site for its brand and wording. Find what customers actually complain
   about, want, and object to, in their own words. Save it in
   `briefs/<client>-research.md`.
2. **Write a short brief.** Use `brief-template.md`. Who it's for, what the
   site should make them do, the offer. No brief, no build.
3. **Grab the brand.** Colors, logo, fonts, photos, testimonials — into
   `brand/<client>-brand.md` (see `brand-file-template.md`). If a value is
   missing, leave it blank and ask; never guess a color or a testimonial.
4. **Build it with Claude Code.** Hand it the brief, the brand file, and the
   research, plus a design skill so it doesn't look generic. Use 21st.dev
   parts for the hero, testimonials, and pricing.
5. **Make the visuals.** A few AI images and video, all in one consistent
   style, locked by the brand file — same palette, same look, every asset.
6. **Build it around one action.** One button, mobile first. Test the phone
   layout, the buttons, and the form. If the action isn't obvious on a phone,
   the site isn't done.
7. **Check the whole thing reads as one story, then put it live** with
   GitHub and Vercel. After the first build, save what worked here so the
   next site in the same industry is a repeat, not a rebuild
   (e.g. an industry skill like `/hvac`: URL in, brand + research + site out).

## The agents (one job each, run together)

- **Research agent** — pulls the existing site, finds what customers say,
  want, and worry about.
- **Brief agent** — turns that research into the development brief.
- **Brand agent** — extracts colors, logo, fonts, photos, testimonials into
  the brand file.
- **Build agent** — Claude Code, builds the site from brief + brand +
  research.
- **Media agents** — generate the images and video in one consistent style.
- **Review agent** — checks the whole site as one experience; tests mobile
  layout, buttons, and forms.

The `/build-site` plugin runs several build agents at once to make competing
versions, and one agent picks the best. That is a plugin, not a skill.

## Skills this draws on

- Anthropic's front-end design skill — typography, color, animation, spacing,
  visual design.
- The Taste design skill — a second design skill the instructor references.
- The mobile microsite skill — the five-stage reusable process for
  conversion microsites.
- Custom site-building skills — e.g. one that requires a set nav, lead form,
  typography system, and CTA placement on every site.
- Industry skills — e.g. `/hvac`, which pulls a company's brand, researches
  the industry, and builds the site from just a URL.
- The skill creator — the meta-skill that builds other skills.
- The reusable set — brand extraction, market research, website development,
  content writing.

## Done means

- One action, obvious on a phone.
- Copy in the customer's words, from the research — not invented.
- Brand values all from the brand file; blanks still blank, not guessed.
- Phone layout, buttons, and form tested.
- Deployed on GitHub + Vercel, link on record.
