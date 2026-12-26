import debitWidget from '../../../assets/icons/independent-homer-debit-widget.png';
import crown from '../../../assets/icons/crown.png';
import cards from '../../../assets/images/img/card-TBlack.png'

// import type { User } from '../../types/user';



const Debit = () => {
    return (
        <div className="left_list-items independent-homer-debit-widget">
            <img className="all-icons_items" src={debitWidget}
                alt="виджет «Дебет» от Independent Homer" />
            <div className="">
                <a href="#" className="coast-block">
                    <div className="coast-block__balanse">
                        <span className="balanse__my-money">
                            <p className="balanse">100p</p>
                        </span>
                        <span className="leaft-item tui_homer">
                            <img src={crown} alt="корона" />
                            <p className="crowns">0</p>
                        </span>
                    </div>
                </a>
                <div className="coast-block__molecule-account-subtitle">
                    <p className="account-subtitle__text account">black</p>
                </div>
                <div className="coast-block__my-cards">
                    <img src={cards} alt="карта тинькофф блэк" />
                </div>
            </div>
        </div>
    );
}

export default Debit;
