import widgetInvest from "../../../assets/icons/widget-invest.png"

const Invest = () => {
    return (
        <div className="left_list-items widget-invest">
            {/* <!-- виджет "Инвестиций" --> */}
            <img className="all-icons_items" src={widgetInvest} alt="виджет Инвестиций" />
            <div className="">
                <a href="#" className="coast-block">
                    <div className="coast-block__balanse ">
                        <span className="">
                            <p className="">'377,83 ₽'</p>
                        </span>
                        <span className="leaft-item tui_invest">
                            <p className="">'-95 ₽ • 20,1%'</p>
                        </span>
                    </div>
                </a>
                <div className="coast-block__molecule-account-subtitle">
                    <p className="account-subtitle__text">'Инвестиции'</p>
                </div>
            </div>
        </div>
    );
}

export default Invest;
