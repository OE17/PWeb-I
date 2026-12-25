import { useEffect, useState } from 'react';
import carrosel1 from '../assets/Carrosel1.png';
import carrosel2 from '../assets/Carrosel2.png';
import carrosel3 from '../assets/Carrosel3.png';
import { useTilt3D } from '../hooks/useTilt3D';
import styles from './Inicio.module.css';

const CAROUSEL_SLIDES = [
  { src: carrosel1, alt: 'Screenshot 1 do jogo O Culto das Asas Brancas' },
  { src: carrosel2, alt: 'Screenshot 2 do jogo O Culto das Asas Brancas' },
  { src: carrosel3, alt: 'Screenshot 3 do jogo O Culto das Asas Brancas' },
];

const RECENT_UPDATES = [
  'Adição de novos personagens',
  'Adição de novos cenários',
  'Melhorias no sistema de combate e dificuldade',
];

const AUTOPLAY_INTERVAL_MS = 5000;

function Inicio() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const titleRef = useTilt3D(5);
  const carouselRef = useTilt3D(3);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  const showNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  const showPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  };

  const activeSlide = CAROUSEL_SLIDES[currentSlide];

  return (
    <div className={styles.inicio}>
      <div className={styles.container}>
        <div className={styles.column}>
          <h1 className={styles.titulo} ref={titleRef}>
            O Culto das Asas Brancas
          </h1>

          <section className={`${styles.section} ${styles.sinopse}`}>
            <h2>Sinopse</h2>
            <p>
              Desenvolvido pela equipe independente JOLP Studio,{' '}
              <span className={styles.destaque}>O Culto das Asas Brancas</span> é um jogo RPG de
              Aventura e Suspense com um combate por turnos. Nessa aventura vamos acompanhar um
              jovem brasileiro que acaba de entrar no ensino médio, sendo matriculado numa
              instituição renomada de Fortaleza ele se depara com diversas bizarrices e uma
              conspiração sinistra que agora deverá desvendar para salvar sua amiga e superar seus
              traumas.
            </p>
          </section>

          <section className={`${styles.section} ${styles.proposta}`}>
            <h2>Proposta do Nosso Jogo</h2>
            <p>
              Ambientado no Brasil em uma versão ficcional de Fortaleza no Ceará, traz consigo uma
              ambientação leve que progredirá em um clima cada vez mais tenso em um mistério
              nebuloso enquanto trazemos diversas referências a nossa cultura e cotidiano.
            </p>
          </section>
        </div>

        <div className={`${styles.column} ${styles.rightColumn}`}>
          <div
            className={styles.carouselContainer}
            ref={carouselRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            role="region"
            aria-roledescription="carrossel"
            aria-label="Galeria de imagens do jogo"
          >
            <div className={styles.carouselWrapper}>
              <img
                src={activeSlide.src}
                alt={activeSlide.alt}
                className={styles.gameImage}
                fetchPriority="high"
                decoding="async"
              />

              <button
                type="button"
                className={`${styles.controlBtn} ${styles.controlPrev}`}
                onClick={showPrevSlide}
                aria-label="Imagem anterior"
              >
                <svg width="30" height="30" viewBox="0 0 50 50" fill="none" aria-hidden="true">
                  <path
                    d="M31.25 12.5L18.75 25L31.25 37.5"
                    stroke="#F6FF00"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className={`${styles.controlBtn} ${styles.controlNext}`}
                onClick={showNextSlide}
                aria-label="Próxima imagem"
              >
                <svg width="30" height="30" viewBox="0 0 50 50" fill="none" aria-hidden="true">
                  <path
                    d="M18.75 12.5L31.25 25L18.75 37.5"
                    stroke="#F6FF00"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <p className={styles.legenda}>Imagens ilustrativas</p>
            </div>
          </div>

          <section className={`${styles.section} ${styles.atualizacoes}`}>
            <h2>Atualizações Recentes V.alpha 1.1</h2>
            <ul className={styles.updateList}>
              {RECENT_UPDATES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Inicio;
