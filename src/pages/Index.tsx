import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Award, BadgeCheck, Trophy, Mail, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import ContactCTA from "@/components/ContactCTA";
import ContentCard from "@/components/ContentCard";
import InlineSubscribe from "@/components/InlineSubscribe";
import Connect from "@/components/Connect";
import { getAllContent, getArticles, type ContentItem } from "@/lib/content";
import { getAchievements } from "@/lib/achievements";
import aboutPhoto from "@/assets/about-photo.jpg";

// Topic chips for the Latest list. A post matches a topic when any of its tags is listed here.
const TOPICS: { label: string; tags: string[] }[] = [
  { label: "Report design", tags: ["Report", "Bookmarks", "SVG", "Matrix", "KPI", "Custom Visual", "Conditional Formatting", "Goals", "Metrics"] },
  { label: "Semantic models & DAX", tags: ["Semantic Model", "DAX", "DAX Measures", "TMDL", "User Defined Function", "Fromat String", "Format String", "PBIP", "Developer Mode", "C#"] },
  { label: "Fabric & engineering", tags: ["Fabric", "Microsoft Fabric", "Notebook", "Data Pipeline", "Load Test", "SQL", "Capacity Consumption"] },
  { label: "Power Query & refresh", tags: ["Power Query", "Web.Contents", "Incremental Refresh", "Hybrid Tables", "Subscriptions", "RLS"] },
];

const matchesTopic = (item: ContentItem, topic: string) => {
  const t = TOPICS.find((x) => x.label === topic);
  if (!t) return true;
  const wanted = t.tags.map((x) => x.toLowerCase());
  return item.tags.some((tag) => wanted.includes(tag.toLowerCase()));
};

const routeFor = (item: ContentItem) =>
  item.type === "article" ? `/articles/${item.slug}` : item.type === "tip" ? `/tips/${item.slug}` : `/dashboards/${item.slug}`;

