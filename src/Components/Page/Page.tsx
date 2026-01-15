import Header from "../Header";
import CardBoard from "../CardBoard";
import styles from "./style.module.scss";

function Page() {
  return (
    <section className={styles.container}>
      <Header title={"Design weekly"} tag={"h1"} />
      <p>A board to keep track of design progress.</p>
      <CardBoard />
    </section>
  );
}

export default Page;
