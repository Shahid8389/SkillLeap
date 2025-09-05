import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";
import { useParams } from "react-router-dom";
import UpdateRequirement from "./UpdateRequirement";
import { apiUrl, token } from "../../../components/Config";
import toast from "react-hot-toast";
import { MdDragIndicator } from "react-icons/md";

import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const ManageRequirement = () => {
  const params = useParams();

  const [loading, setLoading] = useState(false);

  const [requirements, setRequirements] = useState([]);

  const [requirement, setRequirement] = useState();

  const [isOpen, setIsOpen] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors },
    setError,
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);

    const formData = { ...data, course_id: params.id };

    await fetch(`${apiUrl}/requirements`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((result) => {

        if (result.status == 200) {
          const newRequirements = [...requirements, result.data];
          setRequirements(newRequirements);

          setLoading(false);

          toast.success(result.message);

          reset();
        } else {
          toast.error("Something went wrong");
        }
      });
  };

  const fetchRequirements = async (data) => {

    await fetch(`${apiUrl}/requirements?course_id=${params.id}`, {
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
          setRequirements(result.data);
        } else {
          toast.error("Something went wrong");
        }
      });
  };

  const deleteRequirement = async (id) => {

    if (confirm("Are you sure you want to delete")) {
      await fetch(`${apiUrl}/requirements/${id}`, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((result) => {

          if (result.status == 200) {
            const newRequirements = requirements.filter(
              (requirement) => requirement.id != id
            );

            setRequirements(newRequirements);

            toast.success(result.message);
          } else {
            toast.error("Something went wrong");
          }
        });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // smooth scroll effect
    });
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(requirements);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setRequirements(reorderedItems);
    saveOrder(reorderedItems);
  };

  const saveOrder = async (UpdatedRequirements) => {

    await fetch(`${apiUrl}/sort-requirements`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ requirements: UpdatedRequirements }),
    })
      .then((res) => res.json())
      .then((result) => {

        if (result.status == 200) {
          toast.success(result.message);
        } else {
          toast.error("Something went wrong");
        }
      });
  };

  useEffect(() => {
    fetchRequirements();
  }, []);

  return (
    <>
      <form className="mt-8" onSubmit={handleSubmit(onSubmit)}>
        <div>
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
            <p className="text-sm text-red-600">{errors.requirement.message}</p>
          )}
        </div>

        <button
          disabled={loading}
          className="bg-blue-500 active:bg-blue-600 py-1.5 px-8 text-base font-medium shadow-lg rounded-md text-white cursor-pointer mt-3 w-fit mb-2"
        >
          {loading === false ? "Save" : "Please wait..."}
        </button>

        {/* Displaying the requirements */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="list">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-2"
              >
                {requirements.map((requirement, index) => (
                  <Draggable
                    key={requirement.id}
                    draggableId={`${requirement.id}`}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="border border-gray-500 rounded py-1 px-1 text-sm flex mt-2 gap-0.5 items-center"
                      >
                        <MdDragIndicator className="cursor-grab" />

                        <div className="flex gap-2 w-full justify-between">
                          <p>{requirement.text}</p>

                          <div className="flex items-baseline pt-0.5 gap-1.5">
                            <span
                              onClick={() => {
                                setIsOpen(true);
                                setRequirement(requirement);
                                scrollToTop();
                              }}
                              className="cursor-pointer"
                            >
                              <BsPencilSquare />
                            </span>

                            <span
                              onClick={() => deleteRequirement(requirement.id)}
                              className="cursor-pointer text-red-700"
                            >
                              <FaTrashAlt />
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

      </form>

      <UpdateRequirement
        requirement={requirement}
        setRequirement={setRequirement}
        requirements={requirements}
        setRequirements={setRequirements}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </>
  );
};

export default ManageRequirement;