const FeaturedCard = ({ item }: { item: ContentItem }) => (
  <Link
    to={routeFor(item)}
    className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-card card-hover"
  >
    <div className="aspect-[16/9] overflow-hidden bg-muted">
      {item.coverImage && (
        <img
          src={item.coverImage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      )}
    </div>
    <div className="flex flex-1 flex-col p-5">
      <span className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">{item.tags[0]}</span>
      <h3 className="mb-2 text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
        {item.title}
      </h3>
      <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{item.summary}</p>
      <span className="mt-auto flex items-center gap-1.5 text-xs text-muted-foreground">
        <Clock className="h-3.5 w-3.5" /> {item.readingTime} min read
      </span>
    </div>
  </Link>
);

const Index = () => {
  const [topic, setTopic] = useState<string>("All");

  // Dashboards have their own showcase page; keep Latest to articles and quick tips.
  const all = getAllContent().filter((item) => item.type !== "dashboard");
  const featured = getArticles().filter((a) => a.featured).slice(0, 3);
  const topics = TOPICS.filter((t) => all.some((item) => matchesTopic(item, t.label)));
  const latest = all.filter((item) => topic === "All" || matchesTopic(item, topic)).slice(0, 6);

  const achievements = getAchievements();
  const certCount = achievements.filter((a) => a.type === "certification").length;
  // "Fabric Community Super User FY24/25" -> "FY24/25", oldest first.
  const superUserYears = achievements
    .filter((a) => /super user/i.test(a.title))
    .map((a) => a.title.match(/FY\d{2}\/\d{2}/)?.[0])
    .filter((y): y is string => Boolean(y))
    .sort();
  const superUserCount = achievements.filter((a) => /super user/i.test(a.title)).length;
  const contest = achievements.find((a) => /contest winner/i.test(a.title));

  const scrollToFeatured = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openSubscribe = () => window.dispatchEvent(new CustomEvent("openSubscribeDialog", { detail: { force: true } }));

  return (
    <Layout>
      <Helmet>
        <title>TechieTips - Power BI and Microsoft Fabric tips by Tharun Kumar</title>
        <meta
          name="description"
          content="Practical Power BI, DAX and Microsoft Fabric tips from Tharun Kumar Ravikrindhi, Fabric Community Super User and Microsoft Certified data engineer."
        />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/[0.06]" />
        <div className="container relative grid items-center gap-10 py-14 md:grid-cols-[1.5fr_1fr] lg:gap-16 md:py-20">
          <div className="animate-fade-in">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Hi, I'm Tharun Kumar</p>
            <h1 className="mb-5 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl">
              Practical <span className="gradient-text">Power BI and Fabric</span> tricks you can use today
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I'm a Senior Data Engineer at Tiger Analytics. I share practical solutions from my day-to-day work: building faster
              Power BI reports, optimizing semantic models, and engineering efficient Microsoft Fabric workloads.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#featured"
                onClick={scrollToFeatured}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md"
              >
                Start with my best posts <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={openSubscribe}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10 hover:text-primary hover:shadow-md"
              >
                <Mail className="h-4 w-4" /> Subscribe
              </button>
            </div>
          </div>

          <div className="animate-fade-in">
            <div className="mx-auto w-full max-w-sm rounded-2xl border border-border/60 bg-card px-6 pb-6 pt-5 md:px-7 md:pb-7 md:pt-6 shadow-md">
              <div className="mb-5 text-center">
                <img
                  src={aboutPhoto}
                  alt="Tharun Kumar Ravikrindhi"
                  width={112}
                  height={112}
                  className="mx-auto mb-4 h-20 w-20 md:h-24 md:w-24 rounded-full object-cover ring-4 ring-primary/25"
                />
                <p className="text-lg md:text-xl font-bold text-foreground">Tharun Kumar Ravikrindhi</p>
                <p className="mt-0.5 text-sm text-muted-foreground">Senior Data Engineer at Tiger Analytics</p>
              </div>
              <ul className="space-y-3 text-sm">
                {superUserCount > 0 && (
                  <li className="flex items-start gap-3 text-foreground">
                    <Trophy className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />
                    <span>
                      Fabric Community Super User
                      {superUserYears.length > 0 && (
                        <span className="block text-xs text-muted-foreground">{superUserYears.join(" and ")}</span>
                      )}
                    </span>
                  </li>
                )}
                {contest && (
                  <li className="flex items-start gap-3 text-foreground">
                    <Award className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>
                      Fabric Community Contest Winner {new Date(contest.date).getFullYear()}
                      <span className="block text-xs text-muted-foreground">Semantic Link Developer Experience Challenge</span>
                    </span>
                  </li>
                )}
                {certCount > 0 && (
                  <li className="flex items-center gap-3 text-foreground">
                    <BadgeCheck className="h-4 w-4 flex-shrink-0 text-sky-500" />
                    {certCount}x Microsoft Certified
                  </li>
                )}
              </ul>
              <Link
                to="/achievements"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
              >
                See all achievements <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-5 border-t border-border/60 pt-5">
                <Connect showTitle={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section id="featured" className="container scroll-mt-24 pb-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Start here</h2>
              <p className="mt-1 text-muted-foreground">The posts readers come back to most.</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((item) => (
              <FeaturedCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="container pb-16">
        <InlineSubscribe />
      </section>

      {/* Latest */}
      <section className="container pb-20">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Latest</h2>
            <p className="mt-1 text-muted-foreground">Articles and quick tips, newest first.</p>
          </div>
          <Link
            to="/articles"
            className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all duration-200"
          >
            View all articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter by topic">
          {["All", ...topics.map((t) => t.label)].map((label) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={topic === label}
              onClick={() => setTopic(label)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                topic === label
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-6">
          {latest.map((item, index) => (
            <article key={`${item.type}-${item.slug}`} className="animate-fade-in-up" style={{ animationDelay: `${index * 60}ms` }}>
              <ContentCard item={item} />
            </article>
          ))}
        </div>
      </section>

      <section className="container pb-20">
        <ContactCTA />
      </section>
    </Layout>
  );
};

export default Index;
