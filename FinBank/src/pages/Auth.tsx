import '../styles/registration.css'

const Registration = () => {
    return (
        <div className="registration-page">
            <section className="registration-card">

                <a href="#" className="logo">
                    <span className="logo-icon">F</span>
                    <span>fintech</span>
                </a>

                <div className="registration-header">
                    <h1>Войти аккаунт</h1>
                    <p>Заполните данные, чтобы войти в личный кабинет Fintech</p>
                </div>

                <form className="registration-form" id="registrationForm">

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


                    <button type="submit" className="submit-button">
                        Войти
                    </button>

                    <p className="form-message" id="formMessage" aria-live="polite"></p>

                </form>

                <div className="registration-footer">
                    Еще не Зарегистрированы?
                    <a href="/register">Регистрация</a>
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
