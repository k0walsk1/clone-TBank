import SideBar from './Sidebar/SideBar';
import MainContant from './MainContant/MainContant';


const Main = () => {
    return (
        <div className='main'>
                <h1 className="main-title">
                    Добро пожаловать, <span className="nameUser"></span>!
                </h1>
            <div className="main-container">
                <SideBar />
                <MainContant />
            </div>
        </div>
    );
}

export default Main;
