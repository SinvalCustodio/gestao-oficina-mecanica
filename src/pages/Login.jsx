import LoginForm from '../components/auth/LoginForm';

const Login = ({ onLogin, initialError }) => (
  <LoginForm onLoginSuccess={onLogin} initialError={initialError} />
);

export default Login;
