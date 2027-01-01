import { competitions, type CompetitionWithPhotos } from '@/data/competitions';
import { getPhotos } from './photos';

export const getCompetitions = (): CompetitionWithPhotos[] =>
  competitions.map((c) => ({ ...c, photos: getPhotos(`competitions/${c.slug}`) }));
