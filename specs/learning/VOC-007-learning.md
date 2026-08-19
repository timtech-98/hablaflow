# LEARNING SPEC — VOC-007 Listening Foundation v1

## Learning objective
Train receptive comprehension of spoken A1 Spanish: given audio of a Spanish phrase, the learner extracts communicative meaning before seeing the text. This introduces HablaFlow's first receptive skill alongside the existing productive recall system.

## Why Listening is the right next skill

### Current skill coverage
VOC-001–VOC-006 established active production: German communicative intent → Spanish output. This is one direction of language competence. The learner can produce Spanish from prompts but has never practiced understanding Spanish when heard.

### Receptive before additional productive
SLA research supports a receptive-before-productive sequence:
- **Krashen's Input Hypothesis**: Comprehensible input is a prerequisite for acquisition. Learners must process language before producing it reliably.
- **Nation's four strands (2007)**: Balanced learning includes meaning-focused input, meaning-focused output, language-focused learning, and fluency development. HablaFlow currently only has meaning-focused output.
- **Vandergrift & Goh (2012)**: Listening comprehension is foundational for second language acquisition — it enables learners to internalize the sound system, prosody, and natural chunking of the target language.

The existing production recall built strong encode pathways (German → Spanish). Listening builds decode pathways (Spanish audio → meaning). Both are needed for real communication.

### Why not Speaking first
Speaking requires production + pronunciation + real-time processing. Listening (comprehension only) isolates the receptive skill without the complexity of microphone capture, speech-to-text, or pronunciation evaluation. Listening naturally precedes Speaking: you must understand before you can respond.

## Target learner
A1 beginner, unchanged. German-speaking, learning Spanish for practical communication. The learner has already been introduced to Spanish phrases through the production review system and now encounters those same phrases as spoken audio.

## Learning mechanism
**Receptive retrieval practice**: The learner hears Spanish audio and attempts to retrieve the communicative meaning from memory. The target meaning (German prompt) is hidden until the learner initiates reveal. This trains the comprehension direction required for real-world listening (hearing Spanish → understanding meaning).

The mechanism mirrors the existing production recall pattern (hidden answer → attempt → reveal → self-rate) but in the reverse direction:
- **Production**: See German intent → produce Spanish
- **Listening**: Hear Spanish → retrieve meaning

Both use retrieval practice (Roediger & Karpicke, 2006) but train different neural pathways.

## Recall mode
Receptive comprehension. The learner retrieves meaning from a Spanish audio stimulus.

NOT recognition (multiple-choice). NOT production (learner does not produce Spanish). NOT dictation (learner does not write Spanish).

## Presentation
Each item:
1. No Spanish text visible. Audio is the only stimulus.
2. Learner plays the Spanish phrase at least once (via browser TTS). Replay unlimited.
3. Learner forms an internal meaning hypothesis.
4. "Antwort anzeigen" becomes available after at least one successful playback.
5. Reveal shows: Spanish utterance (targetEs) + German meaning (promptDe) + explanation (if present).
6. Learner compares their hypothesis with the revealed answer.
7. Learner self-rates comprehension: "Verstanden" / "Nicht verstanden". Rating only after reveal.

The learner must be able to compare their interpretation with the actual answer before making a meaningful self-assessment.

Example:
- Audio: [TTS speaks] "¿Cuánto cuesta?"
- Learner thinks: "Something about how much... price... asking the price!"
- Learner taps "Antwort anzeigen"
- Reveal: "¿Cuánto cuesta?" / "Du möchtest wissen, wie viel etwas kostet."
- Learner compares: hypothesis matches → rates "Verstanden"

## Why items the learner has already seen
Listening uses only items the learner has previously encountered in production Review (`schedules[id] != null`). This is deliberate:

1. **Known vocabulary reduces cognitive load**: The learner knows what "¿Cuánto cuesta?" means from production practice. The listening challenge is recognizing it as spoken audio — not learning new vocabulary simultaneously.
2. **Cross-modal reinforcement**: Hearing a phrase the learner can produce strengthens the bidirectional memory trace. This is supported by dual coding theory (Paivio, 1986) and transfer-appropriate processing (Morris et al., 1977).
3. **Prevents premature exposure**: New vocabulary introduced only through audio would lack the contextual grounding that the German situational prompt provides during production review.
4. **Prevents curriculum leaks**: Items from locked stages cannot appear in Listening because they have no schedule.

