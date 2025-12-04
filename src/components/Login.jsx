import { Button } from "@/components/ui/button"
import "./Login.css"

function Login({ onLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin()
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">Giriş Yap</h1>
          <p className="login-subtitle">Hesabınıza giriş yapmak için bilgilerinizi girin</p>
        </div>
        
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Kullanıcı Adı
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-input"
              placeholder="Kullanıcı adınızı girin"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Şifre
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="Şifrenizi girin"
            />
          </div>
          
          <Button
            type="submit"
            className="login-button"
          >
            Giriş Yap
          </Button>
        </form>
      </div>
    </div>
  )
}

export default Login

