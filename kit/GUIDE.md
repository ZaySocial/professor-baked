# Professor Baked: how each episode is made

Short vertical cartoon (1080x1920, 40-50 s). A very relaxed, red-eyed professor teaches one REAL dinosaur fact, loses his train of thought, and dismisses class.

## Rules
- Facts: check every claim in the script with a web search against museums, universities, journals or established science press. Say "one scientist thinks" when it is a hypothesis. Never repeat a fact in queue.json.
- Tone: spacey, kind, silly. He is obviously high but nobody smokes, no drugs are shown or named, no brands, no encouragement. No swearing.
- Always `made_for_kids: false`. Never describe a video as for children.
- Do not use Nigersaurus / "500 teeth" (racist meme magnet). No movie characters or logos, no real people.
- Script shape (85-105 words): "Professor Baked here. So... X." > hook > fact > sillier consequence > "Whoa." > payoff > "Wait... (confused non sequitur)" > "Class dismissed."

## Steps for a new episode NNN
1. Copy the shape of `kit/episodes/003/` into `kit/episodes/NNN/`.
2. Voice: Speko `audio_synthesize`, voice `Enceladus`, allowedProviders tts `google-tts:gemini-3.8-flash-lite-tts`, intent language en, instructions: "A lovable, extremely stoned, laid-back California surfer-dude professor. Slow, drawn-out vowels, raspy and relaxed, amused by everything, sleepy pauses, mind blown on 'Whoa', confused on the 'Wait' line." The wav is saved to a file whose path is in the result; copy it to `voice.wav`. About 1 cent.
3. Timing: Speko `audio_transcribe` with that synthesis_id and word_timestamps true. Compare the text with the script: re-record once if words are wrong. Write `words.json` as [{text,start_ms,end_ms}], with script spelling, "T." and "rex" as separate words, times increasing. Fix odd times with ffmpeg silencedetect.
4. `meta.json`: slug, dur (voice end + 0.8), sfx list of [kind, seconds, hz?], kinds: whoosh boom ding swell huh.
5. `episode.js`: set `EP={dur,cuts,zooms,board,pal}`. Board art is SVG text; visible area is x 0-1080, y 128-1180, ground about y 1150. Titles: baseline y 300-570, size 80-230, width must fit 1000. Something must be moving with a title from t=0. Change the picture every 3-5 s. Helpers in engine.js: world('j'|'k'|'n'), g, rex, steg, fossil, front, palm, fern, T, pop, big, dismissed, p, out, back, lerp. Episodes 002 and 003 have raptor, turkey, props to copy. Draw new dinosaurs with thick smooth paths, eye, belly colour, stripes; anatomy should be right for the species.
   Zooms: one `whoa` over the word, one `confused` over the "Wait" line.
6. `python3 kit/build.py kit/episodes/NNN test t1 t2 ...` with 15-18 times, then LOOK at sheet.png. Fix overlaps, cropped titles, hidden faces, ugly shapes. Repeat until clean.
7. `python3 kit/build.py kit/episodes/NNN film` (about a minute). Check: 1080x1920, h264+aac, right length, frames from the finished file look right, loudness -13 to -18 LUFS, under 60 s.
8. Copy the mp4 to `videos/NNN-slug.mp4`, add it to queue.json with status "ready", its sources, a `tiktok_caption` (same style as the others, 4-5 hashtags) and `"tiktok": "waiting"`. A separate task posts it to TikTok once it is public on YouTube. Do not commit sheet.png or the photo of anyone. Commit to main and push.

If an episode is not good enough, leave it out. A skipped day is better than a bad or wrong video.
