export type HandbookId = 'nearby-stories' | 'lab-booking'

export const handbookAsset = (handbook: HandbookId, path: string): string =>
  `${import.meta.env.BASE_URL}${handbook}/${path.replace(/^\//, '')}`
