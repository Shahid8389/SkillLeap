import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../../../components/Config";
import toast from "react-hot-toast";

const UpdateRequirement = ({
  isOpen,
  setIsOpen,
  requirement,
  setRequirement,
  requirements,
  setRequirements,
}) => {
  const [loading, setLoading] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors },
    setError,
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);

    await fetch(`${apiUrl}/requirements/${requirement.id}`, {
      method: "PUT",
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
          const updatedRequirements = requirements.map((requirement) =>
            requirement.id == result.data.id
              ? { ...requirement, text: result.data.text }
              : requirement
          );
          setRequirements(updatedRequirements);

          setLoading(false);

          toast.success(result.message);
        } else {
          toast.error("Something went wrong");
        }
      });
  };

  useEffect(() => {
    if (requirement) {
      reset({
        requirement: requirement.text,
      });
    }
  }, [requirement]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    isOpen && (
      <>
        <div className="absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex items-center justify-center">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative bg-white px-10 py-9 rounded-xl w-[70%]"
          >
            <h1 className="text-center text-2xl text-neutral-800 font-medium">
              Update Requirement
            </h1>

            <div className="mt-6">
              <label htmlFor="requirement">Requirement</label>

              <input
                {...register("requirement", {
                  required: "The requirement field is required.",
                })}
                className={`border border-gray-500 rounded-md outline-none text-sm py-1 px-2 w-full ${
                  errors.requirement &&
                  "border-red-500 focus:ring-1 focus:ring-red-500 "
                }`}
                type="text"
                placeholder="Requirement"
                id="requirement"
              />

              {errors.requirement && (
                <p className="text-sm text-red-600">
                  {errors.requirement.message}
                </p>
              )}
            </div>

            <div className="flex gap-10 mt-4">
              <button
                onClick={() => setIsOpen(false)}
                className="py-1.5 px-8 text-base font-medium rounded-md cursor-pointer mt-3 w-fit mb-2 border border-gray-500"
              >
                Cancel
              </button>

              <button
                disabled={loading}
                className="bg-blue-500 active:bg-blue-600 py-1.5 px-8 text-base font-medium shadow-lg rounded-md text-white cursor-pointer mt-3 w-fit mb-2"
              >
                {loading === false ? "Save" : "Please wait..."}
              </button>
            </div>
          </form>
        </div>
      </>
    )
  );
};

export default UpdateRequirement;
