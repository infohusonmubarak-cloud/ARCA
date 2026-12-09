import { NavLink } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { PetalMark } from "../components/Motif";
import logo from "../assets/logo.png";

const STORY = [
  "The Arakan Rohingya Cultural Association (ARCA) was established on 27 July 2019 through the initiative of a group of conscious and enthusiastic Rohingya youths. Its initial objective was to work against the harmful cultural practices prevalent in Rohingya society and promote healthy and positive cultural activities.",
  "From its inception, ARCA began working on Islamic nasheeds, patriotic taranas, songs promoting moral and ethical values, and poetry. However, cultural activities were never its sole purpose. Rather, Dawah was its primary objective. Over time, alongside its cultural initiatives, the organization expanded its Dawah activities to promote the authentic teachings and principles of Islam and raise religious awareness within society.",
  "Today, ARCA continues its work with Dawah as its primary focus, alongside education, research, cultural activities, and social reform. We believe that sound Aqeedah, authentic knowledge, good character, and healthy cultural practices are essential to building an ideal and morally sound society.",
];

const FOCUS = ["Dawah", "Education", "Research", "Cultural activities", "Social reform"];

const FOUNDERS = [
  { name: "Yassir Rasheed", initials: "YR", grad: "from-teal-600 to-teal-800" },
  { name: "Osama Ibrahim", initials: "OI", grad: "from-terracotta-500 to-rose-600" },
  { name: "Nayim Ashraf", initials: "NA", grad: "from-saffron-400 to-terracotta-500" },
];

const PHILOSOPHY = [
  "We live in an age where, despite the abundance of information sources, distinguishing truth from falsehood has become increasingly difficult. As falsehood continues to spread, the truth itself is often made to appear false.",
  "Amid the glamour of the modern world and the growing influence of misleading ideologies, the Muslim mind is facing a profound intellectual crisis. Our younger generation, in particular, is experiencing an alarming level of intellectual and ideological challenges.",
  "Therefore, exposing the true nature of misleading ideologies has become an urgent necessity. We know how to respond emotionally, but we often lack the intellectual foundations and ideological strength needed to confront such challenges effectively.",
  "Our journey is driven by a firm commitment to filling this intellectual vacuum through knowledge, research, critical thinking, and sound Islamic principles.",
];

const IDENTITY =
  "At the same time, ARCA is committed to preserving the authentic Islamic identity and healthy cultural heritage of the Rohingya people. We strive to safeguard our religious values, cultural identity, and collective heritage for future generations.";

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-teal-950 pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
        <PetalMark className="absolute -right-20 top-10 w-72 h-72 text-white/5" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-terracotta-500/20 blur-3xl" aria-hidden="true" />
        <div className="container-arca relative">
          <Reveal>
            <p className="eyebrow !text-saffron-300 mb-4">About ARCA</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-4xl leading-tight">
              Arakan Rohingya Cultural Association (ARCA)
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">
              Established on 27 July 2019 by conscious and enthusiastic Rohingya youths.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca grid gap-12 lg:grid-cols-5 items-start">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow mb-3">Who We Are</p>
            <h2 className="font-serif text-3xl font-semibold text-teal-950 mb-6">
              Dawah first, with culture and learning beside it
            </h2>
            <div className="space-y-4">
              {STORY.map((p) => (
                <p key={p.slice(0, 24)} className="text-ink-soft/80 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-2">
            <div className="rounded-3xl bg-gradient-to-br from-teal-800 to-teal-950 p-8 text-white shadow-card">
              <span className="inline-flex rounded-xl bg-white/95 px-3 py-2 shadow-soft">
                <img src={logo} alt="ARCA logo" className="h-12 w-auto" />
              </span>
              <dl className="mt-7 space-y-5">
                <div>
                  <dt className="eyebrow !text-saffron-300 mb-1">Established</dt>
                  <dd className="font-serif text-2xl font-semibold">27 July 2019</dd>
                </div>
                <div>
                  <dt className="eyebrow !text-saffron-300 mb-2">Our work</dt>
                  <dd className="flex flex-wrap gap-2">
                    {FOCUS.map((f, i) => (
                      <span
                        key={f}
                        className={`rounded-full px-3 py-1 text-sm font-medium ${
                          i === 0 ? "bg-saffron-400 text-teal-950" : "bg-white/10 text-white/90"
                        }`}
                      >
                        {f}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision: Our Philosophy */}
      <section className="relative bg-teal-950 py-20 sm:py-28 overflow-hidden">
        <PetalMark className="absolute -left-24 -top-10 w-80 h-80 text-white/5" />
        <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-saffron-400/15 blur-3xl" aria-hidden="true" />
        <div className="container-arca relative">
          <Reveal>
            <p className="eyebrow !text-saffron-300 mb-3">Our Mission &amp; Vision</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-6">
              Our Philosophy
            </h2>
            <p className="max-w-3xl text-xl sm:text-2xl font-serif text-saffron-200 leading-relaxed">
              The Arakan Rohingya Cultural Association (ARCA) is an intellectual and
              research-oriented think tank platform.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {PHILOSOPHY.map((p, i) => (
              <Reveal key={p.slice(0, 24)} delay={i * 80}>
                <div className="h-full rounded-2xl bg-white/[0.06] p-7 ring-1 ring-white/10">
                  <span
                    className={`mb-4 block h-1 w-12 rounded-full ${
                      ["bg-saffron-400", "bg-terracotta-500", "bg-rose-500", "bg-teal-400"][i % 4]
                    }`}
                  />
                  <p className="text-white/85 leading-relaxed">{p}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-6">
            <div className="rounded-2xl bg-gradient-to-r from-terracotta-500 to-rose-600 p-8 sm:p-10 text-white shadow-card">
              <p className="font-serif text-lg sm:text-xl leading-relaxed">{IDENTITY}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Our Founders"
            title="Founded by Yassir Rasheed and Osama Ibrahim"
            description="Alongside Nayim Ashraf and several other enthusiastic young individuals who joined them as founding companions."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3 max-w-3xl mx-auto">
            {FOUNDERS.map((f, i) => (
              <Reveal key={f.name} delay={i * 90}>
                <div className="rounded-2xl bg-white p-7 text-center shadow-card">
                  <span
                    className={`mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br ${f.grad} font-serif text-2xl font-semibold text-white`}
                  >
                    {f.initials}
                  </span>
                  <p className="mt-4 font-serif text-lg font-semibold text-teal-950">{f.name}</p>
                  <p className="text-sm text-terracotta-600">{i < 2 ? "Founder" : "Founding companion"}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={250} className="mt-12">
            <div className="rounded-2xl border border-teal-900/10 bg-white px-7 py-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="eyebrow mb-1">Governance</p>
                <p className="font-serif text-lg font-semibold text-teal-950">
                  Curious how ARCA is structured and led?
                </p>
              </div>
              <NavLink to="/constitution" className="btn-outline shrink-0">
                Read Our Constitution
              </NavLink>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
