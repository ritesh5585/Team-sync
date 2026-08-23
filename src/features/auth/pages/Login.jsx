import { Check } from "lucide-react";
import { Link } from "react-router";
import AuthLayout, {
  AuthField,
  emailIcon,
  passwordIcon,
} from "../components/AuthLayout";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const { handleSubmit, onLoginSubmit, navigate, errors, register } = useAuth();

  return (
    <AuthLayout
      activeTab="login"
      title="Welcome back!"
      subtitle="Login to continue to your account"
      footer={<LoginFooter />}
    >
      <form className="space-y-4" onSubmit={handleSubmit(onLoginSubmit)}>
        <AuthField
          icon={emailIcon}
          label="Email or username"
          name="email"
          placeholder="Email or Username"
          autoComplete="username"
          register={register}
          errors={errors}
        />
        <AuthField
          icon={passwordIcon}
          label="Password"
          name="password"
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          password
          register={register}
          errors={errors}
        />

        <div className="flex items-center justify-between gap-4 pt-0.5 text-[13px]">
          <label className="flex items-center gap-2 text-[#b6bdc7]">
            <input
              className="peer sr-only"
              type="checkbox"
              name="rememberMe"
              {...register("rememberMe")}
            />
            <span className="flex h-4 w-4 items-center justify-center rounded border border-[#5c6672] text-transparent peer-checked:border-[#3b82d0] peer-checked:bg-[#3b82d0] peer-checked:text-white">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            Remember me
          </label>
          <a
            className="text-[#4f94dc] hover:text-[#76b2ed]"
            href="#forgot-password"
          >
            Forgot password?
          </a>
        </div>

        <button
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition-all duration-200 shadow-md shadow-purple-600/10 hover:shadow-purple-600/20 active:scale-[0.98]"
          type="submit"
        >
          Login
        </button>
      </form>
    </AuthLayout>
  );
};

const LoginFooter = () => (
  <p className="mt-6 text-center text-[13px] text-[#929ba7]">
    Don&apos;t have an account?{" "}
    <Link className="text-[#4f94dc] hover:text-[#76b2ed]" to="/register">
      Register
    </Link>
  </p>
);

export default Login;
