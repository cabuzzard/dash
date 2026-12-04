"""Assemble per-hub migration payloads for the schema build phase (Phase C).

Reads: home record props (before-state), hub campaign rows, hubs.design.json
(remote main), the KV values dump. Writes per-hub payload JSON + a readable
assembly note. Does NOT write to Notion — a separate step applies payloads.

Merge rules (non-drifted hubs; drifted hubs take live values for palette/fonts):
- Palette/Fonts: record value first, JSON fills gaps, KV color.*/type.* cross-checked;
  a KV value that disagrees with record+JSON goes to Noted Alternatives.
- Soul Purpose = Statement + Campaign Goal (labeled). Stands For = Key Message
  + Campaign Key Message (labeled). Audience Person = Characters + Target
  Audience (labeled). Pains = Campaign Pain Points.
- Object-valued new fields stored as compact JSON; line fields as "- key: value" lines.
- Blank stays blank (Rule 2: never invent a value).
- Legacy Holding gets the PARK groups; Noted Alternatives gets losing conflicts.
"""
import json
import os
import re
import sys

BASE = "/home/hatch/workspace/your_files/schema-build"
OUT = os.path.join(BASE, "migration-payloads-2026-12-03")
os.makedirs(OUT, exist_ok=True)

def norm_source(v):
    """Undo notion-fetch / DS-SQL Markdown rendering of a stored text value:
    <br/> for newlines, backslash escapes before Markdown-special chars,
    and linkification of bare domains. Only undoes linkification when the
    link text IS the bare host (a real [text](url) link is left alone)."""
    if not isinstance(v, str):
        return v
    v = re.sub(r"<br\s*/?>", "\n", v)
    out = []
    i = 0
    while i < len(v):
        c = v[i]
        if c == "\\" and i + 1 < len(v):
            n = v[i + 1]
            if n == "u" and i + 5 < len(v):
                try:
                    out.append(chr(int(v[i + 2:i + 6], 16))); i += 6; continue
                except ValueError:
                    pass
            if n in '"\\/bfnrt':
                out.append({"\"": '"', "\\": "\\", "/": "/", "b": "\b", "f": "\f",
                            "n": "\n", "r": "\r", "t": "\t"}[n])
                i += 2; continue
            out.append(n); i += 2; continue
        out.append(c); i += 1
    v = "".join(out)
    v = re.sub(r"\[([A-Za-z0-9._-]+)\]\(https?://\1/?\)", r"\1", v)
    # linkified bare URL: [host/path](http://host/path) -> host/path
    v = re.sub(r"\[([^\]]+)\]\(https?://\1\)", r"\1", v)
    return v


HUBS = {
    "ai-implementation": {"campaign": "AI Implementation", "cid": "3b51f7d3a4bb811e8086fa1f5f7d3597", "props": "ai-implementation", "drifted": True},
    "mountainwize": {"campaign": "Mountainwize", "cid": "3921f7d3a4bb81d7a061e31ebc2ddef1", "props": "mountainwize", "drifted": True},
    "care-gap": {"campaign": "The Care Gap", "cid": "34b1f7d3a4bb81b6a8a8fee04df94807", "props": "care-gap-dup-merged", "drifted": True},
    "multifamily-acquisitions": {"campaign": "Multifamily Acquisitions", "cid": "3d71f7d3a4bb81e0971befc5be8ee9ee", "props": "multifamily-acquisitions", "drifted": True},
    "creative-flow-guitar": {"campaign": "Creative Flow Guitar", "cid": "34b1f7d3a4bb8154b0c5e0abcaae272a", "props": "creative-flow-guitar", "drifted": False},
    "sunflower-acres": {"campaign": "Sunflower Acres", "cid": "3871f7d3a4bb814997e5f3400fc3ff57", "props": "sunflower-acres", "drifted": False},
    "home-services": {"campaign": "Home Services", "cid": "3951f7d3a4bb81659af8dc82fb56f92a", "props": "home-services-home", "drifted": False},
    "surf-vacations": {"campaign": "Surf Vacations", "cid": "3b51f7d3a4bb81ae94b3c9fe6dc63770", "props": "surf-vacations", "drifted": False},
    "build-watcher": {"campaign": "Build Watcher", "cid": "3cb1f7d3a4bb819cb6d1eac7cf629961", "props": "build-watcher", "drifted": False, "json_slug": "owners-rep"},
    "sustainable-aquarium": {"campaign": "Sustainable Aquarium", "cid": "3d41f7d3a4bb8168b7f5cbec84e5758e", "props": "sustainable-aquarium", "drifted": False},
    "construction-project-management": {"campaign": "Construction Project Management Consulting", "cid": "3e51f7d3a4bb81608920ce429cf39963", "props": "construction-pm", "drifted": False},
    "medicare-services-consulting": {"campaign": "Medicare Services Consulting", "cid": "3f41f7d3a4bb813395dfd4e95b1dfddc", "props": "medicare-services", "drifted": False},
}

