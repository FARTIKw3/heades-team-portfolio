import style from "./Service.module.css";
import { ServiceData } from "./ServiceData";

export const Service = () => {
  return (
    <div className={style.service}>
      <div className={style.serviceСontainer}>
        {ServiceData.map((item, index) => (
          <div key={index} className={style.serviceСard}>
            <span className={style.serviceCardSpan}>{item.number}</span>
            <h2 className={style.serviceCardTitle}>{item.title}</h2>
            <ul className={style.serviceCardList}>
              <li className={style.serviceCardListItem}>{item.one}</li>
              <li className={style.serviceCardListItem}>{item.two}</li>
              <li className={style.serviceCardListItem}>{item.tree}</li>
              <li className={style.serviceCardListItem}>{item.four}</li>
            </ul>
          </div>
        ))}
      </div>
      <div className={style.serviceText}>
        <p>
          Мы объединяем экспертизу в разработке и дизайне — от интерфейсов до
          серверной логики.
        </p>
      </div>
    </div>
  );
};
