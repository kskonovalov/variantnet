import styles from "./style.module.scss";

type HeaderProps = {
  title: string;
  tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

const Header = (props: HeaderProps) => {
  const { title, tag } = props;
  const Tag = tag;
  return <Tag className={styles[tag]}>{title}</Tag>;
};

export default Header;
