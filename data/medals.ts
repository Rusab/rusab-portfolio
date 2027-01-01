export interface BeybladeMedal {
  /** public/medals/<image>-front.webp and <image>-back.webp */
  image: string;
  award: string;
  metal: 'gold' | 'silver' | 'bronze';
  tournament: string;
}

export const medals: BeybladeMedal[] = [
  { image: 'extreme-impact', award: 'Champion', metal: 'gold', tournament: 'Extreme Impact' },
  { image: 'bladers-league-champion', award: 'Champion', metal: 'gold', tournament: 'Bladers League Bangladesh S1' },
  { image: 'bladers-league-mvp', award: 'Day 3 MVP', metal: 'gold', tournament: 'Bladers League Bangladesh S1' },
  { image: 'legends-x-rise', award: 'Champion', metal: 'gold', tournament: 'Legends X Rise' },
  { image: 'bcb-rooftop', award: 'Runner-up', metal: 'silver', tournament: 'BCB Rooftop Tournament' },
  { image: 'united-impact-dash', award: '3rd place', metal: 'bronze', tournament: 'United Impact Dash Tag Team' },
  { image: 'xtreme-clash-s2', award: '3rd place', metal: 'bronze', tournament: 'Xtreme Clash S2' },
];
