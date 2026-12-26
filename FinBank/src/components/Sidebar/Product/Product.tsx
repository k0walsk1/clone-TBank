import Girl from '../../../assets/images/img/img_product-widget/girl.png'
import Close from '../../../assets/icons/close.png'

import React, { useState } from 'react';


const Product = () => {
    const [showBaner, setShowBaner] = useState(true)

    function deliteElem() {
        setShowBaner(false)
    }


    return (
        showBaner && 
        <div className="independent-homer-product-widget-slot">
            <div className="by-simcard">
                <img className="by-simcard__img" src={Girl}
                    alt="оформите симку Мобайла" />
                <div className="by-simcard__wrapper">
                    <h3 className="">
                        1 200 минут и 50 ГБ <br />
                        за 390 ₽ в месяц
                    </h3>
                    <p className="">
                        Оформите симку Мобайла
                    </p>
                </div>
                <a onClick={deliteElem} className="close-btn">
                    <img src={Close} alt="закрытть" />
                </a>
            </div>
        </div>
    );
}

export default Product;
