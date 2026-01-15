import style from "./style.module.scss";
import type { CardProps } from "../../../types";

const Card = (props: CardProps) => {
  const { title, description, tags, avatars } = props;

  return (
    <div className={style.card}>
      {avatars && (
        <div className={style.avatars}>
          {avatars.map((avatar) => (
            <img
              key={avatar}
              src={avatar}
              alt="User Avatar"
              className={style.avatar}
            />
          ))}
        </div>
      )}
      <h4 className={style.title}>
        <a href="#" onClick={(e) => e.preventDefault()} className={style.link}>
          {title}
        </a>
      </h4>
      {description && <p className={style.description}>{description}</p>}
      {tags && (
        <div className={style.tags}>
          {tags.map((tag) => (
            <a
              key={tag}
              className={style.tag}
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              {tag}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default Card;
