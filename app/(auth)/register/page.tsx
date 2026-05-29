import { RegisterForm } from '@/components/auth/RegisterForm';
import RedirectIfAuthenticated from '@/components/auth/RedirectIfAuthenticated';

export default function RegisterPage() {
  return (
    <RedirectIfAuthenticated>
      <RegisterForm />
    </RedirectIfAuthenticated>
  );
}