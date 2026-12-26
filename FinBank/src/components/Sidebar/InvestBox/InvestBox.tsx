import widgetInvestbox from "../../../assets/icons/widget-investbox.png"

const InvestBox = () => {
    return (
        <div className = "left_list-items widget-investbox">
                    {/* <!-- виджет "Инвестиционная  панель" --> */ }
                    < img className = "all-icons_items" src = {widgetInvestbox}
    alt = "виджет Инвестиционная  панель" />
        <div className="">
            <a href="#" className="coast-block">
                <div className="coast-block__balanse">
                    <span className="">
                        <p className="">'132,03 ₽'</p>
                    </span>
                </div>

            </a>
            <div className="coast-block__molecule-account-subtitle">
                <p className="account-subtitle__text">'Инвесткопилка'</p>
            </div>
        </div>
        </div >
    );
}

export default InvestBox;
