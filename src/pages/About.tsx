import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Trophy,
  Award,
  BadgeCheck,
  ArrowRight,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import Layout from "@/components/Layout";
import ContactCTA from "@/components/ContactCTA";
import Connect from "@/components/Connect";
import { getAchievements } from "@/lib/achievements";
import aboutPhoto from "@/assets/about-photo.jpg";

// Official Microsoft product and item icons, see public/product-icons/README.md.
const ICON = (name: string) => `/product-icons/${name}.svg`;

type Topic = { label: string; icon: string };

// Power BI is part of Fabric: Data Engineering and Business Intelligence sit under one Fabric card.
const FABRIC_GROUPS: { name: string; sub?: string; logo?: string; items: Topic[] }[] = [
  {
    name: "Data Engineering",
    items: [
      { label: "Notebooks", icon: "notebook" },
      { label: "Pipelines", icon: "pipeline" },
      { label: "Dataflow Gen2", icon: "dataflow-gen2" },
      { label: "Lakehouse", icon: "lakehouse" },
      { label: "Warehouse", icon: "warehouse" },
      { label: "Databases", icon: "database" },
    ],
  },
  {
    name: "Business Intelligence",
    sub: "Power BI",
    logo: "power-bi",
    items: [
      { label: "Reports", icon: "report" },
      { label: "Semantic models", icon: "semantic-model" },
    ],
  },
];

const POWER_PLATFORM: Topic[] = [
  { label: "Power Apps", icon: "power-apps" },
  { label: "Power Automate", icon: "power-automate" },
];

const TopicChip = ({ item }: { item: Topic }) => (
  <li className="flex items-center gap-3 rounded-xl border border-border/50 bg-muted/40 px-3 py-2.5 text-sm font-medium text-foreground">
    <img src={ICON(item.icon)} alt="" width={28} height={28} className="h-7 w-7 flex-shrink-0" />
    {item.label}
  </li>
);

