import styles from './Contato.module.css';

const CONTACT_EMAIL = 'jolpstudio@example.com';

function Contato() {
  return (
    <div className={styles.contato}>
      <div className={styles.container}>
        <section className={styles.content}>
          <h1 className={styles.titulo}>Você pode falar conosco pelo nosso email:</h1>

          <div className={styles.emailBox}>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
              {CONTACT_EMAIL}
            </a>
          </div>

          <p className={styles.mensagemAdicional}>
            Envie sugestões! Estamos mais do que dispostos a ouvir ideias, e se sinta à vontade
            para reportar bugs.
          </p>
        </section>
      </div>
    </div>
  );
}

export default Contato;
