import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { loginEmployee } from "../state/auth/authAction";

export let useAuth = () => {
  let navigate = useNavigate();
  let dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onRegisterSubmit = (data) => {
    console.log(data);
  };
  const onLoginSubmit = async (data) => {
    try {
      await dispatch(loginEmployee(data)).unwrap();
      navigate("/home");
    } catch (error) {
      console.error(error);
    }
  };
  return {
    register,
    onLoginSubmit,
    onRegisterSubmit,
    handleSubmit,
    errors,
    navigate,
  };
};
