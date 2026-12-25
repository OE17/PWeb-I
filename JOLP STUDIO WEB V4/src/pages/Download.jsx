import { useState } from 'react';
import downloadIcon from '../assets/download-icon.svg';
import personImage from '../assets/PersonTelaDown2.png';
import styles from './Download.module.css';

const PLATFORMS = [
  {
    id: 'windows',
    label: 'Windows',
    files: [
      { name: 'O Culto das Asas Brancas-0.03.zip', href: '#' },
      { name: 'O Culto das Asas Brancas-0.02.zip', href: '#' },
    ],
  },
  { id: 'linux', label: 'Linux', files: [] },
  { id: 'mac', label: 'Mac', files: [] },
];

function Download() {
  const [activeTab, setActiveTab] = useState('windows');

  const currentPlatform = PLATFORMS.find((platform) => platform.id === activeTab) ?? PLATFORMS[0];

  const handleTabKeyDown = (event, index) => {
    const lastIndex = PLATFORMS.length - 1;
    let nextIndex = null;

    if (event.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = lastIndex;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextPlatform = PLATFORMS[nextIndex];
      setActiveTab(nextPlatform.id);
      document.getElementById(`tab-${nextPlatform.id}`)?.focus();
    }
  };

  return (
    <div className={styles.download}>
      <div className={styles.container}>
        <h1 className="sr-only">Download de O Culto das Asas Brancas</h1>

        <div className={styles.content}>
          <div className={styles.characterSection}>
            <img
              src={personImage}
              alt="Personagem do jogo O Culto das Asas Brancas"
              className={styles.characterImage}
              decoding="async"
            />
            <div className={styles.messageBox}>
              <div className={styles.messageContent}>
                <p>Veio baixar o jogo? Massa! Quer dizer... Por mim tanto faz.</p>
              </div>
            </div>
          </div>

          <div className={styles.downloadBox}>
            <div className={styles.platformTabs} role="tablist" aria-label="Plataformas disponíveis">
              {PLATFORMS.map((platform, index) => {
                const isSelected = platform.id === activeTab;
                return (
                  <button
                    key={platform.id}
                    id={`tab-${platform.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    className={styles.platformTab}
                    onClick={() => setActiveTab(platform.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {platform.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              aria-labelledby={`tab-${currentPlatform.id}`}
              className={styles.downloadLinks}
            >
              {currentPlatform.files.length > 0 ? (
                currentPlatform.files.map((file) => (
                  <a key={file.name} href={file.href} className={styles.downloadLink}>
                    <span>{file.name}</span>
                    <img
                      src={downloadIcon}
                      alt=""
                      aria-hidden="true"
                      width="24"
                      height="24"
                      className={styles.downloadIcon}
                    />
                  </a>
                ))
              ) : (
                <p className={styles.comingSoon}>Em breve</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Download;
