export interface CatPhoto {
  id: string;
  url: string;
  breed: string;
  color: string;
  tags: string[];
  description: string;
}

export type FilterType = 'breed' | 'color' | 'tag';

export interface FilterOption {
  type: FilterType;
  value: string;
}
