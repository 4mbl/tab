import type { Link } from './link';

export type Group = {
  type: 'group';
  title: string;
  links: Link[];
};
