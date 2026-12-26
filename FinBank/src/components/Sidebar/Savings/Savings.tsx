import widgetSavings from "../../../assets/icons/widget-savings.png"

const Savings = () => {
    return (
        <div className="left_list-items widget-savings">
            {/* <!-- виджет "Сбережений" --> */}
            <img className="all-icons_items" src={widgetSavings} alt="виджет Сбережений" />
            <div className="">
                <a href="#" className="coast-block">
                    <div className="coast-block__balanse">
                        <span className="">
                            <p className="">'2,86 ₽'</p>
                        </span>
                        <span className="leaft-item tui_sevings">
                            <p className="">'+0,01 ₽'</p>
                        </span>
                    </div>

                </a>
                <div className="coast-block__molecule-account-subtitle">
                    <p className="account-subtitle__text">'на что-то'</p>
                </div>
            </div>

        </div>
    );
}

export default Savings;
