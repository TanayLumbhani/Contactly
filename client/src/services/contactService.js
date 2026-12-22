
import axios from "axios";

// Backend API address
const API = axios.create({
  baseURL: "http://localhost:5000/api/contacts",
  headers: {
    "Content-Type": "application/json",
  },
});

// Retrieve all contacts
export const getContacts = async () => {
  const response = await API.get("/");
  return response.data;
};

// Retrieve one contact
export const getContactById = async (id) => {
  const response = await API.get(`/${id}`);
  return response.data;
};

// Create a contact
export const createContact = async (contactData) => {
  const response = await API.post("/", contactData);
  return response.data.contact;
};

// Update a contact
export const updateContact = async (id, contactData) => {
  const response = await API.put(`/${id}`, contactData);
  return response.data.contact;
};

// Delete a contact
export const deleteContact = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};

// Toggle favorite status
export const toggleFavorite = async (id) => {
  const response = await API.patch(`/${id}/favorite`);
  return response.data.contact;
};