BASE_TOKENS = ["bg", "surface", "ink", "ink-head", "ink-soft", "line", "sea", "deep", "deep-ink", "accent", "paper"]
EXTRA_TOKENS = ["primary", "highlight", "hero_tint", "image_bg", "contrast", "ratio", "dark_sections", "gradients"]
KV_COLOR_TO_TOKEN = {"bg": "bg", "surface": "surface", "ink": "ink", "ink_head": "ink-head",
                     "ink_soft": "ink-soft", "line": "line", "deep": "deep", "deep_ink": "deep-ink",
                     "accent": "accent", "primary": "primary", "highlight": "highlight",
                     "hero_tint": "hero_tint", "image_bg": "image_bg", "contrast": "contrast",
                     "ratio": "ratio", "dark_sections": "dark_sections", "gradients": "gradients"}
IMG_FIELDS = ["accents", "background", "camera", "cast", "composition", "expressions", "fill",
              "framing", "light", "line", "medium", "mood", "negative_space", "palette_use",
              "people", "poses", "props", "representation", "settings", "shading", "texture", "wardrobe"]
AVOID_KEYS = ["colors", "stock_ai", "subjects", "type", "visual"]
TYPE_SCALE_FIELDS = ["body_leading", "body_size", "display_case", "display_leading", "display_tracking",
                     "display_weight", "emphasis", "h1_size", "h2_size", "h3_size", "label_style",
                     "measure", "numerals"]
SPACING_FIELDS = ["spacing_scale", "section_padding", "max_width", "grid", "density"]
LAYOUT_COMP_FIELDS = ["borders", "card_style", "dividers", "hero_align", "hero_image_aspect",
                      "hero_image_frame", "hero_split", "mobile", "radius_button", "radius_card",
                      "radius_image", "shadows"]
FORMATS = ["blog_thumb", "carousel_slide", "hero", "offer_bg", "signup", "social_square", "story", "youtube_thumb"]


def load_json(p):
    with open(p) as f:
        return json.load(f)


def spec_val(spec, key):
    """KV spec field -> its 'v' (value), or None."""
    f = (spec or {}).get(key)
    if isinstance(f, dict):
        return f.get("v")
    return None


def parse_palette_json(text):
    """Extract the trailing {...} token object from a Palette text value."""
    if not text:
        return {}
    m = re.search(r"\{[^{}]*\"bg\"[^{}]*\}", text)
    if not m:
        return {}
    try:
        return json.loads(m.group(0))
    except Exception:
        return {}


def palette_text(tokens, header):
    lines = []
    if header:
        lines.append(header)
        lines.append("")
    tok_line = " · ".join(f"{t} {tokens[t]}" for t in BASE_TOKENS + EXTRA_TOKENS if t in tokens)
    if tok_line:
        lines.append(tok_line)
        lines.append("")
    lines.append(json.dumps(tokens))
    return "\n".join(lines)


