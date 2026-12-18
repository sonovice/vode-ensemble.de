import { type Component, For, Show } from "solid-js";
import { useI18n } from "../i18n";

// Each item appears on the site from its `date` on, so an announcement can be
// prepared ahead of time. The dev server shows scheduled items too, marked as
// such, so they can be reviewed before they go live. Texts live in the
// dictionaries under `news.items.<key>`: `kicker`, `title`, `text` and, with a
// highlight, `highlight`.
type NewsItem = {
  key: string;
  date: Date;
  // A 16:9 picture. Without one, the highlight fills the picture area.
  image?: string;
  // CSS object-position for the picture: the part to keep where a wide item
  // crops it to fill the height beside the text.
  imageFocus?: string;
  // A big number with a short label, e.g. "4 nominations".
  highlight?: string;
  tags?: string[];
  links: { href: string; labelKey: string }[];
};

const newsItems: NewsItem[] = [
  {
    key: "cavaNominations",
    date: new Date("2026-12-18"),
    image: "/images/news/bli-blip.jpg",
    // Keeps the Bli-Blip lettering on the right in view.
    imageFocus: "right",
    highlight: "4×",
    tags: [
      "Outstanding Collaborative Video",
      "Outstanding Special / Visual Effects",
      "Best Video by a Semi-Professional / Post-Collegiate",
      "Best Jazz/Big Band Video",
    ],
    links: [
      { href: "#video-bli-blip", labelKey: "watchVideo" },
      { href: "https://casa.org/2027-a-cappella-video-awards-nominees/", labelKey: "allNominees" },
    ],
  },
  {
    key: "winkelmann",
    // Announced about five weeks ahead of the opening on 5 March 2027.
    date: new Date("2027-02-01"),
    highlight: "18",
    links: [
      { href: "https://dortmunder-u.de/event/winkelmann-klappt-den-u-turm-auf/", labelKey: "moreInfo" },
    ],
  },
];

const isExternal = (href: string) => href.startsWith("http");

const Highlight: Component<{ value: string; label: string | undefined; large?: boolean }> = (props) => (
  <span class="flex items-center gap-3">
    <span class={`font-black leading-none ${props.large ? "text-8xl md:text-9xl" : "text-4xl"}`}>{props.value}</span>
    <span class={`font-bold leading-tight ${props.large ? "text-2xl md:text-3xl max-w-[12ch] text-balance" : "text-lg"}`}>{props.label}</span>
  </span>
);

const News: Component = () => {
  const { t, locale } = useI18n();
  const now = new Date();
  const visible = newsItems
    .filter((item) => import.meta.env.DEV || item.date <= now)
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <Show when={visible.length > 0}>
      <section
        id="news"
        class="bg-[var(--color-dark-alt)] text-[var(--color-light-text)] py-16 md:py-24"
      >
        <div class="container mx-auto px-4">
          <p class="font-semibold uppercase tracking-wider text-[var(--color-accent)] mb-2">
            {t("news.sectionTag", {}, "News")}
          </p>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-10">
            {t("news.title", {}, "Neues von vode")}
          </h1>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <For each={visible}>
              {(item, index) => {
                // With an odd number of items the newest spans the full width, picture and
                // text side by side, so a lone item does not leave half the row empty.
                const wide = index() === 0 && visible.length % 2 === 1;
                const pictureClass = wide ? "lg:aspect-auto lg:w-1/2 lg:shrink-0" : "";
                const text = (field: string) => t(`news.items.${item.key}.${field}`);
                return (
                  <article class={`flex flex-col ${wide ? "lg:col-span-2 lg:flex-row" : ""} overflow-hidden bg-[var(--color-surface-alt)] rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl ring-1 ring-[var(--color-light-text)]/20`}>
                    <Show
                      when={item.image}
                      fallback={
                        <Show when={item.highlight}>
                          {(value) => (
                            <div class={`aspect-video ${pictureClass} flex items-center justify-center p-8 bg-[var(--color-accent)] text-white`}>
                              <Highlight value={value()} label={text("highlight")} large />
                            </div>
                          )}
                        </Show>
                      }
                    >
                      {(image) => (
                        <div class={`relative overflow-hidden aspect-video ${pictureClass}`}>
                          <img src={image()} alt="" loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-cover" style={{ "object-position": item.imageFocus }} />
                          <Show when={item.highlight}>
                            {(value) => (
                              <div class="absolute left-4 bottom-4 rounded-lg px-4 py-2 bg-[var(--color-accent)] text-white shadow-lg">
                                <Highlight value={value()} label={text("highlight")} />
                              </div>
                            )}
                          </Show>
                        </div>
                      )}
                    </Show>
                    <div class={`flex flex-col flex-grow p-6 md:p-8 ${wide ? "lg:p-10" : ""}`}>
                      <p class="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)] mb-2">
                        {text("kicker")}
                        <span class="text-[var(--color-light-text)]/50">
                          {" · "}
                          {item.date.toLocaleDateString(locale(), { month: "long", year: "numeric" })}
                        </span>
                        <Show when={import.meta.env.DEV && item.date > now}>
                          <span class="ml-2 normal-case tracking-normal">
                            (Entwurf, live ab {item.date.toLocaleDateString(locale())})
                          </span>
                        </Show>
                      </p>
                      <h2 class="text-2xl md:text-3xl font-bold mb-3">{text("title")}</h2>
                      <p class="text-[var(--color-light-text)]/85 md:text-lg">{text("text")}</p>
                      <Show when={item.tags}>
                        {(tags) => (
                          <ul class="flex flex-wrap gap-2 mt-5">
                            <For each={tags()}>
                              {(tag) => (
                                <li class="text-sm px-3 py-1 rounded-full border border-[var(--color-accent)]/60 text-[var(--color-light-text)]/90">
                                  {tag}
                                </li>
                              )}
                            </For>
                          </ul>
                        )}
                      </Show>
                      <div class="flex flex-wrap gap-3 mt-auto pt-6">
                        <For each={item.links}>
                          {(link, i) => (
                            <a
                              href={link.href}
                              target={isExternal(link.href) ? "_blank" : undefined}
                              rel={isExternal(link.href) ? "noopener noreferrer" : undefined}
                              class={`inline-flex items-center min-h-10 px-4 rounded-md font-bold transition-colors ${
                                i() === 0
                                  ? "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]"
                                  : "border border-[var(--color-light-text)]/40 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                              }`}
                            >
                              {t(`news.${link.labelKey}`)}
                            </a>
                          )}
                        </For>
                      </div>
                    </div>
                  </article>
                );
              }}
            </For>
          </div>
        </div>
      </section>
    </Show>
  );
};

export default News;
