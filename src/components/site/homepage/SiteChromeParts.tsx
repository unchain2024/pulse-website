import { Header } from "./Header";
import { Footer } from "./Footer";
import { inter } from "./font";
import s from "./Homepage.module.css";

/**
 * The homepage header and footer, for every other page. The wrapper only supplies the design
 * tokens, font and the `hp` scope the homepage styles key off; `display: contents` keeps it out
 * of layout so the sticky header still sticks to the page.
 */
const scope = `page home-v3 on hp ${inter.variable} ${s.root} ${s.chrome}`;

export function SiteHeader() {
  return (
    <div className={scope}>
      <Header />
    </div>
  );
}

export function SiteFooter() {
  return (
    <div className={scope}>
      <Footer />
    </div>
  );
}
