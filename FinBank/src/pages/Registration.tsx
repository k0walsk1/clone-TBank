import '../styles/registration.css'
// import User from '../types/user'

// const registrationForm = document.querySelector('#registrationForm')
// const URL = "http://localhost:3000/users"



// let firstName = document.getElementById('firstName')
// let lastName = document.getElementById('lastName')
// let phone = document.getElementById('phone')
// let password = document.getElementById('password')
// let confirmPassword = document.getElementById('confirmPassword')
// let terms = document.getElementById('terms')

// async function registrationForm(event) {
//     event.preventDefault();
//     const newUser: User = {
//         firstName: firstName.value,
//         lastName: lastName.value,
//         phone: phone.value,
//         password: password.value,
//         terms: terms.checked,
//         balanse: 0,
//         account: 0,
//         crowns: 0,
//     }

//     try {
//         let check = await fetch(URL)
//         let oldUsers = await check.json();

//         if (oldUsers.some((users) => newUser.phone === users.phone)) {
//             showPopup('Этот номер уже занят!');
//         } else if (Object.values(newUser).some((res) => res.confirmPassword === password.value)) {
//             showPopup('Пароли не совпадают!');
//         } else if (Object.values(newUser).some((res) => res.toString().trim() === '')) {
//             showPopup('Заполните все поля!');
//         } else if (Object.values(newUser).some((res) => res === false)) {
//             showPopup('Примите условия соглашения!');
//         } else {
//             let response = await fetch(URL, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(newUser),
//             });

//             let creatddUser = await response.json()

//             window.location.href = `index.html?userId=${creatddUser.id}`
//             console.log(response.status);
//             console.log(response.ok);
//         }

//     } catch (error) {
//         showPopup('ошибка 404');
//     }
// });


// // toast

// let popup = document.getElementById('popup');

// function showPopup(message) {
//     popup.textContent = message
//     popup.classList.add('active')

//     setTimeout(() => {
//         popup.classList.remove('active')
//     }, 3000);
// }


const Registration = () => {
    return (
        <div className="registration-page">
            <section className="registration-card">

                <a href="#" className="logo">
                    <span className="logo-icon">F</span>
                    <span>fintech</span>
                </a>

                <div className="registration-header">
                    <h1>Создать аккаунт</h1>
                    <p>Заполните данные, чтобы начать пользоваться Fintech</p>
                </div>

                <form className="registration-form"   id="registrationForm" > {/*onSubmit={registrationForm}*/}

                    <div className="form-row">

                        <div className="form-group">
                            <label htmlFor="firstName">Имя</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                placeholder="Введите имя"
                                autoComplete="given-name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="lastName">Фамилия</label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                placeholder="Введите фамилию"
                                autoComplete="family-name"
                                required
                            />
                        </div>

                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">Номер телефона</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            placeholder="+7 999 777 77 77"
                            autoComplete="tel"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Пароль</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Минимум 8 символов"
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Повторите пароль</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Повторите пароль"
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <div className="form-checkbox">
                        <input
                            type="checkbox"
                            id="terms"
                            name="terms"
                            required
                        />
                        <label htmlFor="terms">
                            Я принимаю условия использования сервиса
                        </label>
                    </div>

                    <button type="submit" className="submit-button">
                        Зарегистрироваться
                    </button>

                    <p className="form-message" id="formMessage" aria-live="polite"></p>

                </form>

                <div className="registration-footer">
                    Уже есть аккаунт?
                    <a href="/">Войти</a>
                </div>

            </section>

            <div className="page-description">
                <h2>Управляйте финансами проще</h2>
                <p>
                    Все ваши счета, переводы и финансовая аналитика
                    в одном удобном пространстве.
                </p>
            </div>


            {/* <!-- toast --> */}
            <div className="popup" id="popup"></div>

        </div>
    );
}

export default Registration;
