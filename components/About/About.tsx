import Image from "next/image";
import style from "./About.module.css";

export const About = () => {
  return (
    <div className={style.about}>
      <div className={style.about__info}>
        <h2 className={style.about__title}>О Нас</h2>
        <h3 className={style.about__title__des}>
          Мы — больше, чем просто команда
        </h3>
        <p className={style.about__des}>
          Hades-team молодая команда разработчиков и дизайнеров, которая быстро
          набирает обороты. Мы собрали фронтов, беков, UX/UI-дизайнеров и других
          специалистов, чтобы вместе создавать сильные цифровые продукты.
          Проектов пока не так много но каждый из них с результатом, которым мы
          гордимся. О нас уже говорят хорошо, и это только начало. Дальше —
          больше.
        </p>
        <div className={style.hero__styts}>
          <div className={style.hero__styts__item}>
            <div>
              <span className={style.hero__styts__number}>1</span>
            </div>
            <div>
              <span className={style.hero__styts__text}>Лет опыта</span>
            </div>
          </div>
          <div className={style.hero__styts__item}>
            <div>
              <span className={style.hero__styts__number}>50+</span>
            </div>
            <div>
              <span className={style.hero__styts__text}>Проектов</span>
            </div>
          </div>
          <div className={style.hero__styts__item}>
            <div>
              <span className={style.hero__styts__number}>20+</span>
            </div>
            <div>
              <span className={style.hero__styts__text}>Клиентов</span>
            </div>
          </div>
        </div>
      </div>
      <div className={style.about__photo}>
        <Image src="/about.png" width={280} height={280} alt="aboutPhoto" />
      </div>
    </div>
  );
};