## Listening exclusions
Two items are excluded from Listening despite being valid production-review items:
- `voc-001-06` ("Hola, mucho gusto. Me llamo...") — open template, intentionally incomplete utterance
- `es-038` ("Tengo una reserva a nombre de...") — open template, intentionally incomplete utterance

These are not suitable as standalone Listening-comprehension targets. They remain unchanged as ReviewItems. The exclusion is enforced in the Listening domain logic only.

Final eligibility: `schedules[item.id] != null` AND `item.id` not in the exclusion list. Maximum session size remains 10.

## Relationship to production recall
"Understood when heard" ≠ "can actively produce." These are different cognitive skills.

A learner who hears "¿Cuánto cuesta?" and understands it may still fail to produce it from the German prompt "Du möchtest wissen, wie viel etwas kostet." Conversely, a learner who can produce the phrase may initially fail to recognize it as spoken audio.

**Listening results do NOT affect the production Review schedule.** The two systems track different skills. Mixing them would corrupt the production schedule's integrity.

## Feedback
After reveal, the learner sees:
- **German communicative meaning** (promptDe) — what the phrase means in context
- **Spanish text** (targetEs) — connecting the audio to the written form
- **Explanation** (if present) — additional context about vocabulary or usage
- **Replay button** — re-listen now that meaning is known (reinforcement)

Self-rating: "Verstanden" / "Nicht verstanden"

This feedback loop serves comprehension training, not pronunciation or production assessment.

## Error reuse
V1: No persistent error tracking for Listening. Session results are in component state only.

Items rated "Nicht verstanden" are not specifically prioritized in future Listening sessions (random selection from full pool). This is acceptable for v1 because:
- The pool is small enough (max 60) that items naturally recur
- Production review already handles priority scheduling
- Adding Listening-specific scheduling would be a separate system with marginal benefit at this scale

## Repetition
V1: No spaced repetition for Listening. Each session draws randomly from the full pool of introduced items. The learner may hear the same items in different sessions — this is acceptable and even beneficial for listening skill development (varied context of recognition).

## Difficulty adaptation
V1: None. All introduced items are equally likely to appear. Natural difficulty variation comes from item length and vocabulary complexity.

Future consideration: items consistently rated "Nicht verstanden" could be prioritized, but this requires Listening-specific persistence — deliberately deferred.

## Audio quality considerations
Browser TTS at rate 0.9 produces adequate quality for A1 phrases:
- Short, clearly structured phrases (all 60 items are 2–10 words)
- High-frequency vocabulary with standard pronunciation
- No complex intonation patterns, no rapid speech, no colloquialisms
- Spanish is one of the best-supported TTS languages across browsers

The slight rate reduction (0.9 vs 1.0) provides beginner-appropriate pacing without sounding unnatural.

## What Listening v1 deliberately does NOT train
- **Pronunciation**: No learner audio recording, no comparison
- **Dictation**: No typed reproduction of heard Spanish
- **Dialogue comprehension**: No multi-turn conversations
- **Fast speech processing**: No speed variation
- **Accent variation**: Single TTS voice per session
- **Contextual listening**: No situational background, no noise

These are future enhancements, not v1 requirements.

## Anti-patterns
- Do not show Spanish text before audio has played at least once (defeats audio-first principle)
- Do not treat TTS failure as a text reading exercise (silent text fallback undermines the Listening modality; see TTS failure policy in feature spec Decision G)
- Do not allow self-rating before reveal (learner needs to compare hypothesis with answer)
- Do not allow rating without successful audio playback (no silent text exercise)
- Do not use multiple choice (tests recognition, not comprehension)
- Do not require typed answers (mixes writing skill with listening)
- Do not auto-advance without learner rating
- Do not play audio automatically on page load (unexpected, accessibility concern)
- Do not modify production review schedules based on listening results
- Do not include items the learner has never seen in production review
- Do not include items with open templates as Listening targets (`voc-001-06`, `es-038`)
- Do not add pronunciation scoring or speech-to-text
- Do not add Listening-specific scheduling without evidence of need

## Success signals
- Learner hears Spanish audio and attempts to comprehend before seeing the text (enforced by UI: reveal only after play)
- Learner uses the Listening exercise repeatedly across sessions (voluntary engagement)
- Listening sessions feel meaningfully different from production Review (different skill, different flow)
- Audio is understandable for A1 Spanish learners
- The product feels like it trains more than one dimension of Spanish ability
