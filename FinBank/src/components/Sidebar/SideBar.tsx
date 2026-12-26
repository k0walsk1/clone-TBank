
import Debit from './Debit/Debit';
import Invest from './Invest/Invest';
import InvestBox from './InvestBox/InvestBox';
import Product from './Product/Product';
import Savings from './Savings/Savings';

const SideBar = () => {

    type TComponentsSidebar = {
        component: React.ReactNode;
    };

    const arrComponentsSidebar: TComponentsSidebar[] = [
        { component: <Debit /> },
        { component: <Product /> },
        { component: <Savings /> },
        { component: <Invest /> },
        { component: <InvestBox /> },

    ];

    let ComponentsSidebar = arrComponentsSidebar.map((value, index) => <li key={index}>{value.component}</li>)

    return (
        <div className="main-container-section_left">
            <ul className="section-left_list">
                {ComponentsSidebar}
            </ul>
            <a className="primary" href="/new-product/">Новый счет или продукт</a>
        </div>
    );
}

export default SideBar;
