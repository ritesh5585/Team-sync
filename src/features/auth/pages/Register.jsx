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
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition-all duration-200 shadow-md shadow-purple-600/10 hover:shadow-purple-600/20 active:scale-[0.98]"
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
