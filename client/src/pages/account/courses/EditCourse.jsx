import React, { useEffect, useState } from "react";
import Layout from "../../../components/Layout";
import UserSidebar from "../../../components/UserSidebar";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../../../components/Config";
import toast from "react-hot-toast";
import ManageOutcome from "./ManageOutcome";
import ManageRequirement from "./ManageRequirement";
import EditCover from "./EditCover";

const EditCourse = () => {
  const navigate = useNavigate();
  const params = useParams();

  const [categories, setCategories] = useState([]);
  const [levels, setLevels] = useState([]);
  const [languages, setLanguages] = useState([]);

  const [loading, setLoading] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors },
    setError,
    reset,
  } = useForm({
    defaultValues: async () => {

      await fetch(`${apiUrl}/courses/${params.id}`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((result) => {

          if (result.status == 200) {

            reset({
              title: result.data.title,
              category: result.data.category_id,
              level: result.data.level_id,
              language: result.data.language_id,
              description: result.data.description,
              sell_price: result.data.price,
              cross_price: result.data.cross_price,
            });
          } else {
            toast.error("Something went wrong");
          }
        });
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);

    await fetch(`${apiUrl}/courses/${params.id}`, {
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
        setLoading(false);

        if (result.status == 200) {
          toast.success(result.message);
        } else {
          const errors = result.errors;

          Object.keys(errors).forEach((field) => {
            setError(field, { message: errors[field][0] });
          });
        }
      });
  };

  const courseMetaData = async () => {

    await fetch(`${apiUrl}/courses/meta-data`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((result) => {

        if (result.status == 200) {

          setCategories(result.categories);
          setLevels(result.levels);
          setLanguages(result.languages);
        } else {
          toast.error("Something went wrong");
        }
      });
  };

  useEffect(() => {
    courseMetaData();
  }, []);

  return (
    <Layout>
      <div className="xl:px-12 px-10 max-sm:px-4 mt-7 flex max-md:flex-col md:gap-4 gap-6">
        {/* Left Side */}
        <div className="inline-flex flex-col gap-3">
          <UserSidebar width="min-w-56" />
        </div>

        {/* Right Side */}
        <div className="w-full">
          <div className="grid md:grid-cols-[1.5fr_1fr] grid-cols-1 gap-3">
            <div>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-3"
              >
                <h2 className="font-medium text-xl">Course Details</h2>

                {/* Title */}
                <div>
                  <label htmlFor="title">Title</label>

                  <input
                    {...register("title", {
                      required: "The title field is required.",
                    })}
                    className={`border border-gray-500 rounded-md outline-none text-sm py-1 px-2 w-full ${
                      errors.title &&
                      "border-red-500 focus:ring-1 focus:ring-red-500 "
                    }`}
                    type="text"
                    placeholder="Title"
                    id="title"
                  />

                  {errors.title && (
                    <p className="text-sm text-red-600">
                      {errors.title.message}
                    </p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label htmlFor="category">Category</label>

                  <select
                    className={`w-full border border-gray-500 py-1 px-2 rounded-md text-sm ${
                      errors.category &&
                      "border-red-500 focus:ring-1 focus:ring-red-500 "
                    }`}
                    id="category"
                    {...register("category", {
                      required: "The category field is required.",
                    })}
                  >
                    <option disabled value="" >Select a Category</option>
                    {categories && categories.length > 0 &&
                      categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                  </select>

                  {errors.category && (
                    <p className="text-sm text-red-600">
                      {errors.category.message}
                    </p>
                  )}
                </div>

                {/* Level */}
                <div>
                  <label htmlFor="level">Level</label>

                  <select
                    className={`w-full border border-gray-500 py-1 px-2 rounded-md text-sm ${
                      errors.category &&
                      "border-red-500 focus:ring-1 focus:ring-red-500 "
                    }`}
                    id="level"
                    {...register("level", {
                      required: "The level field is required.",
                    })}
                  >
                    <option disabled value="">Select a Level</option>
                    {levels && levels.length > 0 &&
                      levels.map((level) => (
                        <option key={level.id} value={level.id}>
                          {level.name}
                        </option>
                      ))}
                  </select>

                  {errors.level && (
                    <p className="text-sm text-red-600">
                      {errors.level.message}
                    </p>
                  )}
                </div>

                {/* Language */}
                <div>
                  <label htmlFor="language">Language</label>

                  <select
                    className={`w-full border border-gray-500 py-1 px-2 rounded-md text-sm ${
                      errors.language &&
                      "border-red-500 focus:ring-1 focus:ring-red-500 "
                    }`}
                    id="language"
                    {...register("language", {
                      required: "The language field is required.",
                    })}
                  >
                    <option disabled value="">Select a Language</option>
                    {languages && languages.length > 0 &&
                      languages.map((language) => (
                        <option key={language.id} value={language.id}>
                          {language.name}
                        </option>
                      ))}
                  </select>

                  {errors.language && (
                    <p className="text-sm text-red-600">
                      {errors.language.message}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description">Description</label>

                  <textarea
                    className={`w-full border border-gray-500 py-1 px-2 rounded-md text-sm`}
                    id="description"
                    placeholder="Description"
                    rows={5}
                    {...register("description")}
                  ></textarea>
                </div>

                <h2 className="font-medium text-xl">Pricing</h2>

                {/* Sell Price */}
                <div>
                  <label htmlFor="sell-price">Sell Price</label>

                  <input
                    {...register("sell_price", {
                      required: "The sell price field is required.",
                    })}
                    className={`border border-gray-500 rounded-md outline-none text-sm py-1 px-2 w-full ${
                      errors.sell_price &&
                      "border-red-500 focus:ring-1 focus:ring-red-500 "
                    }`}
                    type="text"
                    placeholder="Sell Price"
                    id="sell-price"
                  />

                  {errors.sell_price && (
                    <p className="text-sm text-red-600">
                      {errors.sell_price.message}
                    </p>
                  )}
                </div>

                {/* Cross Price */}
                <div>
                  <label htmlFor="cross-price">Cross Price</label>

                  <input
                    {...register("cross_price")}
                    className={`border border-gray-500 rounded-md outline-none text-sm py-1 px-2 w-full `}
                    type="text"
                    placeholder="Cross Price"
                    id="cross-price"
                  />
                </div>

                <button
                  disabled={loading}
                  className="bg-blue-500 active:bg-blue-600 py-1.5 px-8 text-base font-medium shadow-lg rounded-md text-white cursor-pointer mt-3 w-fit"
                >
                  {loading === false ? "Update" : "Please wait..."}
                </button>
              </form>
            </div>

            {/* Right Side - 3 */}
            <div>
              <ManageOutcome />
              <ManageRequirement />
              <EditCover />
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EditCourse;
