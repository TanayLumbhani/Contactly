
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import {
  getContacts,
  createContact,
  updateContact as updateContactAPI,
  deleteContact as deleteContactAPI,
  toggleFavorite as toggleFavoriteAPI,
} from "../services/contactService";

// Create Contact Context
const ContactContext = createContext();

// Convert MongoDB contact into frontend format
const formatContact = (contact) => ({
  ...contact,
  id: contact._id,
});

// Contact Provider
export function ContactProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load contacts from MongoDB
  const loadContacts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getContacts();

      setContacts(data.map(formatContact));
    } catch (err) {
      console.error("Error loading contacts:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load contacts. Please check your backend server."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Load contacts when the app starts
  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  // Add a new contact
  const addContact = async (contactData) => {
    try {
      setError("");

      const newContact = await createContact(contactData);

      setContacts((prev) => [
        formatContact(newContact),
        ...prev,
      ]);

      return true;
    } catch (err) {
      console.error("Error adding contact:", err);
      setError(
        err.response?.data?.message || "Unable to add contact."
      );
      return false;
    }
  };

  // Update an existing contact
  const updateContact = async (id, updatedData) => {
    try {
      setError("");

      const updatedContact = await updateContactAPI(id, updatedData);

      setContacts((prev) =>
        prev.map((contact) =>
          contact.id === id
            ? formatContact(updatedContact)
            : contact
        )
      );

      return true;
    } catch (err) {
      console.error("Error updating contact:", err);
      setError(
        err.response?.data?.message || "Unable to update contact."
      );
      return false;
    }
  };

  // Delete a contact
  const deleteContact = async (id) => {
    try {
      setError("");

      await deleteContactAPI(id);

      setContacts((prev) =>
        prev.filter((contact) => contact.id !== id)
      );

      return true;
    } catch (err) {
      console.error("Error deleting contact:", err);
      setError(
        err.response?.data?.message || "Unable to delete contact."
      );
      return false;
    }
  };

  // Toggle favorite status
  const toggleFavorite = async (id) => {
    try {
      setError("");

      const updatedContact = await toggleFavoriteAPI(id);

      setContacts((prev) =>
        prev.map((contact) =>
          contact.id === id
            ? formatContact(updatedContact)
            : contact
        )
      );

      return true;
    } catch (err) {
      console.error("Error updating favorite:", err);
      setError(
        err.response?.data?.message || "Unable to update favorite."
      );
      return false;
    }
  };

  // Clear error message
  const clearError = () => {
    setError("");
  };

  return (
    <ContactContext.Provider
      value={{
        contacts,
        loading,
        error,
        addContact,
        updateContact,
        deleteContact,
        toggleFavorite,
        loadContacts,
        clearError,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}

// Custom hook
export function useContacts() {
  const context = useContext(ContactContext);

  if (!context) {
    throw new Error(
      "useContacts must be used inside ContactProvider"
    );
  }

  return context;
}
