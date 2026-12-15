"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useTranslations } from "next-intl";

import s from "./HeroAnimation.module.css";

/**
 * Figma "Hero / Illustration" (23538:142206): one persistent app window whose contents move
 * through the seven variants of the component set.
 *
 *   0  empty transcript, call widget on screen (reset between loops)
 *   1  transcript lines appear one by one                          (Property 1=1)
 *   2  "Generate notes" pops in and gets pressed                   (Property 1=2)
 *   3  AI Summary tab, call widget leaves, notes stream in         (Property 1=3)
 *   4  full summary + Actions panel                                (Property 1=4)
 *   5  entities get highlighted as chips                           (Property 1=5)
 *   6  notes blur, entities float out as labelled chips            (Property 1=6)
 *   7  the window turns into the relationship graph                (Property 1=7)
 *
 * Every visual change is a CSS transition keyed off the `at1`…`at7` classes ("step >= n") and
 * `data-step`; this component only advances the step on a timer. The timer pauses offscreen and in
 * hidden tabs. With prefers-reduced-motion the window shows step 4 statically.
 * `?heroStep=N` (0-7) freezes the animation on one step, for screenshots and QA.
 *
 * The two call tiles are looping videos (CALL_FEEDS) with the stills as posters, so the stills show
 * while a video is missing or loading. They play only while the call widget is on screen and the
 * animation is running (never with reduced motion or a frozen step).
 */

const STEP_MS = [700, 2800, 1700, 2600, 2900, 1900, 2100, 4800];
const LAST_STEP = STEP_MS.length - 1;
const STATIC_STEP = 4;
const STAGE_W = 650;
const AT = [s.at1, s.at2, s.at3, s.at4, s.at5, s.at6, s.at7];

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type EntityKey = "aoba" | "ken" | "ns" | "tanaka";

const CHIPS: Array<{ key: EntityKey; label: string; name: string; className: string }> = [
  { key: "aoba", label: "chipCompany", name: "entityAoba", className: s.chipAoba },
  { key: "ken", label: "chipPerson", name: "entityKen", className: s.chipKen },
  { key: "ns", label: "chipProject", name: "entityNorthStar", className: s.chipNs },
  { key: "tanaka", label: "chipPerson", name: "entityTanaka", className: s.chipTanaka },
];

const entity = (key: EntityKey) => {
  function Entity(chunks: ReactNode) {
    return (
      <span className={s.ent} data-ent={key}>
        {chunks}
      </span>
    );
  }
  return Entity;
};
const entityTags = { aoba: entity("aoba"), ken: entity("ken"), ns: entity("ns"), tanaka: entity("tanaka") };

const vars = (v: Record<string, string | number>) => v as CSSProperties;

function Img({ src, size, className }: { src: string; size: number; className?: string }) {
  // Decorative icons; the whole stage is aria-hidden.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={src} width={size} height={size} alt="" draggable={false} />;
}

const A = "/assets/home/hero-animation";
const AV = "/assets/home/avatars";

/** Speaker photo per transcript line. */
const LINE_AVATARS = [`${AV}/ken-sato.webp`, `${AV}/suzuki.webp`, `${AV}/ken-sato.webp`, `${AV}/ken-sato.webp`];

const CALL_FEEDS = [
  { video: `${A}/Neuron-Call-Top-10s.mp4`, poster: "/assets/home/call-person-1.webp" },
  { video: `${A}/Neuron-Call-Bottom-10s.mp4`, poster: "/assets/home/call-person-2.webp" },
];