const About = () => {
  const achievements = getAchievements();
  const certCount = achievements.filter((a) => a.type === "certification").length;
  const superUserYears = achievements
    .filter((a) => /super user/i.test(a.title))
    .map((a) => a.title.match(/FY\d{2}\/\d{2}/)?.[0])
    .filter((y): y is string => Boolean(y))
    .sort();
  const contest = achievements.find((a) => /contest winner/i.test(a.title));

  return (
    <Layout>
      <Helmet>
        <title>About - TechieTips</title>
        <meta
          name="description"
          content="About Tharun Kumar Ravikrindhi, Senior Data Engineer, 9x Microsoft Certified, and Microsoft Fabric Community Super User. Sharing practical data analytics insights."
        />
      </Helmet>

      {/* Intro */}
      <section className="container max-w-5xl py-12 animate-fade-in">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[200px_1fr] md:gap-12">
            <img
              src={aboutPhoto}
              alt="Tharun Kumar Ravikrindhi"
              width={200}
              height={200}
              className="mx-auto h-40 w-40 rounded-2xl object-cover shadow-md ring-4 ring-primary/20 md:h-[200px] md:w-[200px]"
            />
            <div className="text-center md:text-left">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">About me</p>
              <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Tharun Kumar Ravikrindhi</h1>
              <p className="mt-2 inline-flex items-center gap-2 text-muted-foreground">
                <Briefcase className="h-4 w-4" /> Senior Data Engineer at{" "}
                <strong className="font-medium text-foreground">Tiger Analytics</strong>
              </p>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Welcome to TechieTips! I share practical insights from building data analytics solutions using the
                Microsoft data ecosystem.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
                {superUserYears.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/50 px-3 py-1.5 text-sm text-foreground">
                    <Trophy className="h-4 w-4 text-amber-500" /> Fabric Community Super User {superUserYears.join(" & ")}
                  </span>
                )}
                {contest && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/50 px-3 py-1.5 text-sm text-foreground">
                    <Award className="h-4 w-4 text-primary" /> Contest Winner {new Date(contest.date).getFullYear()}
                  </span>
                )}
                {certCount > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/50 px-3 py-1.5 text-sm text-foreground">
                    <BadgeCheck className="h-4 w-4 text-sky-500" /> {certCount}x Microsoft Certified
                  </span>
                )}
              </div>

              <div className="mt-6 flex justify-center md:justify-start">
                <Connect showTitle={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="container max-w-5xl pb-12">
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">I write about</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground leading-relaxed">
          Real-world experiences, observations, and best practices from working in data analytics and data engineering,
          with a focus on:
        </p>
        <div className="mt-6 space-y-5">
          {/* Microsoft Fabric: data analytics */}
          <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <img src={ICON("fabric")} alt="" width={40} height={40} className="h-10 w-10 motion-safe:animate-float" />
              <div>
                <h3 className="font-semibold leading-tight text-foreground">Microsoft Fabric</h3>
                <p className="text-sm text-muted-foreground">Data analytics</p>
              </div>
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
              {FABRIC_GROUPS.map((group, gi) => (
                <div key={group.name} className="rounded-xl border border-border/40 bg-background/60 p-3 sm:p-4">
                  <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {group.logo && (
                      <img
                        src={ICON(group.logo)}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px] motion-safe:animate-float"
                        style={{ animationDelay: "1.5s" }}
                      />
                    )}
                    <p className="whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-primary">{group.name}</p>
                    {group.sub && <span className="whitespace-nowrap text-sm text-muted-foreground">· {group.sub}</span>}
                  </div>
                  <ul className={`grid gap-3 ${gi === 0 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 lg:grid-cols-1"}`}>
                    {group.items.map((item) => (
                      <TopicChip key={item.label} item={item} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Microsoft Power Platform */}
          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 sm:w-64">
                <span className="flex -space-x-2">
                  {POWER_PLATFORM.map((item, i) => (
                    <img
                      key={item.icon}
                      src={ICON(item.icon)}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 motion-safe:animate-float"
                      style={{ animationDelay: `${2.5 + i}s` }}
                    />
                  ))}
                </span>
                <div>
                  <h3 className="font-semibold leading-tight text-foreground">Microsoft Power Platform</h3>
                  <p className="text-sm text-muted-foreground">Apps and automation</p>
                </div>
              </div>
              <ul className="grid flex-1 grid-cols-2 gap-3">
                {POWER_PLATFORM.map((item) => (
                  <TopicChip key={item.label} item={item} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="container max-w-5xl pb-12">
        <figure className="rounded-2xl border-l-4 border-primary bg-primary/[0.05] px-6 py-6 md:px-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Philosophy</p>
          <blockquote className="text-lg leading-relaxed text-muted-foreground">
            I believe in learning through sharing. This space is about exchanging knowledge, growing together, and
            continuously improving, one insight at a time.
          </blockquote>
        </figure>
      </section>

      {/* Achievements + Journey */}
      <section className="container max-w-5xl pb-8">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            to="/achievements"
            className="group flex flex-col rounded-2xl border border-border/60 bg-card p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
          >
            <span className="inline-flex w-fit rounded-xl bg-amber-500/10 p-2.5 text-amber-600 dark:text-amber-400">
              <Trophy className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              Achievements & Recognition
            </h2>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">
              Certifications, awards, community recognition, and appreciation from the data analytics ecosystem, all in
              one place.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
              See achievements <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            to="/journey"
            className="group flex flex-col rounded-2xl border border-border/60 bg-card p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
          >
            <span className="inline-flex w-fit items-center gap-1">
              <span className="rounded-full bg-gradient-to-br from-violet-400 to-violet-600 p-1.5">
                <GraduationCap className="h-4 w-4 text-white" />
              </span>
              <span className="h-0.5 w-6 bg-border" />
              <span className="rounded-full bg-gradient-to-br from-teal-400 to-teal-600 p-1.5">
                <Briefcase className="h-4 w-4 text-white" />
              </span>
            </span>
            <h2 className="mt-4 text-xl font-bold text-foreground group-hover:text-primary transition-colors">My Journey</h2>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">
              A visual timeline of the milestones that shaped my path, from early education to where I am today.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
              See my journey <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      <section className="container max-w-5xl pb-16">
        <ContactCTA />
      </section>
    </Layout>
  );
};

export default About;
