import { useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { Container, SectionHeading, richTags } from "./ui";
import { WhyPulseInView } from "./WhyPulseInView";
import s from "./WhyPulse.module.css";

const ROWS = ["row1", "row2", "row3", "row4", "row5"] as const;

const ICON = "/assets/home/why-pulse";

/** Brand lockups shown in the table header (Figma 23538:141379). */
function AiLogos({ chatgpt }: { chatgpt: string }) {
  return (
    <span className={s.aiLogos}>
      <img src={`${ICON}/copilot.svg`} alt="" width={88} height={21} />
      <span className={s.aiSep} />
      <img src={`${ICON}/gemini.svg`} alt="" width={89} height={17} />
      <span className={s.aiSep} />
      <ChatGptLockup label={chatgpt} />
      <span className={s.aiSep} />
      <img src={`${ICON}/claude.svg`} alt="" width={90} height={17} />
    </span>
  );
}

function ChatGptLockup({ label, large = false }: { label: string; large?: boolean }) {
  return (
    <span className={large ? s.chatgptLg : s.chatgpt}>
      <img src={`${ICON}/openai.svg`} alt="" width={large ? 22 : 19} height={large ? 22 : 19} />
      <span>{label}</span>
    </span>
  );
}

function PulseLogo({ width, height, alt = "" }: { width: number; height: number; alt?: string }) {
  return <img className={s.pulseLogo} src="/assets/pulse-lockup.svg" alt={alt} width={width} height={height} />;
}

/** Figma 23538:141369 "Why Pulse": comparison table and the MCP card. */
export function WhyPulse() {
  const t = useTranslations("site.homepage.whyPulse");

  return (
    <section id="why-pulse" className={s.section}>
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading eyebrow={t("eyebrow")} title={t.rich("title", richTags)} maxWidth={700} />
        </Reveal>

        {/* Figma 23538:141373: comparison table. The green Pulse column is a panel drawn behind the table. */}
        <Reveal delay={80} className={s.tableWrap}>
          <span className={s.panel} aria-hidden="true" />
          <table className={s.table}>
            <caption className={s.srOnly}>{t("tableCaption")}</caption>
            <colgroup>
              <col className={s.colLabel} />
              <col />
              <col className={s.colPulse} />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className={s.headLabel}>
                  {t("workflow")}
                </th>
                <th scope="col" className={s.headWithout}>
                  <span className={s.srOnly}>{t("aiTools")}</span>
                  <span aria-hidden="true">
                    <AiLogos chatgpt={t("chatgpt")} />
                  </span>
                  <span className={s.headCaption}>{t("withoutPulse")}</span>
                </th>
                <th scope="col" className={s.headPulse}>
                  <PulseLogo width={80} height={29} alt={t("pulse")} />
                  <span className={s.headPulseCaption}>{t("withPulse")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row}>
                  <th scope="row" className={s.cellLabel}>
                    {t(`${row}Label`)}
                  </th>
                  <td className={s.cellWithout} data-label={t("withoutPulse")}>
                    {t(`${row}Without`)}
                  </td>
                  <td className={s.cellPulse}>
                    <span className={s.pulseInner}>
                      <img className={s.star} src={`${ICON}/stars-01.svg`} alt="" width={20} height={20} />
                      <span>{t(`${row}Pulse`)}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Figma 23538:141433: "Bring Pulse into the AI you already use" + MCP diagram. */}
        <Reveal delay={120} className={s.mcpCard}>
          <div className={s.mcpText}>
            <h3 className={s.mcpTitle}>{t("mcpTitle")}</h3>
            <p className={s.mcpBody}>{t.rich("mcpBody", richTags)}</p>
          </div>
          <div className={s.mcpVisual}>
            <WhyPulseInView className={s.diagram} label={t("mcpDiagram")}>
              <span className={s.aiStack}>
                <img src={`${ICON}/claude.svg`} alt="" width={99} height={19} />
                <ChatGptLockup label={t("chatgpt")} large />
                <img src={`${ICON}/gemini.svg`} alt="" width={92} height={17} />
                <img src={`${ICON}/copilot.svg`} alt="" width={96} height={23} />
              </span>
              <span className={`${s.connector} ${s.connectorIn}`} />
              <span className={s.hex}>
                <svg viewBox="0 0 65 73" width="65" height="73" aria-hidden="true">
                  <polygon
                    points="32.5,0.5 64.5,18.5 64.5,54.5 32.5,72.5 0.5,54.5 0.5,18.5"
                    fill="#fcfaf8"
                    stroke="#73555a"
                    strokeOpacity="0.55"
                  />
                  <polygon points="32.5,7 58.9,21.9 58.9,51.1 32.5,66 6.1,51.1 6.1,21.9" fill="#191315" />
                </svg>
                <span className={s.hexLabel}>{t("mcp")}</span>
              </span>
              <span className={`${s.connector} ${s.connectorOut}`} />
              <span className={s.pulseBox}>
                <PulseLogo width={102} height={37} />
              </span>
            </WhyPulseInView>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