def assemble(hub, live=None):
    cfg = HUBS[hub]
    props = {k: norm_source(v) for k, v in
             load_json(f"{BASE}/home-records-before/{cfg['props']}.props.json").items()}
    camp = CAMPAIGNS[cfg["campaign"]]
    jhub = JSON_HUBS[cfg.get("json_slug", hub)]
    spec = KV.get(f"design:spec:{cfg['cid']}", {}).get("spec", {})
    bgs = KV.get(f"bgscenes:{cfg['cid']}")
    hdes = KV.get("hubdesign:" + cfg.get("json_slug", hub), {})
    payload = {}
    notes = []
    alts = []
    legacy = []

    def cur(name):
        v = props.get(name)
        return v if isinstance(v, str) else ("" if v is None else str(v))

    # ---- Palette ----
    rec_tokens = parse_palette_json(cur("Palette"))
    json_tokens = dict(jhub.get("tokens", {}))
    kv_tokens = {}
    for k, tok in KV_COLOR_TO_TOKEN.items():
        v = spec_val(spec, f"color.{k}")
        if v:
            kv_tokens[tok] = v
    tokens = {}
    for t in BASE_TOKENS + EXTRA_TOKENS:
        if t in rec_tokens:
            tokens[t] = rec_tokens[t]
        elif t in json_tokens:
            tokens[t] = json_tokens[t]
            notes.append(f"Palette: token {t} filled from hubs.design.json (missing in record).")
        elif t in kv_tokens:
            tokens[t] = kv_tokens[t]
            notes.append(f"Palette: token {t} filled from KV color.* (missing in record + JSON).")
    for t, v in kv_tokens.items():
        if t in tokens and str(tokens[t]).lower() != str(v).lower():
            alts.append(f"Palette token {t}: KV color.* says {v}; record/JSON {tokens[t]} kept.")
    if live and live.get("palette"):
        for t, v in live["palette"].items():
            if t in tokens and tokens[t] != v:
                alts.append(f"Palette token {t}: live site {v} wins; recorded {tokens[t]} preserved here.")
            tokens[t] = v
        notes.append("Palette: live site wins (drifted hub); recorded values moved to Noted Alternatives.")
    header = ""
    m = re.match(r"^(.*?)(?:<br />|<br/>|\n)", cur("Palette") or "")
    if m and m.group(1).strip():
        # a first line holding hex tokens is a data line, not a prose header —
        # never keep it above the new token line (stale values would sit next
        # to live ones); the old values live in Noted Alternatives instead.
        if not re.search(r"#[0-9a-fA-F]{6}", m.group(1)):
            header = re.sub(r"<[^>]+>", "", m.group(1)).strip()
    # compare tokens, not formatting: only write when the token set changes
    if tokens != rec_tokens:
        payload["Palette"] = palette_text(tokens, header)
        notes.append(f"Palette: {len(tokens)} tokens written (was {len(rec_tokens)}).")
    else:
        notes.append(f"Palette: tokens already complete ({len(tokens)}) — unchanged.")

    # ---- Fonts ----
    rec_fonts = {}
    fm = re.search(r"\{[^{}]*\"display\"[^{}]*\}", cur("Fonts") or "")
    if fm:
        try:
            rec_fonts = json.loads(fm.group(0))
        except Exception:
            pass
    fonts = {}
    for slot in ["display", "body", "mono"]:
        if rec_fonts.get(slot):
            fonts[slot] = rec_fonts[slot]
        elif jhub.get("fonts", {}).get(slot):
            fonts[slot] = jhub["fonts"][slot]
            notes.append(f"Fonts: {slot} filled from hubs.design.json.")
    for kvk, slot in [("type.display_font", "display"), ("type.body_font", "body"), ("type.label_font", "mono")]:
        v = spec_val(spec, kvk)
        if v and slot in fonts and fonts[slot] != v:
            alts.append(f"Fonts {slot}: KV {kvk} says {v}; record/JSON {fonts[slot]} kept.")
        elif v and slot not in fonts:
            fonts[slot] = v
    if live and live.get("fonts"):
        for slot, v in live["fonts"].items():
            if slot in fonts and fonts[slot] != v:
                alts.append(f"Fonts {slot}: live site {v} wins; recorded {fonts[slot]} preserved here.")
            fonts[slot] = v
        notes.append("Fonts: live site wins (drifted hub).")
    if fonts:
        # compare font dicts, not formatting: only write when slots change
        if fonts != rec_fonts:
            old = cur("Fonts")
            hm = re.match(r"^(.*?)(?:<br />|<br/>|\n)", old or "")
            prefix = ""
            if hm and hm.group(1).strip() and "{" not in hm.group(1):
                prefix = re.sub(r"<[^>]+>", "", hm.group(1)).strip() + "\n\n"
            payload["Fonts"] = prefix + json.dumps(fonts)
            notes.append(f"Fonts: {fonts}.")
        else:
            notes.append(f"Fonts: slots already complete — unchanged.")

    # ---- Token Notes ----
    if not cur("Token Notes") and jhub.get("tokenNotes"):
        payload["Token Notes"] = json.dumps(jhub["tokenNotes"])
        notes.append("Token Notes filled from hubs.design.json.")

    # ---- Soul ----
    statement = cur("Statement")
    goal = camp.get("Campaign Goal") or ""
    purpose = statement
    if goal and goal not in purpose:
        purpose = (purpose + "\n\nCampaign goal: " + goal) if purpose else goal
    if purpose and purpose != cur("Soul Purpose"):
        payload["Soul Purpose"] = purpose
        notes.append("Soul Purpose from Statement + Campaign Goal.")
    keymsg = cur("Key Message")
    ckey = camp.get("Key Message") or ""
    stands = keymsg
    if ckey and ckey != keymsg and ckey not in stands:
        stands = (stands + "\n\nCampaign key message: " + ckey) if stands else ckey
    if stands and stands != cur("Soul Stands For"):
        payload["Soul Stands For"] = stands
        notes.append("Soul Stands For from Key Message + Campaign Key Message.")

    # ---- Audience ----
    chars = cur("Characters")
    taud = camp.get("Target Audience") or ""
    person = chars
    if taud and taud not in person:
        person = (person + "\n\nCampaign target audience: " + taud) if person else taud
    if person and person != cur("Audience Person"):
        payload["Audience Person"] = person
        notes.append("Audience Person from Characters + Campaign Target Audience.")
    pains = camp.get("Pain Points") or ""
    if pains and pains != cur("Audience Pains"):
        payload["Audience Pains"] = pains
        notes.append("Audience Pains from Campaign Pain Points.")

    # ---- Voice ----
    voice = spec_val(spec, "intent.voice")
    if voice and voice != cur("Voice Tone"):
        payload["Voice Tone"] = voice
        notes.append("Voice Tone from KV intent.voice.")
    wg = {}
    if voice:
        wg["tone"] = voice
    if wg:
        payload["Writing Guide"] = json.dumps(wg)
        notes.append("Writing Guide: tone only — POV/use/avoid have no source anywhere; left blank (no invention).")
    structure_lines = []
    for k in ["content.hero_headline", "content.hero_sub", "content.section_order"]:
        v = spec_val(spec, k)
        if v:
            structure_lines.append(f"{k.split('.')[1]}: {v}")
    if structure_lines and "\n".join(structure_lines) != cur("Voice Structure"):
        payload["Voice Structure"] = "\n".join(structure_lines)
        notes.append("Voice Structure from KV content.* (hero_headline/hero_sub/section_order).")
    # word rules / sentence patterns: no source anywhere
    notes.append("Voice Word Rules + Sentence Patterns: no source anywhere — left blank.")

    # ---- Design: image direction (Photography Direction), avoid (Visual Avoid) ----
    img_lines = []
    for f in IMG_FIELDS:
        v = spec_val(spec, f"img.{f}")
        if v:
            img_lines.append(f"{f}: {v}")
    if img_lines:
        base = cur("Photography Direction")
        add = "Image direction (KV img.*):\n" + "\n".join(f"- {l}" for l in img_lines)
        new = (base + "\n\n" + add) if base else add
        if new != base:
            payload["Photography Direction"] = new
            notes.append(f"Photography Direction: {len(img_lines)} img.* fields appended.")
    else:
        notes.append("Photography Direction: no img.* source for this hub — left as-is.")
    avoid_lines = []
    for k in AVOID_KEYS:
        v = spec_val(spec, f"avoid.{k}")
        if v:
            avoid_lines.append(f"{k}: {v}")
    avoided = jhub.get("design", {}).get("avoided") or []
    if avoided:
        avoid_lines.append("rejected looks (hubs.design.json design.avoided): " + "; ".join(avoided))
    if avoid_lines:
        base = cur("Visual Avoid")
        add = "\n".join(f"- {l}" for l in avoid_lines)
        new = (base + "\n\n" + add) if base else add
        if new != base:
            payload["Visual Avoid"] = new
            notes.append(f"Visual Avoid: {len(avoid_lines)} avoid lines appended.")
    else:
        notes.append("Visual Avoid: no avoid.* source for this hub — left as-is.")

    # ---- Design: register / logo (existing properties, keep; fill gaps) ----
    if not cur("Visual Register"):
        notes.append("Visual Register: empty and no source — left blank.")
    if not cur("Logo Text") and jhub.get("logoText"):
        payload["Logo Text"] = jhub["logoText"]
        notes.append("Logo Text filled from hubs.design.json.")

    # ---- Design: spacing / components / motion / text overlay / scale / risk / recipes ----
    sp = [f"{f}: {spec_val(spec, 'layout.' + f)}" for f in SPACING_FIELDS if spec_val(spec, "layout." + f)]
    if sp:
        payload["Design Spacing"] = "\n".join(sp)
        notes.append(f"Design Spacing: {len(sp)} layout.* fields.")
    comp = []
    sig = spec_val(spec, "ref.signature") or jhub.get("design", {}).get("signature")
    if sig:
        comp.append(f"signature: {sig}")
    for f in LAYOUT_COMP_FIELDS:
        v = spec_val(spec, "layout." + f)
        if v:
            comp.append(f"layout.{f}: {v}")
    for f in ["badge", "button_primary", "button_secondary", "callout", "eyebrow", "icons", "input", "lists"]:
        v = spec_val(spec, "comp." + f)
        if v:
            comp.append(f"comp.{f}: {v}")
    if comp:
        payload["Design Components"] = "\n".join(comp)
        notes.append(f"Design Components: {len(comp)} lines.")
    mot = {k: spec_val(spec, "motion." + k) for k in ["duration", "easing", "style"]}
    mot = {k: v for k, v in mot.items() if v}
    if mot:
        payload["Design Motion"] = json.dumps(mot)
        notes.append(f"Design Motion: {mot}.")
    ovl = {k: spec_val(spec, "ovl." + k) for k in ["badge", "headline_font", "headline_size", "highlight", "max_words", "position"]}
    ovl = {k: v for k, v in ovl.items() if v}
    if ovl:
        payload["Text Overlay"] = json.dumps(ovl)
        notes.append(f"Text Overlay: {len(ovl)} ovl.* fields.")
    scale = {f: spec_val(spec, "type." + f) for f in TYPE_SCALE_FIELDS}
    scale = {k: v for k, v in scale.items() if v}
    if scale:
        payload["Typography Scale"] = json.dumps(scale)
        notes.append(f"Typography Scale: {len(scale)} type.* fields.")
    risk = jhub.get("design", {}).get("risk")
    if risk:
        payload["Design Risk"] = risk
        notes.append("Design Risk from hubs.design.json.")
    recipes = {}
    for fmt in FORMATS:
        rec = {}
        for fld in ["aspect", "background", "composition", "instructions", "overlay", "safe_area", "subject", "text_zone", "variation"]:
            v = spec_val(spec, f"asset.{fmt}.{fld}")
            if v:
                rec[fld] = v
        if rec:
            recipes[fmt] = rec
    if bgs:
        scenes = bgs if isinstance(bgs, list) else bgs.get("scenes") or bgs.get("items") or []
        if scenes:
            recipes["short_video"] = {"scenes": scenes}
    if recipes:
        payload["Format Recipes"] = json.dumps(recipes)
        notes.append(f"Format Recipes: {len(recipes)} formats ({', '.join(recipes.keys())}).")
    else:
        notes.append("Format Recipes: no asset.* or bgscenes source — left blank.")

    # ---- Meta / email gaps ----
    if not cur("Hub Email") and jhub.get("email"):
        payload["Hub Email"] = jhub["email"]
        notes.append("Hub Email filled from hubs.design.json.")
    meta = jhub.get("meta", {})
    for prop, key in [("Meta Title", "title"), ("Meta Description", "description"),
                      ("OG Title", "ogTitle"), ("OG Description", "ogDescription")]:
        if not cur(prop) and meta.get(key):
            payload[prop] = meta[key]
            notes.append(f"{prop} filled from hubs.design.json.")
        elif cur(prop) and meta.get(key) and cur(prop) != meta[key]:
            alts.append(f"{prop}: record says {cur(prop)[:80]!r}; JSON says {meta[key][:80]!r}; record kept.")

    # ---- Legacy Holding (PARK groups) ----
    for k in ["content.card", "content.cta", "content.disclaimer", "content.proof", "content.reading_level"]:
        v = spec_val(spec, k)
        if v:
            legacy.append(f"{k}: {v}")
    for k in ["intent.arrival_emotion", "intent.ranked_look", "intent.ranked_sites"]:
        v = spec_val(spec, k)
        if v:
            legacy.append(f"{k}: {v}")
    for k in ["ref.invariants", "ref.master_prompt", "ref.negative_prompt", "ref.model_notes", "ref.role", "ref.variables", "ref.approved_image"]:
        v = spec_val(spec, k)
        if v:
            legacy.append(f"{k}: {str(v)[:300]}")
    dirs = (hdes.get("directions") or []) if isinstance(hdes, dict) else []
    if dirs:
        legacy.append("hubdesign directions: " + "; ".join(str(d) for d in dirs))
    sup = jhub.get("design", {}).get("superseded")
    if sup:
        legacy.append("superseded (hubs.design.json): " + json.dumps(sup)[:500])
    legacy.append("fontRegistry: 17 fonts in hubs.design.json (shared reference, not per-hub).")
    legacy.append("KV prev spec version (where present) preserved in kv-values-2026-12-03.json dump; Image Spec property holds the Oct 22 spec text.")
    if legacy:
        payload["Legacy Holding"] = "\n".join(f"- {l}" for l in legacy)
        notes.append(f"Legacy Holding: {len(legacy)} parked items.")
    if alts:
        payload["Noted Alternatives"] = "\n".join(f"- {a}" for a in alts)
        notes.append(f"Noted Alternatives: {len(alts)} losing values preserved.")
    return payload, notes


