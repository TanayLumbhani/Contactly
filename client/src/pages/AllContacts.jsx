
import { useState } from "react";

import {
  Users,
  Star,
  Trash2,
  Search
} from "lucide-react";

import { useContacts } from "../context/ContactContext";

function AllContacts() {
  const {
    contacts,
    loading,
    error,
    clearError,
    toggleFavorite,
    deleteContact
  } = useContacts();

  const [searchTerm, setSearchTerm] = useState("");

  // Search contacts
  const filteredContacts = contacts.filter((contact) => {
    const search = searchTerm.toLowerCase();

    return (
      contact.name.toLowerCase().includes(search) ||
      contact.email.toLowerCase().includes(search) ||
      contact.phone.toLowerCase().includes(search)
    );
  });

  // Delete contact
  const handleDelete = async (contact) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${contact.name}?`
    );

    if (confirmed) {
      await deleteContact(contact.id);
    }
  };

  return (
    <main className="dashboard">

      {/* Page Header */}
      <header className="topbar">
        <div>
          <h1>All Contacts</h1>
          <p>Manage and organize all your connections.</p>
        </div>
      </header>

      {/* Contacts Section */}
      <section className="contacts-section">

        {/* API Error */}
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={clearError}>Dismiss</button>
          </div>
        )}

        <div className="section-heading">
          <div>
            <h2>Your Contacts</h2>
            <p>
              You have {contacts.length} contacts saved in your collection.
            </p>
          </div>

          <span className="contact-count">
            {filteredContacts.length} Contacts
          </span>
        </div>

        {/* Search */}
        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Contact List */}
        <div className="contact-list">

          {loading ? (

            <div className="empty-state">
              <p>Loading your contacts...</p>
            </div>

          ) : filteredContacts.length > 0 ? (

            filteredContacts.map((contact) => (
              <div className="contact-card" key={contact.id}>

                <div className="avatar">
                  {contact.initials}
                </div>

                <div className="contact-info">
                  <h3>{contact.name}</h3>
                  <p>{contact.email}</p>
                </div>

                <span className="contact-phone">
                  {contact.phone}
                </span>

                <div className="contact-actions">

                  <button
                    className={`favorite-btn ${
                      contact.favorite ? "is-favorite" : ""
                    }`}
                    onClick={() => toggleFavorite(contact.id)}
                    title={
                      contact.favorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    aria-label={`Toggle favorite for ${contact.name}`}
                  >
                    <Star
                      size={18}
                      fill={
                        contact.favorite
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(contact)}
                    title="Delete contact"
                    aria-label={`Delete ${contact.name}`}
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>
            ))

          ) : (

            <div className="empty-state">
              {searchTerm ? (
                <>
                  <Search size={30} />
                  <h3>No contacts found</h3>
                  <p>
                    Try searching with another name, email or phone number.
                  </p>
                </>
              ) : (
                <>
                  <Users size={30} />
                  <h3>No Contacts Yet</h3>
                  <p>
                    Add your first contact from the Dashboard.
                  </p>
                </>
              )}
            </div>

          )}

        </div>
      </section>

    </main>
  );
}

export default AllContacts;
