/**
 * Central place for resolving media URLs.
 *
 * Stage 1: images are the genuine photographs published on kntcreations.com.
 * Stage 2: point NEXT_PUBLIC_MEDIA_BASE_URL at Firebase Storage / CDN and add
 * the new host to `images.remotePatterns` in next.config.ts.
 */
export const MEDIA_BASE_URL =
  process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "https://kntcreations.com/images";

export function mediaUrl(path: string): string {
  return `${MEDIA_BASE_URL}/${path.replace(/^\/+/, "")}`;
}

/** Hero/editorial imagery taken from the existing site's home slider and gallery. */
export const editorialImages = {
  heroPlanter: mediaUrl("slider-1.jpg"),
  heroPatio: mediaUrl("slider-2.jpg"),
  heroBuddha: mediaUrl("slider-3.jpg"),
  heroRockWall: mediaUrl("slider-4.jpg"),
  rockPlantersWaterfall: mediaUrl("rockwork-img/01.jpg"),
  terraceGarden: mediaUrl("rockwork-img/05.jpg"),
  themeRockWork: mediaUrl("rockwork-img/07.jpg"),
  zooWaterfall: mediaUrl("rockwork-img/15.jpg"),
  volcano: mediaUrl("rockwork-img/09.jpg"),
  galleryFountain: mediaUrl("gallery/02.JPG"),
} as const;
