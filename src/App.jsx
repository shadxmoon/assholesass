import './App.css'

function App() {

  return (
    <>
    <div className='form-container'>
      <form action="" className='auth'>
        <div>
          <input className="auth__value" type="text" name="login" placeholder="Введите логин" />
        </div>
        <div>
          <input type="password" name="password" placeholder="Введите пароль"/>
        </div>
        <div>
          <input className="auth__btn auth__btn--login" type="submit" value="Войти"/>
        </div>
        <div>
          <input className="auth__btn auth__btn--reg" type="submit" value="Регистрация"/>
        </div> 
     </form>
    </div>

    <div className='catalog col-1 col-2 col-3 col-4'>
      <div className='item'></div>
      <div className='item'></div>
      <div className='item'></div>
      <div className='item'></div>
      <div className='item'></div>
      <div className='item'></div>
      <div className='item'></div>
      <div className='item'></div>
    </div>
    </>
  )
}

export default App
