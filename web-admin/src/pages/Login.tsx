import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()

  return (
    <div className="login">
      <form
        className="box urlap"
        onSubmit={(e) => {
          e.preventDefault()
          // TODO: POST /api/auth/login, a tokent elmenteni. Most csak továbblép.
          navigate('/')
        }}
      >
        <h1>Bejelentkezés</h1>
        <label>
          E-mail
          <input className="input" type="email" required />
        </label>
        <label>
          Jelszó
          <input className="input" type="password" required />
        </label>
        <button type="submit" className="gomb">
          Bejelentkezés
        </button>
      </form>
    </div>
  )
}

export default Login
