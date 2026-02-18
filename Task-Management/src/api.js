import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

export const getTasks = async (setTasks) => {
  try {
    const res = await API.get("/tasks");
    setTasks(res.data);
  } catch (err) {
    console.error(err);
  }
};

export const addTask = async (title, setTasks) => {
  try {
    await API.post("/tasks", { title });
    getTasks(setTasks);
  } catch (err) {
    console.error(err);
  }
};

export const updateTask = async (id, updatedData, setTasks) => {
  try {
    await API.put(`/tasks/${id}`, updatedData);
    getTasks(setTasks);
  } catch (err) {
    console.error(err);
  }
};

export const deleteTask = async (id, setTasks) => {
  try {
    await API.delete(`/tasks/${id}`);
    getTasks(setTasks);
  } catch (err) {
    console.error(err);
  }
};
