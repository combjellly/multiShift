# Changelog

All notable changes to the Shift live coding environment will be documented in this file.

## [Unreleased]

### Added
- **Playback Duration Parameter in Milliseconds (`[gain, note, pan, duration]`)**:
  - Replaced the 4th parameter (`cut`) in the `play` syntax with note playback `duration` in milliseconds: `play.<sound>:<number>[gain, note, pan, duration]`.
  - **Synthesizer Control**: Active playback length is now dictated by the specified duration in ms (e.g. `play.synth:1[80, 60, 50, 150]` plays a 150ms note, `1200` plays 1.2s sustain), cleanly handling VCA/filter envelope hold and release timings without audio glitching. Defaults to 500ms when omitted.
  - **Sample Playback Control**: For sample playback (e.g. `play.drum1:1[80, 0, 50, 200]`), specifying duration in ms caps playback to that duration with an automated anti-click fade-out ramp. Defaults to natural full sample length when omitted.
- **Minimoog Model D Synthesizer Engine & Presets**:
  - **Full Minimoog Model D Sound Engine**: Built-in 3-oscillator analog emulation with triangle, sawtooth, square, custom pulse (25% and 10% duty cycle), and triangle-sawtooth waveforms, noise generator (white/pink), cascaded 4-pole 24dB/oct resonant ladder filter with keyboard tracking and contour envelope, loudness envelope (VCA), LFO modulation (vibrato and filter wah), delay effects, and stereo panning.
  - **Preset Selector via Colon Syntax (`play.synth:<preset>[gain, note, pan]`)**: Added support for choosing any of the 36 authentic presets from [minimoog.app](https://www.minimoog.app/) (such as `play.synth:1` for Solo Lead, `play.synth:11` for Taurus Bass, `play.synth:15` for Funk Bass). Defaults to preset 0 when colon index is omitted.
  - **Gain, Note, and Pan Preserved**: Standard `[gain, note, pan]` syntax remains fully preserved, scaling volume (0–100), MIDI pitch (0–127), and stereo panning (0=left, 50=center, 100=right).

### Fixed
- **Metric Grid Synchronization & Loop Phase Alignment**:
  - **Eliminated Pattern Drift Between Subdivided & Stable Loops**: Resolved drift where dynamic loop subdivisions (e.g. `every (i:x) * tempo`) would drift off-beat from stable drum loops (`every 1 * tempo`).
  - **Metric Grid Alignment**: Re-anchored loop event generation to the metric grid ($k \times n$) so that subdivisions ($1/4, 1/2, 1/3, 1$) and bar measures ($4$) share identical downbeat phases.
  - **Collision Suppression for Tempo Changes**: Instead of free-running accumulation from arbitrary sub-beats (which caused metric drift across period changes), tracked `LoopPhase` (`lastBeat` and `lastPeriod`) and filtered out grid-shift collisions (`b - lastBeat < 0.5 * min(lastPeriod, currentPeriod)`), preventing double notes on tempo changes while keeping musical patterns locked in sync.
  - **Stop Lifecycle Reset**: Maintained `clearLoopPhases` to reset loop phase tracking upon stopping playback.


