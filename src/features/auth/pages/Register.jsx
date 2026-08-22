import { LockKeyhole, Mail, UserRound } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import AuthLayout, {
  AuthField,
  emailIcon,
  passwordIcon,
} from "../components/AuthLayout";

const Register = () => {
  let { register, handleSubmit, onRegisterSubmit, errors, navigate } =
    useAuth();



  return (
    <AuthLayout
      activeTab="register"
      title="Create your account"
      subtitle="Join your team and get started"
      footer={<RegisterFooter />}
    >
      <form className="space-y-3" onSubmit={handleSubmit(onRegisterSubmit)}>
        <AuthField
         icon={<UserRound />}
          label="Full name"
          name="name"
          placeholder="Full name"
          autoComplete="name"
          register={register}
          errors={errors}
        />
        <AuthField
         icon={emailIcon}
          label="Email address"
          name="email"
          type="email"
          placeholder="Email address"
          autoComplete="email"
          register={register}
          errors={errors}
        />
         <AuthField
          icon={passwordIcon}
          label="Password"
          name="password"
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          password
          register={register}
          errors={errors}
        />
        <button
          className="h-11 w-full rounded-md bg-[#2468c7] text-sm font-semibold text-white transition-colors hover:bg-[#2e78dc]"
          type="submit"
        >
          Create account
        </button>
      </form>
    </AuthLayout>
  );
};

const RegisterFooter = () => (
  <p className="mt-6 text-center text-[13px] text-[#929ba7]">
    Already have an account?{" "}
    <Link className="text-[#4f94dc] hover:text-[#76b2ed]" to="/login">
      Login
    </Link>
  </p>
);

export default Register;
