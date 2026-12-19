// SFX: one cue per VISIBLE event, 0.20-0.30, sparse (~1 per 3s). Skill 09.
import {type Sfx, cue, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
export const SFX: Sfx[] = [
  cue(R.hook + 0.25, 'riser', 'first mushroom cloud rises behind him', 0.22),
  cue(R.hook + 2.45, 'pop', 'second mushroom cloud rises', 0.24),
  cue(R.hiroshima - WHOOSH_LEAD, 'whoosh_soft', 'travel down Hiroshima street', 0.2),
  cue(11.72, 'impact', 'atomic flash over Hiroshima', 0.3),
  cue(12.55, 'thud', 'houses tilt and fall', 0.26),
  cue(R.crawl - WHOOSH_LEAD, 'whoosh', 'cut to burning city', 0.22),
  cue(R.train + 0.7, 'slide', 'train rolls into station', 0.24),
  cue(R.office - WHOOSH_LEAD, 'whoosh_soft', 'cut to Nagasaki office', 0.2),
  cue(R.boss + 0.35, 'boing', 'boss laughs at the story', 0.22),
  cue(32.05, 'impact', 'second flash outside office window', 0.3),
  cue(R.survived + 1.1, 'chime_up', 'he survived Nagasaki too, stands proud', 0.24),
  cue(R.old + 0.6, 'pop_soft', 'HIROSHIMA / NAGASAKI placards reveal', 0.22),
  cue(R.end + 2.9, 'ding', 'one man who refused to die, wide reveal', 0.25),
];
