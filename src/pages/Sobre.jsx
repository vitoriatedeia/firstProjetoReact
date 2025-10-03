// import "./Sobre.modules.css";

import styles from "./Sobre.module.css";

function Sobre() {
  return (
    <section className={styles.container}>
      <h1>Sobre</h1>

      <div className={styles.items}>
        <div className={styles.cards}></div>
        <div className={styles.cards}></div>
      </div>
    </section>
  );
}

export default Sobre;
