window.NLE_CASE_STUDIES = {
  nepal8thwonder: {
    title: "'Nepal' 8th wonder of the world (@nepal8thwonder) — Travel & Heritage Documentary",
    notes: "Cinematic 4K travel and cultural heritage storytelling across Nepal's hidden regions, balancing ambient natural soundscapes, rhythmic drone reveals, and documentary pacing.",
    kpi1: "4K", kpi1Label: "Delivery Master",
    kpi2: "DWG", kpi2Label: "Color Pipeline",
    kpi3: "-14 LUFS", kpi3Label: "Broadcast Mix",
    kpi4: "6-Track", kpi4Label: "Doc Architecture",
    tracks: {
      v3: [{ name: "Region Map & Title Card", flex: 2, inOut: "00:00:04:00 → 00:00:12:00", trans: "Cross Dissolve 18f", color: "Clean Serif Overlay", notes: "Geographic context anchoring the journey." }, { name: "Historical Site Callout", flex: 2, inOut: "00:01:08:00 → 00:01:22:00", trans: "Ease Slide", color: "Film Grain", notes: "Subtle archival & cultural context." }],
      v2: [{ name: "4K Drone Landscape Sweeps", flex: 3, inOut: "00:00:12:00 → 00:00:46:00", trans: "Speed Ramp", color: "DaVinci Wide Gamut", notes: "Expansive aerial establishing shots." }, { name: "Cultural Dance & Festival B-Roll", flex: 2, inOut: "00:01:22:00 → 00:01:48:00", trans: "Beat-Matched Cut", color: "Warm Highlight Roll-off", notes: "Rhythmic cuts synced to traditional percussion." }],
      v1: [{ name: "Cold-Open Scenic Hook", flex: 2, inOut: "00:00:00:00 → 00:00:12:00", trans: "Hard Cut", color: "Rec.709 Natural", notes: "Immediate visual wonder in the first 10 seconds." }, { name: "Storyteller & Local Voices", flex: 3, inOut: "00:00:46:00 → 00:01:55:00", trans: "J-Cut", color: "Skin-Tone Balanced", notes: "Intimate on-location interviews driving narrative." }],
      a1: [{ name: "Narration & Location Dialogue", flex: 5, inOut: "00:00:00:00 → 00:01:55:00", trans: "Dialogue De-Noise", color: "Vocal Bus -14 LUFS", notes: "Clear voice presence against outdoor wind." }],
      a2: [{ name: "Ambient Wind, Rivers & Bells", flex: 5, inOut: "00:00:00:00 → 00:01:55:00", trans: "L-Cut Bed", color: "Stereo Field", notes: "Immersive on-location atmosphere." }],
      a3: [{ name: "Traditional & Cinematic Score", flex: 5, inOut: "00:00:04:00 → 00:01:55:00", trans: "Dynamic Duck", color: "Stem Master", notes: "Swells on aerial reveals, ducks cleanly under speech." }]
    }
  },
  tnc: {
    title: "The Nepali Comment (@thenepalicomment) — Investigative Architecture",
    notes: "Delaying primary visual resolution behind a -48dB silence drop curbs early audience drop-off. Built with crisp J-cut interrogation audio and archival document reveals.",
    kpi1: "228K", kpi1Label: "Flagship Episode Views",
    kpi2: "448K", kpi2Label: "Channel Subscribers",
    kpi3: "79.8M", kpi3Label: "Channel Total Views",
    kpi4: "-48dB", kpi4Label: "Silence Drop Floor",
    tracks: {
      v3: [{ name: "Archival Document Slam", flex: 2, inOut: "00:00:08:10 → 00:00:14:00", trans: "1-Frame Scale Punch", color: "Sepia Paper + Halation", notes: "Official inquiry PDF revealed on beat drop." }, { name: "Split Testimony Callout", flex: 2, inOut: "00:01:02:00 → 00:01:18:12", trans: "Slide Wipe", color: "Clean Rec.709", notes: "Side-by-side contradictory quotes highlighted." }],
      v2: [{ name: "Parliament Archival B-Roll", flex: 3, inOut: "00:00:14:00 → 00:00:42:00", trans: "J-Cut", color: "Grain + Contrast Push", notes: "Historical footage grounding constitutional argument." }, { name: "Newspaper Headline Zoom", flex: 2, inOut: "00:01:18:12 → 00:01:36:00", trans: "Cubic Ease", color: "Mono Paper", notes: "Quick eye-trace highlight across primary claim." }],
      v1: [{ name: "Host Cold-Open Hook (Cam A)", flex: 2, inOut: "00:00:00:00 → 00:00:08:10", trans: "Hard Cut", color: "Rec.709 Natural Skin", notes: "Thesis conflict pitched in under 8 seconds." }, { name: "Core Breakdown (Cam A/B)", flex: 4, inOut: "00:00:42:00 → 00:01:45:00", trans: "Vocal-Triggered Cut", color: "Rec.709 Master", notes: "Multi-angle switches tied to vocal inflection." }],
      a1: [{ name: "Studio VO + Lav Clean (-14 LUFS)", flex: 5, inOut: "00:00:00:00 → 00:01:45:00", trans: "iZotope RX De-Reverb", color: "Broadcast Stem", notes: "Consistent midrange presence across acts." }],
      a2: [{ name: "Silence Drop + Riser", flex: 2, inOut: "00:00:07:12 → 00:00:09:00", trans: "-48dB Cut", color: "Sub-Bass Foley", notes: "Pulls listener attention right before reveal." }, { name: "Paper Stamp SFX", flex: 3, inOut: "00:00:08:10 → 00:00:14:00", trans: "Hard Transient", color: "Mono Impact", notes: "Tactile physical weight under graphics." }],
      a3: [{ name: "Tension Drone Bed", flex: 5, inOut: "00:00:09:00 → 00:01:45:00", trans: "Crossfade 12f", color: "Subtle Duck -22dB", notes: "Sustains atmospheric gravity without masking dialogue." }]
    }
  },
  lobster: {
    title: "Gabriel Jarrosson (@lobstercap) — Venture Capital & AI Essays",
    notes: "Front-loads the thesis headline inside 1.8 seconds before unpacking technical YC & AI infrastructure mechanics with animated schematics.",
    kpi1: "17.2K", kpi1Label: "YC SaaS Essay Views",
    kpi2: "20.5K", kpi2Label: "Channel Subscribers",
    kpi3: "2.24M", kpi3Label: "Channel Total Views",
    kpi4: "4K",    kpi4Label: "DWG Color Finish",
    tracks: {
      v3: [{ name: "3D Chip Latency Schematic", flex: 2, inOut: "00:00:12:00 → 00:00:28:00", trans: "Motion Slide", color: "Clean Contrast", notes: "Visualizes inference speed gap clearly for general LPs." }, { name: "$20B Kinetic Callout", flex: 2, inOut: "00:00:00:00 → 00:00:05:12", trans: "Whip Pan", color: "Kodak 2383", notes: "Hooks institutional & tech audience instantly." }],
      v2: [{ name: "Fab Cleanroom / GPU B-Roll", flex: 3, inOut: "00:00:05:12 → 00:00:35:00", trans: "Match Cut", color: "ACEScc", notes: "High-density b-roll avoiding talking-head fatigue." }],
      v1: [{ name: "Founder Thesis Opening", flex: 2, inOut: "00:00:00:00 → 00:00:12:00", trans: "J-Cut", color: "Rec.709 Warm", notes: "Sharpest quote pulled from middle dialogue to lead." }, { name: "Multi-Cam Investor Dialogue", flex: 3, inOut: "00:00:35:00 → 00:01:40:00", trans: "Angle Cut", color: "Kodak 2383 Print", notes: "Crisp reaction shots during debate peaks." }],
      a1: [{ name: "Dual Podcast Mic Stem", flex: 5, inOut: "00:00:00:00 → 00:01:40:00", trans: "Limiter -1.0dBTP", color: "Vocal Bus", notes: "Clean voice separation." }],
      a2: [{ name: "Sub-Hit + UI Clicks", flex: 5, inOut: "00:00:01:18 → 00:01:40:00", trans: "Grid Synced", color: "Foley Stem", notes: "Subtle analog clicks punctuating stat cards." }],
      a3: [{ name: "Minimal Electronic Pulse", flex: 5, inOut: "00:00:00:00 → 00:01:40:00", trans: "Beat Cut", color: "Sidechained", notes: "Maintains forward kinetic momentum." }]
    }
  },
  gurubaa: {
    title: "Gurubaa (@gurubaa) — Flagship Educational Podcast & Strategy",
    notes: "Built repeatable documentary and long-form podcast pacing structures for Nepal's 1.09M subscriber educational channel across finance, career, and media history episodes.",
    kpi1: "1.09M", kpi1Label: "Channel Subscribers",
    kpi2: "208M+", kpi2Label: "Total Channel Views",
    kpi3: "49.4K", kpi3Label: "Ep. 8 Podcast Views",
    kpi4: "-14 LUFS", kpi4Label: "Broadcast Loudness",
    tracks: {
      v3: [{ name: "Macro Concept Diagrams", flex: 3, inOut: "00:00:18:00 → 00:00:48:00", trans: "Clean Ease", color: "Rec.709", notes: "Turns abstract economics and philosophy into structured visuals." }],
      v2: [{ name: "Campus & Studio Cutaways", flex: 3, inOut: "00:00:00:00 → 00:00:18:00", trans: "L-Cut", color: "Balanced LUT", notes: "Sets grounded contextual framing." }],
      v1: [{ name: "Presenter & Guest Dialogue", flex: 5, inOut: "00:00:00:00 → 00:02:00:00", trans: "Clean Punch-In", color: "Natural Skin", notes: "Tight sentence trims eliminating dead air." }],
      a1: [{ name: "Podcast Dialogue Master", flex: 5, inOut: "00:00:00:00 → 00:02:00:00", trans: "Dialogue Leveller", color: "Vocal Master", notes: "Clear diction at 1x and 1.5x playback." }],
      a2: [{ name: "Chapter & Whoosh Accents", flex: 4, inOut: "00:00:18:00 → 00:01:30:00", trans: "Soft Envelope", color: "SFX Bus", notes: "Guides visual transitions subtly." }],
      a3: [{ name: "Ambient Piano Score", flex: 5, inOut: "00:00:00:00 → 00:02:00:00", trans: "Auto-Duck", color: "Music Stem", notes: "Underscores educational clarity." }]
    }
  },
  saugat: {
    title: "Digital Saugat & Prabin Koirala — Masterclasses & Career Podcasts",
    notes: "Synchronized multi-cam founder interviews and public speaking masterclasses engineered with lower-third takeaways and zero dead air.",
    kpi1: "78.4K", kpi1Label: "Digital Saugat Subs",
    kpi2: "6.5K",  kpi2Label: "Prabin Ep. 9 Views",
    kpi3: "5.34",  kpi3Label: "View Velocity Multiplier",
    kpi4: "10/10", kpi4Label: "Verified Client Rating",
    tracks: {
      v3: [{ name: "Key Takeaway Cards", flex: 2, inOut: "00:00:00:00 → 00:00:18:00", trans: "Slide Ease", color: "High Contrast", notes: "Reinforces core framework steps on screen." }],
      v2: [{ name: "Lecture & Case B-Roll", flex: 4, inOut: "00:00:18:00 → 00:01:15:00", trans: "J-Cut", color: "Rec.709 Clean", notes: "Supports conceptual examples visually." }],
      v1: [{ name: "Dual Camera Interview", flex: 4, inOut: "00:00:00:00 → 00:01:30:00", trans: "Angle Cut", color: "Natural Tone", notes: "Locks viewer attention on speaker reactions." }],
      a1: [{ name: "Balanced Dual Lavs", flex: 5, inOut: "00:00:04:00 → 00:01:20:00", trans: "Broadcast Comp", color: "Center Mono", notes: "Uniform vocal loudness." }],
      a2: [{ name: "Subtle UI Pops", flex: 4, inOut: "00:00:00:00 → 00:01:30:00", trans: "Transient Locked", color: "SFX Bus", notes: "Punctuates bullet reveals." }],
      a3: [{ name: "Minimal Focus Bed", flex: 5, inOut: "00:00:00:00 → 00:01:30:00", trans: "Duck -24dB", color: "Music Stem", notes: "Neutral background momentum." }]
    }
  },
  music: {
    title: "THL Music (@thl-music) — 5-Camera Live Concert & Heritage Cut",
    notes: "Live performance narrative across 49+ client-verified episodes weaving candid rock history with 5 synchronized camera angles cut on snare hits and fret slides.",
    kpi1: "47.1K", kpi1Label: "Suncha Vox EP 40",
    kpi2: "5-CAM", kpi2Label: "Multi-Cam Sync",
    kpi3: "5.55M", kpi3Label: "Channel Views",
    kpi4: "10/10", kpi4Label: "Verified Client Review",
    tracks: {
      v3: [{ name: "Vintage Archival Band Photos", flex: 2, inOut: "00:00:15:00 → 00:00:32:00", trans: "Soft Dissolve", color: "16mm Amber", notes: "Grounds band origin story emotionally." }],
      v2: [{ name: "Guitar Neck & Drum Overhead", flex: 3, inOut: "00:00:32:00 → 00:01:40:00", trans: "Cut on Snare", color: "Stage Contrast", notes: "Highlights instrumental virtuosity." }],
      v1: [{ name: "Master Wide + Singer Close", flex: 4, inOut: "00:00:00:00 → 00:01:40:00", trans: "Multi-Cam Cut", color: "Warm Print LUT", notes: "Keeps emotional eye contact locked." }],
      a1: [{ name: "Console Split Audio Mix", flex: 5, inOut: "00:00:00:00 → 00:01:40:00", trans: "True Stereo", color: "Analog Tape", notes: "Rich guitar mids and tight kick drum." }],
      a2: [{ name: "Vinyl Crackle & Amp Hum", flex: 3, inOut: "00:00:00:00 → 00:00:15:00", trans: "Fade In", color: "Texture Bed", notes: "Organic tactile room tone." }],
      a3: [{ name: "Live Performance Master", flex: 5, inOut: "00:00:00:00 → 00:01:40:00", trans: "Broadcast Peak", color: "Master Bus", notes: "Full live dynamic energy." }]
    }
  },
  fintech: {
    title: "Share Durbar (@sharedurbar) — Capital Markets & Trading Dialogue",
    notes: "Translates 60-minute market trading debates into high-retention episodes with clear candlestick overlays and conversational J-cuts.",
    kpi1: "125K",  kpi1Label: "Channel Subscribers",
    kpi2: "8.46M", kpi2Label: "Total Channel Views",
    kpi3: "33.7K", kpi3Label: "Trading Ep Views",
    kpi4: "1.2s",  kpi4Label: "J-Cut Vocal Lead",
    tracks: {
      v3: [{ name: "Live NEPSE Candlestick Overlay", flex: 3, inOut: "00:00:22:00 → 00:00:50:00", trans: "Clean Ease", color: "Sharp Vector", notes: "Anchored cleanly in lower-third safe zone." }],
      v2: [{ name: "Exchange Ticker B-Roll", flex: 2, inOut: "00:00:05:00 → 00:00:22:00", trans: "L-Cut", color: "Clean Contrast", notes: "Illustrates market volatility visually." }],
      v1: [{ name: "Host & Fund Manager 2-Cam", flex: 4, inOut: "00:00:00:00 → 00:01:50:00", trans: "Conversational", color: "Rec.709", notes: "Cuts ahead of interrupting questions." }],
      a1: [{ name: "Dual Broadcast Mic Stem", flex: 5, inOut: "00:00:00:00 → 00:01:50:00", trans: "Auto-Gate", color: "Voice Master", notes: "Zero bleed between hosts." }],
      a2: [{ name: "Ticker Click & Swooshes", flex: 3, inOut: "00:00:22:00 → 00:01:10:00", trans: "Subtle Mix", color: "UI Foley", notes: "Soft audio cues on chart changes." }],
      a3: [{ name: "Corporate Minimal Groove", flex: 5, inOut: "00:00:00:00 → 00:01:50:00", trans: "Duck -24dB", color: "Clean Low-End", notes: "Neutral intellectual bed." }]
    }
  },
  social: {
    title: "Social Reels & Commercial Ads — Krison Store, GameShop Nepal, KIOCH & Shikhar",
    notes: "High-velocity Instagram and Facebook campaigns pairing kinetic SaaS badges, bold bilingual captions, and sharp presenter hooks for immediate scroll-stop.",
    kpi1: "11",    kpi1Label: "Published Reels",
    kpi2: "873+",  kpi2Label: "Top FB Reactions",
    kpi3: "9:16",  kpi3Label: "Vertical Native Cut",
    kpi4: "60fps", kpi4Label: "Motion Graphics Finish",
    tracks: {
      v3: [{ name: "Kinetic App Badges & Callouts", flex: 3, inOut: "00:00:01:00 → 00:00:18:00", trans: "Spring Ease", color: "Brand Palette", notes: "Highlights product features in under 2 seconds." }],
      v2: [{ name: "Product UI & Aerial Cutaways", flex: 3, inOut: "00:00:18:00 → 00:00:38:00", trans: "Match Cut", color: "Clean Grade", notes: "Keeps visual energy moving every 1.4s." }],
      v1: [{ name: "Presenter Hook & CTA", flex: 4, inOut: "00:00:00:00 → 00:00:45:00", trans: "Jump Trim", color: "Skin True LUT", notes: "Removes pauses for zero early swipe-away." }],
      a1: [{ name: "Punchy Studio Lav", flex: 5, inOut: "00:00:00:00 → 00:00:45:00", trans: "Broadcast Comp", color: "Voice Stem", notes: "Crisp clarity on phone speakers." }],
      a2: [{ name: "Pop, Whoosh & Click Foley", flex: 4, inOut: "00:00:01:00 → 00:00:38:00", trans: "Frame Accurate", color: "SFX Bus", notes: "Locks kinetic text visually to sound." }],
      a3: [{ name: "Upbeat Commercial Beat", flex: 5, inOut: "00:00:00:00 → 00:00:45:00", trans: "Duck -20dB", color: "Music Bed", notes: "Drives commercial CTA pacing." }]
    }
  }
};
