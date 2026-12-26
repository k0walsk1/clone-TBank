import { useState } from "react"

const OperationsMonth = () => {

    type btnTexts = {
        text: string
    }
    const btnText: btnTexts[] = [
        { text: "Траты" },
        { text: "Поплнения" },
    ]
    const [active, useActive] = useState(0)
    function switcher(index: number){
        useActive(index)
    }

    const categori = btnText.map((value, index) =>
        <button key={index} onClick={() => switcher(index)} className={active === index ? 'categori-btn active' : 'categori-btn '}>
            {value.text}
        </button>
    )

    return (
        <div className="operations-month">
            {/* <!-- Операции в месяце --> */}
            <div className="">
                <a href="">
                    <h2 className="operations-month_title">
                        Операции в 'месяце'
                    </h2>
                </a>
                <div className="operations-month_categoris">
                    {categori}
                </div>
                <div className="">
                    {/* <!-- категории трат или пополнений --> 
                        тренировки, покупки, кафе
                    */}
                </div>
            </div>
            <div className="">
                {/* <!-- диаграмма трат или пополнений --> 
                    круговая диаграмма которая несет себе статистику трат или пополнений
                */}

            </div>
        </div>
    );
}

export default OperationsMonth;
