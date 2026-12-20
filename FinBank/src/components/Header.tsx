import profileIcon from '../assets/icons/profile.png';
import { useState } from 'react';

type Link = {
    text: string;
    href: string;
};

const Header = () => {

    let links: Link[] = [
        { text: "Главная", href: "#" },
        { text: "Операции", href: "#" },
        { text: "Платежи", href: "#" },
        { text: "Бонусы", href: "#" },
        { text: "Город", href: "#" },
        { text: "Еще", href: "#" }
    ];

    const [active, setActive] = useState(0);
    
    function handleClick(index: number) {
        setActive(index)
    }
    let link = links.map((value, index) => <a key={index} onClick={() => handleClick(index)} href={value.href} className={active === index ? "header-link active-nav_link" : "header-link"}>{value.text}</a>)
    return (
        <header className="main-header">
            <div className="header-container">
                <nav className="header-nav">
                    {link}
                </nav>
                <a href="/profile/" className="header-profile">
                    <span className="profile-name nameUser"></span>
                    <img className="profile-avatar" src={profileIcon} alt="Профиль" />
                </a>
            </div>
        </header>
    );
}

export default Header;
