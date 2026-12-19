import type { ImageMetadata } from "astro";

export interface Project {
    title: string;
    description: string;
    img: ImageMetadata;
    /** Path under `<lang>/projects/`, e.g. `example_project/info`. */
    stack: Array<String>;
    link: string;
    show_link: Boolean;
    git_hub_link: string;
    git_hub_link_show : Boolean;
    working: Boolean,
}
