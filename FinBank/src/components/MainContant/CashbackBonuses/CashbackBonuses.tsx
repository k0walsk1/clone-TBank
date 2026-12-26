
const CashbackBonuses = () => {

    type exempleBonuses = {
        style: string,
        title: string
        text: string
        img: string,
        alt: string,
        bgImg: string
    }

    const exempleBonus: exempleBonuses[] = [
        {
            style: 'exemple-bonuses_first',
            title: 'Пятёрочка Доставка',
            text: 'Кэшбек 50%',
            img: 'https://imgproxy.cdn-tinkoff.ru/zoom_05:compressed95/aHR0cHM6Ly9tcy1zdGF0aWMtaW1hZ2VzLnQtc3RhdGljLnJ1L3BhcnRuZXItMTUxMjEtaW1hZ2UyODAtNDM4MTA2ODgucG5n',
            alt: 'иконка 5рочки',
            bgImg: 'https://imgproxy.cdn-tinkoff.ru/zoom_05:compressed95/aHR0cHM6Ly9tcy1zdGF0aWMtaW1hZ2VzLnQtc3RhdGljLnJ1L3BhcnRuZXItaW1hZ2UxMjUyLWQ5YjE1ZTliYWM3YjQ1NmU4OWEyZGE0OGMxYWIyNjdiLnBuZw=='
        },
        {
            style: 'exemple-bonuses_second',
            title: 'Яндекс Лавка',
            text: 'Кэшбек 33%',
            img: 'https://imgproxy.cdn-tinkoff.ru/zoom_05:compressed95/aHR0cHM6Ly9tcy1zdGF0aWMtaW1hZ2VzLnQtc3RhdGljLnJ1L3BhcnRuZXItMTE1ODktaW1hZ2UyODAtMjZlYjk2MDYucG5n',
            alt: 'иконка 5рочки',
            bgImg: 'https://imgproxy.cdn-tinkoff.ru/zoom_05:compressed95/aHR0cHM6Ly9tcy1zdGF0aWMtaW1hZ2VzLnQtc3RhdGljLnJ1L29mZmVyLWltYWdlMTI1Mi02NGZhNTM5ZTgwODE0ZjExYjFlOWMzOTE4MGI4MWQ3OC5wbmc='
        }
    ]

    const bonus = exempleBonus.map((value, index) =>
        <div key={index} className={value.style}>
            <h4 className="exemple-bonuses_title">
                {value.title}
            </h4>
            <p className="exemple-bonuses_text">
                {value.text}
            </p>
            <img className="exemple-bonuses_logo"
                src={value.img}
                alt={value.alt} />
            <img className="exemple-bonuses_bg"
                src={value.bgImg}
                alt="фон предложения" />
        </div>
    )

    return (
        <div className="cashback-bonuses">
            <div className="cashback-bonuses_top">
                <h2 className="cashback-bonuses_top-title">
                    Кэшбек и бонусы
                </h2>
                <a href="#" className="cashback-bonuses_top-link">Все предложения</a>
            </div>
            <div className="exemple-bonuses">
                {bonus}
            </div>
        </div>
    );
}

export default CashbackBonuses;
