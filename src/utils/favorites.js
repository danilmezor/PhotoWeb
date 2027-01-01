// Curated personal favorites. Edit this list freely — order here is the
// order they appear on the /favorites page (left-to-right, top-to-bottom
// across the masonry).
//
// Each entry is just { src, alt }. Add or remove rows anytime.

import { titleFromSrc } from './images.js';
import { metaFor } from './photoMeta.js';

export const favorites = [
    { src: '/photos/yosemite/_AC16711.jpg' },
    { src: '/photos/landscapes/_DSC8109-Edit.jpg' },
    { src: '/photos/yosemite/_DSC1885-Edit.jpg' },
    { src: '/photos/landscapes/_DSC0454-Edit.jpg' },
    { src: '/photos/landscapes/_DSC0874-Edit.jpg' },
    { src: '/photos/landscapes/_DSC0500-Edit.jpg' },
    { src: '/photos/death-valley/_DSC6068.jpg' },
    { src: '/photos/landscapes/_DSC1188.jpg' },
    { src: '/photos/grand-canyon/_DSC6639.jpg' },
    { src: '/photos/grand-canyon/_DSC6767.jpg' },
    { src: '/photos/grand-canyon/_DSC7748.jpg' },
    { src: '/photos/grand-canyon/_DSC7793.jpg' },
    { src: '/photos/landscapes/_DSC1475-Edit.jpg' },
    { src: '/photos/yosemite/_DSC1890-Edit.jpg' },
    { src: '/photos/JMT/_DSC3788-Enhanced-NR.jpg' },
    { src: '/photos/lassen-volcanic/_DSC8392.jpg' },
    { src: '/photos/JMT/_DSC4063-Enhanced-NR.jpg' },
    { src: '/photos/lassen-volcanic/_DSC9002-HDR-Edit.jpg' },
    { src: '/photos/landscapes/_DSC0540-Edit.jpg' },
    { src: '/photos/yosemite/_DSC2023-Edit.jpg' },
].map((photo, index) => {
    const meta = metaFor(photo.src);
    const serial = titleFromSrc(photo.src);
    const caption = meta?.alt || null;
    return {
        id: `fav-${index + 1}`,
        src: photo.src,
        title: meta?.title || serial,
        serial,
        location: meta?.location || null,
        caption,
        alt: caption || `Photograph by Danil Zanozin (${serial})`,
    };
});
