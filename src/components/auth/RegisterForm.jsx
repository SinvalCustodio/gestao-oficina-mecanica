import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../layout/Icon';
import AuthLayout from './AuthLayout';
import { authService } from '../../services/api';
import { validateEmail, validatePassword, validateRequired } from '../../utils/validators';

const RegisterForm = ({ onRegistrationSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field) => (event) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setFormError('');
  };

  const validateForm = () => {
    const nameResult = validateRequired(formData.name, 'Nome');
    const emailResult = validateEmail(formData.email);
    const passwordResult = validatePassword(formData.password);
    const nextErrors = {};

    if (!nameResult.isValid) nextErrors.name = nameResult.message;
    if (!emailResult.isValid) nextErrors.email = emailResult.message;
    if (!passwordResult.isValid) nextErrors.password = passwordResult.message;
    if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = 'As senhas não correspondem.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');

    if (!validateForm()) {
      setFormError('Revise os campos destacados para continuar.');
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await authService.registrar({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password
      });
      onRegistrationSuccess(user.email);
    } catch (error) {
      setFormError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      step="02 / CADASTRO"
      eyebrow="COMECE POR AQUI"
      title="Crie sua conta"
      description="Informe seus dados para acessar a gestão da sua oficina."
      cardClassName="register-card"
    >
      {formError && (
        <div className="login-error" role="alert">
          <span className="login-error-mark">!</span>
          <span>{formError}</span>
        </div>
      )}

      <form className="login-form register-form" onSubmit={handleSubmit} noValidate>
        <div className="login-field">
          <label htmlFor="register-name">Nome completo</label>
          <div className="login-input-wrap">
            <Icon name="user" size={18} />
            <input
              id="register-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={updateField('name')}
              placeholder="Seu nome"
              autoComplete="name"
              maxLength={120}
              aria-invalid={Boolean(errors.name)}
              required
            />
          </div>
          {errors.name && <span className="field-message">{errors.name.replace(/^⚠️\s*/, '')}</span>}
        </div>

        <div className="login-field">
          <label htmlFor="register-email">E-mail</label>
          <div className="login-input-wrap">
            <Icon name="mail" size={18} />
            <input
              id="register-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={updateField('email')}
              placeholder="voce@suaoficina.com.br"
              autoComplete="email"
              maxLength={254}
              aria-invalid={Boolean(errors.email)}
              required
            />
          </div>
          {errors.email && <span className="field-message">{errors.email.replace(/^⚠️\s*/, '')}</span>}
        </div>

        <div className="login-field">
          <label htmlFor="register-phone">Telefone <span className="login-field-hint">(opcional)</span></label>
          <div className="login-input-wrap">
            <Icon name="phone" size={18} />
            <input
              id="register-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={updateField('phone')}
              placeholder="(00) 00000-0000"
              autoComplete="tel"
              maxLength={24}
            />
          </div>
        </div>

        <div className="login-field">
          <label htmlFor="register-password">Senha</label>
          <div className="login-input-wrap">
            <Icon name="lock" size={18} />
            <input
              id="register-password"
              name="new-password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={updateField('password')}
              placeholder="Crie uma senha segura"
              autoComplete="new-password"
              maxLength={72}
              aria-invalid={Boolean(errors.password)}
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
          <span className="login-field-hint register-password-hint">Mínimo de 8 caracteres, com maiúscula, minúscula e número.</span>
          {errors.password && <span className="field-message">{errors.password.replace(/^⚠️\s*/, '')}</span>}
        </div>

        <div className="login-field">
          <label htmlFor="register-confirm-password">Confirme sua senha</label>
          <div className="login-input-wrap">
            <Icon name="lock" size={18} />
            <input
              id="register-confirm-password"
              name="new-password-confirm"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={updateField('confirmPassword')}
              placeholder="Digite a senha novamente"
              autoComplete="new-password"
              maxLength={72}
              aria-invalid={Boolean(errors.confirmPassword)}
              required
            />
            <button
              className="password-toggle"
              type="button"
              onClick={() => setShowConfirmPassword((visible) => !visible)}
              aria-label={showConfirmPassword ? 'Ocultar confirmação' : 'Mostrar confirmação'}
              title={showConfirmPassword ? 'Ocultar confirmação' : 'Mostrar confirmação'}
            >
              <Icon name={showConfirmPassword ? 'eye-off' : 'eye'} size={18} />
            </button>
          </div>
          {errors.confirmPassword && <span className="field-message">{errors.confirmPassword}</span>}
        </div>

        <button type="submit" className="login-submit" disabled={isSubmitting}>
          {isSubmitting ? 'Criando sua conta...' : 'Criar minha conta'}
          {!isSubmitting && <Icon name="arrow" size={18} />}
        </button>
      </form>

      <div className="signup-prompt signup-prompt-secondary">
        <span>Já tem uma conta?</span>
        <Link to="/login">Entrar <Icon name="chevron" size={15} /></Link>
      </div>

      <p className="login-privacy"><Icon name="shield" size={15} /> Sua senha é protegida e nunca fica no navegador</p>
    </AuthLayout>
  );
};

export default RegisterForm;
