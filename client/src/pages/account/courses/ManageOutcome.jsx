import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { apiUrl, token } from "../../../components/Config";
import { MdDragIndicator } from "react-icons/md";
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";
import UpdateOutcome from "./UpdateOutcome";

import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const ManageOutcome = () => {
  const params = useParams();

  const [loading, setLoading] = useState(false);

  const [outcomes, setOutcomes] = useState([]);

  const [outcome, setOutcome] = useState();

  // For the update outcome card.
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

    await fetch(`${apiUrl}/outcomes`, {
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
          const newOutcomes = [...outcomes, result.data];
          setOutcomes(newOutcomes);

          setLoading(false);

          toast.success(result.message);

          reset();
        } else {
          toast.error("Something went wrong");
        }
      });
  };

  const fetchOutcomes = async (data) => {

    await fetch(`${apiUrl}/outcomes?course_id=${params.id}`, {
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
          setOutcomes(result.data);
        } else {
          toast.error("Something went wrong");
        }
      });
  };

  const deleteOutcome = async (id) => {

    if (confirm("Are you sure you want to delete")) {
      await fetch(`${apiUrl}/outcomes/${id}`, {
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
            const newOutcomes = outcomes.filter((outcome) => outcome.id != id);

            setOutcomes(newOutcomes);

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

    const reorderedItems = Array.from(outcomes);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setOutcomes(reorderedItems);
    saveOrder(reorderedItems);
  };

  const saveOrder = async (UpdatedOutcomes) => {

    await fetch(`${apiUrl}/sort-outcomes`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({outcomes: UpdatedOutcomes}),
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
    fetchOutcomes();
  }, []);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="outcome">Outcome</label>

          <input
            {...register("outcome", {
              required: "The outcome field is required.",
            })}
            className={`border border-gray-500 rounded-md outline-none text-sm py-1 px-2 w-full ${
              errors.outcome &&
              "border-red-500 focus:ring-1 focus:ring-red-500 "
            }`}
            type="text"
            placeholder="Outcome"
            id="outcome"
          />

          {errors.outcome && (
            <p className="text-sm text-red-600">{errors.outcome.message}</p>
          )}
        </div>

        <button
          disabled={loading}
          className="bg-blue-500 active:bg-blue-600 py-1.5 px-8 text-base font-medium shadow-lg rounded-md text-white cursor-pointer mt-3 w-fit mb-2"
        >
          {loading === false ? "Save" : "Please wait..."}
        </button>

        {/* Displaying the outcomes */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="list">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-2"
              >
                {outcomes.map((outcome, index) => (
                  <Draggable
                    key={outcome.id}
                    draggableId={`${outcome.id}`}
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
                          <p>{outcome.text}</p>

                          <div className="flex items-baseline pt-0.5 gap-1.5">
                            <span
                              onClick={() => {
                                setIsOpen(true);
                                setOutcome(outcome);
                                scrollToTop();
                              }}
                              className="cursor-pointer"
                            >
                              <BsPencilSquare />
                            </span>

                            <span
                              onClick={() => deleteOutcome(outcome.id)}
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

      <UpdateOutcome
        outcome={outcome}
        outcomes={outcomes}
        setOutcome={setOutcome}
        setOutcomes={setOutcomes}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </>
  );
};

export default ManageOutcome;
