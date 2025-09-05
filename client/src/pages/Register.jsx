import React from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiUrl } from "../components/Config";
import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
    setError,
  } = useForm();

  const onSubmit = async (data) => {

    await fetch(`${apiUrl}/register`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status == 200) {
          toast.success(result.message);

          navigate("/account/login")
        } else {
          const errors = result.errors;
          Object.keys(errors).forEach((field) => {
            setError(field, { message: errors[field][0] });
          });
        }

      });
  };

  return (
    <Layout>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col justify-center items-center my-5 min-h-[50dvh]">
          <div className="flex gap-1 items-center">
            <h1 className="text-3xl">Register</h1>
            <p className="lg:w-8 w-6 h-[0.15rem] bg-gray-800 mt-1.5"></p>
          </div>

          <div className="w-full flex flex-col gap-3 items-center justify-center mt-5">
            <div className="w-[50%] lg:w-[35%] xl:w-[30%] max-sm:w-[70%]">
              <input
                {...register("name", {
                  required: "The name field is required.",
                })}
                className={`border border-gray-500 rounded-md outline-none py-1 px-2 w-full ${
                  errors.name &&
                  "border-red-500 focus:ring-1 focus:ring-red-500 "
                }`}
                type="text"
                placeholder="Name"
              />

              {errors.name && (
                <p className="text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div className="w-[50%] lg:w-[35%] xl:w-[30%] max-sm:w-[70%]">
              <input
                {...register("email", {
                  required: "The email field is required.",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
                className={`border border-gray-500 rounded-md outline-none py-1 px-2 w-full ${
                  errors.email &&
                  "border-red-500 focus:ring-1 focus:ring-red-500 "
                }`}
                type="email"
                placeholder="Email"
              />

              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div className="w-[50%] lg:w-[35%] xl:w-[30%] max-sm:w-[70%]">
              <input
                {...register("password", {
                  required: "The password field is required.",
                })}
                className={`border border-gray-500 rounded-md outline-none py-1 px-2 w-full ${
                  errors.password &&
                  "border-red-500 focus:ring-1 focus:ring-red-500 "
                }`}
                type="password"
                placeholder="Password"
              />

              {errors.password && (
                <p className="text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end w-[50%] lg:w-[35%] xl:w-[30%] max-sm:w-[70%] pt-2 text-sm">
            <p
              onClick={() => navigate("/account/login")}
              className="cursor-pointer"
            >
              Login here
            </p>
          </div>

          <div className="pt-8">
            <button
              type="submit"
              className="bg-blue-500 active:bg-blue-600 py-1.5 px-8 text-base font-medium shadow-lg rounded-md text-white cursor-pointer"
            >
              Register
            </button>
          </div>
        </div>
      </form>
    </Layout>
  );
};

export default Register;
