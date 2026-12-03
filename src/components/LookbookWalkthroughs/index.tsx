import React, {useId} from 'react';
import WalkthroughVideo from '@site/src/components/WalkthroughVideo';
import englishCaptions from '@site/static/video/create-lookbook-agent/refresh-captions.json';
import hebrewCaptions from '@site/static/video/create-lookbook-agent/refresh-captions.he.json';
import spanishCaptions from '@site/static/video/create-lookbook-agent/refresh-captions.es.json';
import styles from './styles.module.css';

const media = '/articles/video/create-lookbook-agent/';
const clips = [
  {
    id: '01-start-lookbook',
    english: '01-start-lookbook-gemini-20261119.mp4',
    spanish: '01-start-lookbook-gemini-es-20261130.mp4',
  },
  {
    id: '02-attach-collection',
    english: '02-attach-collection-run-lookbook-gemini-20261119.mp4',
    spanish: '02-attach-collection-gemini-es-20261130.mp4',
  },
  {
    id: '03-edit-run-table',
    english: '03-edit-run-table-gemini-20261119.mp4',
    spanish: '03-edit-run-table-gemini-es-20261130.mp4',
  },
] as const;

const localized = {
  en: {
    title: 'Video walkthroughs',
    captionNote: 'English narration. Turn on captions in the player.',
    captionLabel: 'English',
    captions: englishCaptions,
    labels: {
      '01-start-lookbook': 'Create your first lookbook',
      '02-attach-collection': 'Attach a collection folder',
      '03-edit-run-table': 'Edit the table and run one look',
    },
  },
  he: {
    title: 'הדרכות וידאו',
    captionNote: 'הקריינות באנגלית. אפשר להפעיל כתוביות בעברית בנגן.',
    captionLabel: 'עברית',
    captions: hebrewCaptions,
    labels: {
      '01-start-lookbook': 'יוצרים את הלוקבוק הראשון',
      '02-attach-collection': 'מצרפים תיקייה של קולקציה',
      '03-edit-run-table': 'עורכים את הטבלה ומריצים לוק אחד',
    },
  },
  es: {
    title: 'El proceso en video',
    captionNote: 'Narración y subtítulos en español. Activa los subtítulos en el reproductor.',
    captionLabel: 'Español',
    captions: spanishCaptions,
    labels: {
      '01-start-lookbook': 'Crea tu primer lookbook',
      '02-attach-collection': 'Adjunta la carpeta de la colección',
      '03-edit-run-table': 'Edita la tabla y genera las fotos de un look',
    },
  },
};

export default function LookbookWalkthroughs({language}: {language: keyof typeof localized}) {
  const headingId = useId();
  const {title, captionNote, captionLabel, captions, labels} = localized[language];

  return (
    <section className={styles.panel} aria-labelledby={headingId}>
      <header className={styles.header}>
        <h2 id={headingId}>{title}</h2>
        <p>{captionNote}</p>
      </header>
      <ol className={styles.clips} role="list">
        {clips.map(({id, english, spanish}) => (
          <li key={id}>
            <h3>{labels[id]}</h3>
            <WalkthroughVideo
              src={media + (language === 'es' ? spanish : english)}
              poster={`${media}${id}-20261119.jpg`}
              label={labels[id]}
              captions={captions[id]}
              captionLabel={captionLabel}
              captionLanguage={language}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
