import type { CSSProperties } from "react";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { ContactPrompt } from "../components/ContactPrompt/ContactPrompt";
import { Container } from "../components/Container/Container";
import { Eyebrow } from "../components/Eyebrow/Eyebrow";
import { CheckIcon } from "../components/Icon/icons";
import { LottieScene } from "../components/LottieScene/LottieScene";
import { PhotoPlaceholder } from "../components/PhotoPlaceholder/PhotoPlaceholder";
import { Reveal } from "../components/Reveal/Reveal";
import { useReveal } from "../hooks/useReveal";
import { cx } from "../utils/cx";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";
import type { Route } from "./+types/ueber-uns";
import { rich } from "../i18n/terms";
import styles from "./ueber-uns.module.css";

export const meta: Route.MetaFunction = (args) => {
  const text = metaDictionary(args).pages.about;
  return pageMeta(args, text.title, text.description);
};

function Promises() {
  const ref = useReveal<HTMLUListElement>();
  const { about } = useDictionary();
  return (
    <ul ref={ref} className={styles.promises}>
      {about.promises.map((promise, index) => (
        <li key={promise.title} style={{ "--n": index } as CSSProperties}>
          <span className={styles.check} aria-hidden="true">
            <CheckIcon size={18} />
          </span>
          <h3 className={styles.promiseTitle}>{promise.title}</h3>
          <p className={styles.promiseText}>{rich(promise.text)}</p>
        </li>
      ))}
    </ul>
  );
}

export default function UeberUns() {
  const { about, pages } = useDictionary();
  const text = pages.about;

  return (
    <>
      <div className={styles.hero}>
        <Container className={styles.heroGrid}>
          <div>
            <Breadcrumbs current={text.title} />
            <Eyebrow>{text.eyebrow}</Eyebrow>
            <h1 className={styles.title}>{text.title}</h1>
            <figure className={styles.motto}>
              <blockquote>
                <p>{text.motto}</p>
              </blockquote>
              <figcaption>{text.mottoCaption}</figcaption>
            </figure>
          </div>
          <LottieScene src="/animations/rollstuhl-spaziergang.json" width={500} height={350} className={styles.scene} />
        </Container>
      </div>

      <Container>
        <section aria-labelledby="wer-wir-sind" className={styles.intro}>
          <div>
            <h2 id="wer-wir-sind">{text.whoHeading}</h2>
            <p className={styles.lead}>{rich(about.lead)}</p>
            <p>{rich(about.text)}</p>
          </div>
          <div className={styles.logo} aria-hidden="true">
            <img src="/images/logo-aram-320.png" width={320} height={320} loading="lazy" alt="" />
          </div>
        </section>

        <section aria-labelledby="worauf-verlassen" className={styles.section}>
          <h2 id="worauf-verlassen">{text.promisesHeading}</h2>
          <Promises />
        </section>

        <section aria-labelledby="unser-team" className={cx(styles.section, styles.teamGrid)}>
          <Reveal className={styles.teamPhoto}>
            <PhotoPlaceholder motif={about.teamPhoto} ratio="3 / 2" />
          </Reveal>
          <div>
            <h2 id="unser-team">{text.teamHeading}</h2>
            <p className={styles.lead}>{rich(about.team)}</p>
          </div>
        </section>

        <div className={styles.prompt}>
          <ContactPrompt title={text.promptTitle} text={text.promptText} />
        </div>
      </Container>
    </>
  );
}
