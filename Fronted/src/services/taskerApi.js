import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/taskers",
});
//feedback
export const getAllFeedbacks = () => API.get("/feedbacks");

// Register new tasker
export const createTasker = (tasker) => API.post("", tasker);

// Get all taskers
export const getTaskers = () => API.get("");

// Get nearby/available taskers by user location and selected service
export const getAvailableTaskers = ({ city, area, pincode, category }) =>
  API.get("/available", {
    params: {
      city,
      area,
      pincode,
      category,
    },
  });

// Add user feedback/stars to tasker
export const addTaskerFeedback = (taskerId, feedback) =>
  API.post(`/${taskerId}/feedback`, feedback);

// Delete tasker from admin panel
export const deleteTasker = (id) => API.delete(`/${id}`);