KV = load_json(f"{BASE}/kv-values-2026-12-03.json")
JSON_HUBS = load_json(f"{BASE}/hubs.design.json")["hubs"]
CAMPAIGNS = {}
for f in ["hub-campaigns-2026-12-03.json", "hub-campaigns-2-2026-12-03.json"]:
    d = load_json(f"{BASE}/{f}")
    for r in d["results"]:
        CAMPAIGNS[r["Name"]] = {k: norm_source(v) for k, v in r.items()}

LIVE = None
if len(sys.argv) > 1 and sys.argv[1] == "--live":
    LIVE = load_json(f"{BASE}/live-values-4-hubs-2026-12-03.json")
    # expected shape: {hub: {"palette": {...}, "fonts": {...}}}

targets = sys.argv[2:] if len(sys.argv) > 2 else [h for h, c in HUBS.items() if not c["drifted"]]
for hub in targets:
    live = (LIVE or {}).get(hub) if LIVE else None
    payload, notes = assemble(hub, live)
    json.dump(payload, open(f"{OUT}/{hub}.payload.json", "w"), indent=1)
    md = [f"# Migration assembly — {hub}", "", f"Campaign: {HUBS[hub]['campaign']} (cid {HUBS[hub]['cid']})",
          f"Home record props file: {HUBS[hub]['props']}.props.json", "",
          f"Payload properties to write: {len(payload)}", ""]
    for p, v in payload.items():
        md.append(f"## {p}")
        md.append("")
        md.append(str(v)[:1500])
        md.append("")
    md.append("## Assembly notes")
    md.append("")
    for n in notes:
        md.append(f"- {n}")
    open(f"{OUT}/{hub}.md", "w").write("\n".join(md))
    print(f"{hub}: {len(payload)} properties, {len(notes)} notes -> {hub}.payload.json")
