import React, {Fragment, type ReactNode} from 'react';
import styles from './styles.module.css';

type Step = {icon: ReactNode; title: string; text: string; arrow?: string};

const stroke = {fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

const Icon = ({children}: {children: ReactNode}) => (
  <svg viewBox="0 0 96 72" className={styles.icon} aria-hidden="true" {...stroke}>{children}</svg>
);

const phone = (
  <Icon>
    <rect x="31" y="4" width="34" height="64" rx="7" />
    <path d="M44 60h8" />
    <rect x="38" y="36" width="20" height="12" rx="6" className={styles.accent} />
  </Icon>
);

const computer = (
  <Icon>
    <rect x="16" y="8" width="64" height="42" rx="5" />
    <path d="M6 60h84" />
    <path d="M51 15 40 31h9l-3 12 12-17h-9z" className={styles.accent} />
  </Icon>
);

const pictureOnPhone = (
  <Icon>
    <rect x="31" y="4" width="34" height="64" rx="7" />
    <rect x="37" y="15" width="22" height="26" rx="3" className={styles.accent} />
    <path d="m38 37 7-8 5 5 3-3 5 6" className={styles.onAccent} />
    <path d="M44 60h8" />
  </Icon>
);

const chat = (
  <Icon>
    <path d="M18 10h60a7 7 0 0 1 7 7v26a7 7 0 0 1-7 7H44L30 63V50H18a7 7 0 0 1-7-7V17a7 7 0 0 1 7-7z" />
    <path d="M25 24h46M25 36h28" />
  </Icon>
);

const toDoList = (
  <Icon>
    <rect x="22" y="5" width="52" height="62" rx="6" />
    {[20, 36, 52].map(y => (
      <Fragment key={y}>
        <path d={`m31 ${y} 4 4 7-8`} className={styles.accentStroke} />
        <path d={`M49 ${y}h16`} />
      </Fragment>
    ))}
  </Icon>
);

function Flow({label, steps, caption}: {label: string; steps: Step[]; caption: string}): ReactNode {
  return (
    <figure className={`benchmark-card--source ${styles.figure}`}>
      <ol className={styles.flow} aria-label={label}>
        {steps.map(({icon, title, text, arrow}, index) => (
          <li key={title} className={styles.item}>
            <div className={styles.card}>
              <span className={styles.number}>{index + 1}</span>
              {icon}
              <strong>{title}</strong>
              <span className={styles.text}>{text}</span>
            </div>
            {arrow ? <span className={styles.arrow}><span>{arrow}</span></span> : null}
          </li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** A phone sends the job, the computer does it, the result comes back. */
export function PhoneToComputer(): ReactNode {
  return (
    <Flow
      label="How a phone uses your computer"
      steps={[
        {icon: phone, title: 'Tap Generate', text: 'On your phone, anywhere', arrow: 'sends the job'},
        {icon: computer, title: 'Your computer works', text: 'At home or in the studio', arrow: 'sends it back'},
        {icon: pictureOnPhone, title: 'See the result', text: 'On your phone'},
      ]}
      caption="Your phone is the remote control. Your computer is the engine."
    />
  );
}

const palazzo = '/articles/img/free-ai-models-in-your-browser/bonsai-palazzo.webp';

/** A ChatGPT message on a phone runs a free model on the computer at home. */
export function ChatGptOnPhone(): ReactNode {
  return (
    <figure className={`benchmark-card--source ${styles.figure}`}>
      <div className={styles.remote}>
        <div className={styles.device}>
          <div className={styles.phone}>
            <span className={styles.phoneTitle}>ChatGPT</span>
            <p className={styles.ask}>@Astria Use the free Bonsai model on my computer. Two women in silk gowns on a palazzo staircase.</p>
            <p className={styles.reply}>Made on your MacBook:</p>
            <img src={palazzo} alt="Two women in silk gowns on a palazzo staircase, shown in a phone chat" width={896} height={1152} loading="lazy" />
          </div>
          <strong>On your phone, anywhere</strong>
        </div>
        <div className={styles.link}><span>message out</span><span>image back</span></div>
        <div className={styles.device}>
          <div className={styles.laptop}>
            <div className={styles.screen}>
              <img src={palazzo} alt="" width={896} height={1152} loading="lazy" />
              <span><b>Bonsai</b>Running on your GPU<i>Free</i></span>
            </div>
          </div>
          <strong>Your computer, at home</strong>
        </div>
      </div>
      <figcaption>Illustration. The image is a real Bonsai result.</figcaption>
    </figure>
  );
}

/** One message to a chat assistant becomes a list of jobs the computer works through. */
export function ChatRunsTheBatch(): ReactNode {
  return (
    <Flow
      label="How a chat assistant runs a batch"
      steps={[
        {icon: chat, title: 'You ask once', text: '“Make 12 stickers and a podcast”', arrow: 'plans it'},
        {icon: toDoList, title: 'The assistant makes a list', text: 'It writes every prompt and script line', arrow: 'hands over jobs'},
        {icon: computer, title: 'Your computer works through it', text: 'One job after another'},
      ]}
      caption="You talk to the assistant. It does the clicking."
    />
  );
}
