import React from "react";
import Layout from "../../../components/Layout";
import UserSidebar from "../../../components/UserSidebar";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../../../components/Config";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CreateCourse = () => {
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
    setError,
  } = useForm();

  const onSubmit = async (data) => {

    await fetch(`${apiUrl}/courses`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {

        if (result.status == 200) {
          toast.success(result.message);

          navigate("/account/courses/edit/" + result.data.id);
        } else {
          toast.error(result.message);
        }
      });
  };

  return (
    <Layout>
      <div className="xl:px-12 px-10 max-sm:px-4 mt-7 flex max-md:flex-col md:gap-6 gap-6">
        {/* Left Side */}
        <div className="inline-flex flex-col gap-3">
          <UserSidebar />
        </div>

        {/* Right Side */}
        <div className="w-full">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="title">Course Title</label>

              <input
                {...register("title", {
                  required: "The title field is required.",
                })}
                className={`border border-gray-500 rounded-md outline-none py-1 px-2 w-full ${
                  errors.title &&
                  "border-red-500 focus:ring-1 focus:ring-red-500 "
                }`}
                type="text"
                placeholder="Title"
              />

              {errors.title && (
                <p className="text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            <button className="bg-blue-500 active:bg-blue-600 py-1.5 px-8 text-base font-medium shadow-lg rounded-md text-white cursor-pointer mt-3">
              Continue
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default CreateCourse;
