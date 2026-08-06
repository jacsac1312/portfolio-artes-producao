import Cena3D from "@/components/cena/Cena3D";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.palco}>
      <Cena3D />
    </main>
  );
}