export function HeroAnimation() {
  const t = useTranslations("site.homepage.heroAnimation");

  const maskId = `hpa-mask-${useId().replace(/:/g, "")}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const [step, setStep] = useState(0);
  const [frozen, setFrozen] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [tabW, setTabW] = useState<{ t: number; a: number } | null>(null);

  // Freeze param / reduced motion.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("heroStep");
    const forced = param === null || param === "" ? NaN : Number(param);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (Number.isInteger(forced) && forced >= 0 && forced <= LAST_STEP) {
        setFrozen(true);
        setStep(forced);
      } else if (mq.matches) {
        setFrozen(true);
        setStep(STATIC_STEP);
      } else {
        setFrozen(false);
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Pause offscreen and in hidden tabs.
  useEffect(() => {
    const root = rootRef.current;
    const onVis = () => setPageVisible(document.visibilityState !== "hidden");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    let io: IntersectionObserver | undefined;
    if (root && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
      io.observe(root);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io?.disconnect();
    };
  }, []);

  // The timeline.
  const playing = !frozen && inView && pageVisible;
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setStep((p) => (p >= LAST_STEP ? 0 : p + 1)), STEP_MS[step]);
    return () => window.clearTimeout(id);
  }, [playing, step]);

  // Scale the 650x614 stage to the column width (CSS does this too where container units
  // and atan2() are supported; this keeps older browsers right).
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      stage.style.setProperty("--hpa-scale", String(root.clientWidth / STAGE_W));
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // Natural widths of the two tabs (localized text), so the tab widths and the active pill can
  // transition between explicit pixel values.
  useIsoLayoutEffect(() => {
    const m = measureRef.current;
    if (!m) return;
    const read = () => {
      const [tt, at] = Array.from(m.children) as HTMLElement[];
      if (tt && at) setTabW({ t: tt.offsetWidth, a: at.offsetWidth });
    };
    read();
    document.fonts?.ready.then(read).catch(() => {});
  }, [t]);

  // Step 6: the highlighted words lift out of the notes and fly to their floating chips (FLIP).
  useEffect(() => {
    const stage = stageRef.current;
    if (step !== 6 || frozen || !stage) return;
    const scale = stage.getBoundingClientRect().width / STAGE_W || 1;
    const anims: Animation[] = [];
    CHIPS.forEach(({ key }, i) => {
      const chip = stage.querySelector<HTMLElement>(`[data-chip="${key}"]`);
      const src = stage.querySelector<HTMLElement>(`[data-ent="${key}"]`);
      if (!chip || !src || typeof chip.animate !== "function") return;
      const from = src.getBoundingClientRect();
      const to = chip.getBoundingClientRect();
      if (!to.width || !to.height) return;
      const dx = (from.left - to.left) / scale;
      const dy = (from.top - to.top) / scale;
      const sx = from.width / to.width;
      const sy = from.height / to.height;
      anims.push(
        chip.animate(
          [
            { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
            { transform: "translate(0, 0) scale(1, 1)" },
          ],
          { duration: 900, delay: 150 + i * 110, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
        )
      );
    });
    return () => anims.forEach((a) => a.cancel());
  }, [step, frozen]);

  // Call videos: play while the widget is visible (steps 0-2) and the animation runs.
  const videosOn = playing && step < 3;
  useEffect(() => {
    videoRefs.current.forEach((v) => {
      if (!v) return;
      if (videosOn) v.play().catch(() => {});
      else v.pause();
    });
  }, [videosOn]);

  const flags = AT.filter((_, i) => step >= i + 1);
  const tabVars = tabW ? vars({ "--hpa-tab-t": `${tabW.t}px`, "--hpa-tab-a": `${tabW.a}px` }) : undefined;

  return (
    <div
      ref={rootRef}
      className={[s.root, ...flags].join(" ")}
      data-step={step}
      data-static={frozen ? "" : undefined}
    >
      <span className={s.srOnly}>{t("srDescription")}</span>

      <div ref={stageRef} className={s.stage} aria-hidden="true">
        {/* ---------- App window ---------- */}
        <div className={s.window}>
          <div className={s.main}>
            <div className={s.meetingHead}>
              <p className={s.meetingTitle}>{t("meetingTitle")}</p>
              <div className={s.meta}>
                <span className={s.metaItem}>
                  <Img src="/assets/home/icon-calendar.svg" size={14} />
                  <span className={s.metaText}>{t("meetingDate")}</span>
                </span>
                <span className={s.metaItem}>
                  <Img src="/assets/home/icon-users.svg" size={14} />
                  <span className={s.metaText}>{t("participants")}</span>
                </span>
              </div>
            </div>

            <div className={s.tabs} style={tabVars}>
              <span className={s.pill} />
              <span className={`${s.tab} ${s.tabTranscript}`}>
                <Img src="/assets/home/icon-recording.svg" size={15.234} className={s.tabIcon} />
                <span className={s.tabLabel}>{t("tabTranscript")}</span>
              </span>
              <span className={`${s.tab} ${s.tabSummary}`}>
                <Img src={`${A}/stars-tab.svg`} size={15.234} className={s.tabIcon} />
                <span className={s.tabLabel}>{t("tabSummary")}</span>
              </span>
              <span ref={measureRef} className={s.measure}>
                <span className={s.tab}>
                  <span className={s.tabIcon} style={{ width: 15.234, height: 15.234 }} />
                  <span className={s.tabLabel}>{t("tabTranscript")}</span>
                </span>
                <span className={s.tab}>
                  <span className={s.tabIcon} style={{ width: 15.234, height: 15.234 }} />
                  <span className={s.tabLabel}>{t("tabSummary")}</span>
                </span>
              </span>
            </div>

            <div className={s.panel}>
              <div className={s.left}>
                {/* Transcript view (steps 0-2) */}
                <div className={s.transcript}>
                  <div className={s.lines}>
                    {[1, 2, 3, 4].map((n, i) => (
                      <div key={n} className={s.line} style={vars({ "--i": i })}>
                        <span className={s.time}>{t(`line${n}Time`)}</span>
                        <div className={s.bubble}>
                          <div className={s.speaker}>
                            <Img src={LINE_AVATARS[i]} size={22} className={s.avatar} />
                            <span className={s.speakerName}>{t(`line${n}Speaker`)}</span>
                          </div>
                          <p className={s.lineText}>{t(`line${n}Text`)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className={s.generateRow}>
                    <span className={s.generate}>
                      <Img src={`${A}/stars-white.svg`} size={14} />
                      <span>{t("generateNotes")}</span>
                    </span>
                  </div>
                </div>

                {/* AI summary view (steps 3+) */}
                <div className={s.summary}>
                  <div className={`${s.note} ${s.noteOverview}`}>
                    <p className={s.noteTitle}>{t("overviewTitle")}</p>
                    <p className={s.noteBody}>{t.rich("overviewBody", entityTags)}</p>
                  </div>
                  <div className={`${s.note} ${s.noteAgreed}`}>
                    <p className={s.noteTitle}>{t("agreedTitle")}</p>
                    <p className={`${s.noteBody} ${s.agreedFirst}`}>{t.rich("agreed1", entityTags)}</p>
                    <div className={s.collapse}>
                      <div className={s.collapseInner}>
                        <p className={s.noteBody}>{t("agreed2")}</p>
                        <span className={s.stamp}>
                          <Img src={`${A}/link-external.svg`} size={14} />
                          <span>{t("agreedTime")}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`${s.collapse} ${s.collapseNext}`}>
                    <div className={s.collapseInner}>
                      <div className={s.note}>
                        <p className={s.noteTitle}>{t("nextTitle")}</p>
                        <p className={s.noteBody}>{t("next1")}</p>
                      </div>
                    </div>
                  </div>
                  <div className={`${s.collapse} ${s.collapseOpen}`}>
                    <div className={s.collapseInner}>
                      <div className={s.note}>
                        <p className={s.noteTitle}>{t("openTitle")}</p>
                        <p className={s.noteBody}>{t.rich("open1", entityTags)}</p>
                        <span className={s.stamp}>
                          <Img src={`${A}/link-external.svg`} size={14} />
                          <span>{t("openTime")}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`${s.collapse} ${s.collapseAnalysis}`}>
                    <div className={s.collapseInner}>
                      <div className={s.analysis}>
                        <Img src={`${A}/stars-green.svg`} size={14} className={s.analysisIcon} />
                        <span>{t("analyzing")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions panel (steps 4+) */}
              <div className={s.actions}>
                <div className={s.actionsInner}>
                  <p className={s.actionsTitle}>{t("actionsTitle")}</p>
                  {(
                    [
                      ["action1", `${A}/gmail.svg`],
                      ["action2", `${A}/hubspot.svg`],
                      ["action3", `${A}/g-calendar.svg`],
                    ] as const
                  ).map(([key, icon], i) => (
                    <div key={key} className={s.card} style={vars({ "--i": i })}>
                      <div className={s.cardBody}>
                        <p className={s.cardTitle}>{t(key)}</p>
                        <div className={s.badges}>
                          <span className={s.appBadge}>
                            {key === "action2" ? (
                              <span className={s.hubspot}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={icon} width={10.862} height={11.304} alt="" draggable={false} />
                              </span>
                            ) : (
                              <Img src={icon} size={13.72} />
                            )}
                          </span>
                          <span className={s.userBadge}>
                            <Img src={`${AV}/suzuki.webp`} size={12} className={s.userAvatar} />
                            <span>{t("assignee")}</span>
                          </span>
                          <span className={s.statusBadge}>{t("needsApproval")}</span>
                        </div>
                      </div>
                      <div className={s.cardFoot}>
                        <span className={s.review}>{t("review")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Relationship graph (step 7), drawn in stage coordinates */}
          <div className={s.graph}>
            <div className={s.company}>
              <span className={s.companyAvatar}>{t("companyInitial")}</span>
              <div className={s.companyText}>
                <p className={s.companyName}>{t("companyName")}</p>
                <p className={s.companyMeta}>
                  <span>{t("companyType")}</span>
                  <span className={s.sep}>•</span>
                  <span>{t("companyMeetings")}</span>
                </p>
              </div>
            </div>
            <div className={s.board} />
            <p className={`${s.group} ${s.groupPeople}`}>{t("groupPeople")}</p>
            <p className={`${s.group} ${s.groupOpp}`}>{t("groupOpportunity")}</p>
            <p className={`${s.group} ${s.groupProducts}`}>{t("groupProducts")}</p>

            <svg className={s.links} width="650" height="614" viewBox="0 0 650 614" fill="none">
              <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="650" height="614">
                  <path
                    className={`${s.draw} ${s.drawRed}`}
                    pathLength={1}
                    d="M339 374V390Q339 399 348 400.4L462 418.2Q471 419.6 471 428.6V456"
                    stroke="#fff"
                    strokeWidth="6"
                  />
                </mask>
              </defs>
              <path
                className={s.draw}
                pathLength={1}
                d="M186 240V262Q186 270 194 271.4L300 289.6Q309.5 291.2 309.5 301V321"
              />
              <path
                className={s.draw}
                pathLength={1}
                d="M457 240V262Q457 270 449 271.4L349 289.6Q339.5 291.2 339.5 301V321"
              />
              <path
                className={`${s.draw} ${s.draw3}`}
                pathLength={1}
                d="M309.5 374V388Q309.5 397 300.6 398.6L195 418.7Q186 420.4 186 429.4V456"
              />
              <path
                className={s.dashed}
                mask={`url(#${maskId})`}
                d="M339 374V390Q339 399 348 400.4L462 418.2Q471 419.6 471 428.6V456"
              />
              <circle className={s.knot} cx="186" cy="240" r="4.5" />
              <circle className={s.knot} cx="457" cy="240" r="4.5" />
              <circle className={`${s.knot} ${s.knot3}`} cx="186" cy="456" r="4.5" />
              <circle className={`${s.knot} ${s.knot4} ${s.knotRed}`} cx="471" cy="456" r="4.5" />
            </svg>

            <div className={`${s.node} ${s.nodeTanaka}`}>
              <p className={s.nodeTitle}>{t("entityTanaka")}</p>
              <p className={s.nodeSub}>{t("tanakaRole")}</p>
            </div>
            <div className={`${s.node} ${s.nodeSato}`}>
              <p className={s.nodeTitle}>{t("entityKen")}</p>
              <p className={s.nodeSub}>{t("satoRole")}</p>
            </div>
            <div className={`${s.node} ${s.nodeOpp}`}>
              <p className={s.nodeTitle}>{t("opportunityTitle")}</p>
              <p className={s.nodeSub}>{t("opportunityStatus")}</p>
            </div>
            <div className={`${s.node} ${s.nodeProduct}`}>
              <p className={s.nodeTitle}>{t("product")}</p>
            </div>
            <div className={`${s.node} ${s.nodeVendor}`}>
              <p className={s.nodeTitle}>{t("competitor")}</p>
              <p className={s.nodeSub}>{t("competitorStatus")}</p>
            </div>
          </div>
        </div>

        {/* Floating entity chips (step 6) */}
        {CHIPS.map((c) => (
          <div key={c.key} data-chip={c.key} className={`${s.chip} ${c.className}`}>
            <span className={s.chipLabel}>{t(c.label)}</span>
            <span className={s.chipName}>{t(c.name)}</span>
          </div>
        ))}

        {/* Video call widget (steps 0-2) */}
        <div className={s.call}>
          <div className={s.callFeeds}>
            {CALL_FEEDS.map((f, i) => (
              <div key={f.video} className={s.feed}>
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  className={s.feedVideo}
                  style={vars({ "--hpa-feed-y": i === 0 ? "22%" : "26.6%" })}
                  poster={f.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                  disablePictureInPicture
                >
                  <source src={f.video} type="video/mp4" />
                </video>
              </div>
            ))}
          </div>
          <div className={s.callControls}>
            <span className={s.callBtn}>
              <Img src="/assets/home/icon-microphone.svg" size={11.716} />
            </span>
            <span className={s.callBtn}>
              <Img src="/assets/home/icon-video.svg" size={11.716} />
            </span>
            <span className={`${s.callBtn} ${s.callEnd}`}>
              <Img src="/assets/home/icon-phone.svg" size={11.716} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
