// Video talks shown on the home page. Files live in public/videos.
// The originals are kept, unpublished, in media-src/videos (gitignored). To add one, encode it the same way,
// make a poster from a frame after any intro, and add an entry here. No layout change is needed:
//   ffmpeg -i in.mp4 -vf "hqdn3d=1.5:1.5:6:6" -c:v libx264 -preset slow -crf 27 -maxrate 520k -bufsize 1040k \
//     -pix_fmt yuv420p -g 90 -c:a aac -b:a 80k -movflags +faststart public/videos/vidN.mp4
//   ffmpeg -ss 6 -i in.mp4 -frames:v 1 -q:v 3 public/videos/vidN.jpg
export type Video = {
  src: string;
  poster: string;
  /** Shown under the card. Leave undefined until the client confirms a title. */
  title?: string;
  /** m:ss */
  duration: string;
};

export const videos: Video[] = [
  { src: "/videos/vid1.mp4", poster: "/videos/vid1.jpg", title: "Let us democratize prosperity", duration: "1:48" },
  { src: "/videos/vid2.mp4", poster: "/videos/vid2.jpg", duration: "1:50" },
  { src: "/videos/vid3.mp4", poster: "/videos/vid3.jpg", duration: "1:54" },
  { src: "/videos/vid4.mp4", poster: "/videos/vid4.jpg", duration: "2:21" },
  { src: "/videos/vid5.mp4", poster: "/videos/vid5.jpg", title: "Leadership tips that drive results", duration: "1:21" },
];
