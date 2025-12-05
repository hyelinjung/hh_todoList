import axios from 'axios';
import { BASE_URL } from '../config/apiConfig';

const TODO_URL = `${BASE_URL}/todos`;

export const getTodos = (params) => {
  return axios.get(TODO_URL, { params });
};

export const getTodoById = (id) => {
  return axios.get(`${TODO_URL}/${id}`);
};

export const createTodo = (data) => {
  return axios.post(TODO_URL, data);
};

export const updateTodo = (id, data) => {
  return axios.put(`${TODO_URL}/${id}`, data);
};

export const deleteTodo = (id) => {
  return axios.delete(`${TODO_URL}/${id}`);
};

