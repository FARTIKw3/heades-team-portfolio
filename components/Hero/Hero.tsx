import style from "./Hero.module.css";

export const Hero = () => {
  return (
    <div className={style.hero}>
      <div className={style.hero__text}>
        <h1 className={style.hero__title}>Услуги по созданию iT продукта</h1>
        <p className={style.hero__dest}>
          Front-End и Back-End разработчики, а также UI/UX дизайнеры
        </p>
      </div>
      <div className={style.hero__buttons}>
        <button className={style.hero__contact}>Связаться с нами</button>
        <button className={style.hero__project}>Посмотреть работы</button>
      </div>
    </div>
  );
};
