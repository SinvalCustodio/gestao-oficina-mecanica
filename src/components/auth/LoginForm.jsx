import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../layout/Icon';
import AuthLayout from './AuthLayout';
import { authService } from '../../services/api';
import { validateEmail, validatePassword } from '../../utils/validators';

const LoginForm = ({ onLoginSuccess, initialError = '' }) => {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.registeredEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailValidation, setEmailValidation] = useState({ isValid: false, message: '' });
  const [passwordValidation, setPasswordValidation] = useState({ isValid: false, message: '' });
  const [loginError, setLoginError] = useState(initialError);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (location.state?.registeredEmail) {
      setEmail(location.state.registeredEmail);
    }
  }, [location.state]);

  useEffect(() => {
    setLoginError(initialError);
  }, [initialError]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoginError('');

    const emailResult = validateEmail(email);
    const passwordResult = validatePassword(password);
    setEmailValidation(emailResult);
    setPasswordValidation(passwordResult);

    if (!emailResult.isValid || !passwordResult.isValid) {
      setLoginError('Confira os campos indicados para continuar.');
      return;
    }

    setIsLoading(true);
    try {
      const user = await authService.entrar(email.trim(), password);
      onLoginSuccess(user);
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      step="01 / ACESSO"
      eyebrow="BEM-VINDO DE VOLTA"
      title="Entre na sua conta"
      description="Acesse o painel e acompanhe sua oficina de perto."
    >
      {location.state?.registrationComplete && (
        <div className="auth-success" role="status">
          Cadastro concluído. Entre com seu e-mail e sua nova senha.
        </div>
      )}

      {loginError && (
        <div className="login-error" role="alert">
          <span className="login-error-mark">!</span>
          <span>{loginError}</span>
        </div>
      )}

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <div className="login-field">
          <label htmlFor="login-email">E-mail</label>
          <div className="login-input-wrap">
            <Icon name="user" size={18} />
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setEmailValidation({ isValid: false, message: '' });
                setLoginError('');
              }}
              placeholder="voce@suaoficina.com.br"
              autoComplete="username"
              aria-invalid={Boolean(emailValidation.message && !emailValidation.isValid)}
              required
            />
          </div>
          {emailValidation.message && !emailValidation.isValid && (
            <span className="field-message">{emailValidation.message.replace(/^⚠️\s*/, '')}</span>
          )}
        </div>

        <div className="login-field">
          <div className="login-label-row">
            <label htmlFor="login-password">Senha</label>
            <span className="login-field-hint">Sua senha de acesso</span>
          </div>
          <div className="login-input-wrap">
            <Icon name="lock" size={18} />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setPasswordValidation({ isValid: false, message: '' });
                setLoginError('');
              }}
              placeholder="Digite sua senha"
              autoComplete="current-password"
              aria-invalid={Boolean(passwordValidation.message && !passwordValidation.isValid)}
              required
            />
            <button
              className="password-toggle"
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              title={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              <Icon name={showPassword ? 'eye-off' : 'eye'} size={18} />
            </button>
          </div>
          {passwordValidation.message && !passwordValidation.isValid && (
            <span className="field-message">{passwordValidation.message.replace(/^⚠️\s*/, '')}</span>
          )}
        </div>

        <button type="submit" className="login-submit" disabled={isLoading}>
          {isLoading ? 'Verificando acesso...' : 'Entrar na oficina'}
          {!isLoading && <Icon name="arrow" size={18} />}
        </button>
      </form>

      <div className="signup-prompt">
        <span>Ainda não tem uma conta?</span>
        <Link to="/cadastro">Criar minha conta <Icon name="chevron" size={15} /></Link>
      </div>

      <p className="login-privacy"><Icon name="shield" size={15} /> Sessão protegida pelo servidor da oficina</p>
    </AuthLayout>
  );
};

export default LoginForm;
