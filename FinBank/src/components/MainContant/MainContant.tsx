import SearchLine from "./SearchLine/SearchLine";
import CashbackBonuses from "./CashbackBonuses/CashbackBonuses";
import OperationsMonth from "./OperationsMonth/OperationsMonth";

import Phone from '../../assets/icons/phone.png'
import Requisites from '../../assets/icons/requisites.png'
import Iphone from '../../assets/icons/iphone.png'
import Qr from '../../assets/icons/qr.png'


const MainContant = () => {
    type paymentMethod = {
        img: string,
        alt: string,
        text: string
    }

    const paymentMethods: paymentMethod[] = [
        { img: Phone, alt: 'иконка перевода по номеру', text: 'Перевести по телефону' },
        { img: Requisites, alt: 'иконка перевода по реквизитам', text: 'Перевести по реквизитам' },
        { img: Iphone, alt: 'икконка оплаты мобсвязи', text: 'Опталить мобильный' },
        { img: Qr, alt: 'иконка qr', text: 'Распознать квтианцию' },
    ]

    const Methods = paymentMethods.map((value, index) => 
        <li key={index} className="rigth_list-items">
            <img src={value.img} alt={value.alt} className="list-items__iron" />
            <p className="list-items__text">{value.text}</p>
        </li>
    )

    return (
        <div className="main-container-section_rigth">
            <SearchLine />

            <ul className="payment-methods">
                {Methods}
            </ul>

            <CashbackBonuses />

            <OperationsMonth />
        </div>
    );
}

export default MainContant;
