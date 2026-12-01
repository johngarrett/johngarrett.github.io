import { html } from "../utils";
import type { WorkEntry } from "./types";

export const workData = (): WorkEntry[] => {
  return [
    {
      id: "other-desert-radio",
      content: [{ kind: "image", path: "content/work/odr.webp" }],
      organization: "Other Desert Radio",
      name: "Archive",
      paragraph: html`Currently working on this! I'll have much more to say when
        it's done.<br /><br />
        I'm working to build an archive platform on top of Other Desert Radio's
        existing Mixcloud library. There's a public site where users can
        <b>search, save, listen to, and discover</b> shows performed by DJs for
        Other Desert Radio. Additionally, there's a management site for
        <b>organizing the archive data</b>. This is stored across multiple
        PostgreSQL tables and converted into json and webp assets for the static
        front end site (<b>keeping monthly costs down</b> is an important
        factor). More topics: Design, UX, organization`,
    },
    {
      id: "yucca-valley-material-lab",
      content: [
        { kind: "video", path: "content/work/yvml-demo.web.mp4" },
        //{ kind: "image", path: "content/work/yvml-working.webp" },
      ],
      organization: "Yucca Valley Material Lab",
      name: "Tour Map",
      paragraph: html`An interactive map built for in person tours at Yucca
      Valley Material Lab. This runs as a fully static site. I generted custom,
      high quality, map tiles from drone imagery I captured. Other things to
      menion: Audio assets, bounding boxes, path finding. `,
    },
    {
      id: "dream-rock-collective",
      content: [{ kind: "image", path: "content/work/drc-page.webp" }],
      organization: "Dream Rock Collective",
      name: "Registration",
      paragraph: html`Dream Rock Collective produces monthly mail drops that
      people can sign up for. Users are able to choose where their proceeds go
      through an interactive UI element. Payments are managed through Stripe and
      there's a custom admin page for managing users and updating the website`,
    },
    {
      id: "apple",
      content: [],
      organization: "Apple Media Services",
      name: "Senior Software Engineer",
      paragraph: html`I was a Senior Software Engineer at Apple working on the
      Apple TV and Apple Music app for Smart TVs for about 3 years. My work
      focused on networking, payments, and TV ratings. Key contributer on a
      major feature that let users make TV purchases with their iPhone.`,
    },
  ];
};
