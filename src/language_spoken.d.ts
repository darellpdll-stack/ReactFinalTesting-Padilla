// language_spoken.d.ts
export function capitalize(language: string): string;
export function getAlpha2Code(language: string): string | undefined;
export function countryListLookup(alpha2Code?: string): Promise<string[]>;
export function getResponse(language: string, listOfPlaces: string[]): string;
