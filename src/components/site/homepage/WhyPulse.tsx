import { useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { Container, SectionHeading, richTags } from "./ui";
import { WhyPulseInView } from "./WhyPulseInView";
import s from "./WhyPulse.module.css";

const ROWS = ["row1", "row2", "row3", "row4", "row5"] as const;

const ICON = "/assets/home/why-pulse";
const LOGO = "/assets/home/why";

/** One AI brand lockup (trimmed raster from the design), sized by its ink box. */
function AiLogo({ name, width, height, className }: { name: string; width: number; height: number; className?: string }) {
  return <img className={className} src={`${LOGO}/${name}.webp`} alt="" width={width} height={height} />;
}

/** Brand lockups shown in the table header. */
function AiLogos() {
  return (
    <span className={s.aiLogos}>
      <AiLogo name="copilot" width={91} height={21} />
      <span className={s.aiSep} />
      <AiLogo name="gemini" width={87} height={19} />
      <span className={s.aiSep} />
      <AiLogo name="chatgpt" width={88} height={21} className={s.aiChatgpt} />
      <span className={s.aiSep} />
      <AiLogo name="claude" width={90} height={19} />
    </span>
  );
}

/** Neuron mark + wordmark (107.6×26.33 artwork). */
function NeuronLogo({ width, alt = "" }: { width: number; alt?: string }) {
  return (
    <img
      className={s.neuronLogo}
      src="/assets/neuron-logo.svg"
      alt={alt}
      width={width}
      height={Math.round(((width * 26.33) / 107.6) * 100) / 100}
    />
  );
}

/** "Why Neuron": comparison table and the MCP card (file names keep the old "Pulse" name). */
export function WhyPulse() {
  const t = useTranslations("site.homepage.whyPulse");

  return (
    <section id="why-pulse" className={s.section}>
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading eyebrow={t("eyebrow")} title={t.rich("title", richTags)} maxWidth={700} />
        </Reveal>

        {/* Comparison table. The green Neuron column is a panel drawn behind the table. */}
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
                    <AiLogos />
                  </span>
                  <span className={s.headCaption}>{t("withoutPulse")}</span>
                </th>
                <th scope="col" className={s.headPulse}>
                  <NeuronLogo width={90} alt={t("pulse")} />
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

        {/* "Bring Neuron into the AI you already use" + MCP diagram. */}
        <Reveal delay={120} className={s.mcpCard}>
          <div className={s.mcpText}>
            <h3 className={s.mcpTitle}>{t("mcpTitle")}</h3>
            <p className={s.mcpBody}>{t.rich("mcpBody", richTags)}</p>
          </div>
          <div className={s.mcpVisual}>
            <WhyPulseInView className={s.diagram} label={t("mcpDiagram")}>
              <span className={s.aiStack}>
                <AiLogo name="claude" width={99} height={21} />
                <AiLogo name="chatgpt" width={92} height={22} className={s.stackChatgpt} />
                <AiLogo name="gemini" width={87} height={19} className={s.stackGemini} />
                <AiLogo name="copilot" width={99} height={23} />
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
                <NeuronLogo width={93} />
              </span>
            </WhyPulseInView>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
