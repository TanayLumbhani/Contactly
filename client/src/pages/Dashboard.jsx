
import { useState } from "react";

import {
  Users,
  Star,
  UserPlus,
  Search,
  ArrowUpRight,
  Pencil,
  Trash2,
  X,
  ContactRound
} from "lucide-react";

import { useContacts } from "../context/ContactContext";

function Dashboard() {
  const {
  contacts,
  loading,
  error,
  clearError,
  addContact,
  updateContact,
  deleteContact,
  toggleFavorite
} = useContacts();

  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingContactId, setEditingContactId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  // Dynamic greeting
  const hour = new Date().getHours();

  let greeting = "Good night";

  if (hour >= 5 && hour < 12) {
    greeting = "Good morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good evening";
  }

  const userName = "Tanay";

  // Search contacts
  const filteredContacts = contacts.filter((contact) => {
    const search = searchTerm.toLowerCase();

    return (
      contact.name.toLowerCase().includes(search) ||
      contact.email.toLowerCase().includes(search) ||
      contact.phone.toLowerCase().includes(search)
    );
  });

  // Handle form inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Open Add Contact modal
  const openAddModal = () => {
    setEditingContactId(null);

    setFormData({
      name: "",
      email: "",
      phone: ""
    });

    setShowModal(true);
  };

  // Open Edit Contact modal
  const openEditModal = (contact) => {
    setEditingContactId(contact.id);

    setFormData({
      name: contact.name,
      email: contact.email,
      phone: contact.phone
    });

    setShowModal(true);
  };

  // Generate contact initials
  const getInitials = (name) => {
    return name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  // Add or update contact
  // Add or update contact
const handleSaveContact = async (e) => {
  e.preventDefault();

  if (saving) return;

  setSaving(true);
  clearError();

  const contactData = {
    ...formData,
    initials: getInitials(formData.name)
  };

  let success = false;

  if (editingContactId !== null) {
    success = await updateContact(editingContactId, contactData);
  } else {
    success = await addContact(contactData);
  }

  if (success) {
    setFormData({
      name: "",
      email: "",
      phone: ""
    });

    setEditingContactId(null);
    setShowModal(false);
  }

  setSaving(false);
};

// Delete contact
const handleDeleteContact = async (id, name) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${name}?`
  );

  if (confirmed) {
    await deleteContact(id);
  }
};

  return (
    <main className="dashboard">

    {/* Header */}
    <header className="topbar">
      <div className="topbar-brand">
        <div className="topbar-logo">
          <ContactRound size={25} />
        </div>
        <div>
          <h1>Contactly</h1>
          <p>Your connections. Organized.</p>
        </div>
      </div>

      <button
        className="add-contact-btn"
        onClick={openAddModal}
      >
         <UserPlus size={18} />
         Add Contact
      </button>
    </header>

    {/* Welcome */}
    <section className="welcome">
      <div className="welcome-content">
        <span className="welcome-label">YOUR PERSONAL CONTACT SPACE</span>

        <h2>{greeting}, {userName}!</h2>

        <p>
          Keep your important people close. Manage your connections
          effortlessly, all in one place.
        </p>
      </div>

      <div className="welcome-decoration">
        <div className="welcome-circle circle-one"></div>
        <div className="welcome-circle circle-two"></div>
        <Users size={85} strokeWidth={1.2} />
      </div>
    </section>

    {/* Statistics */}
    <section className="stats-grid">

      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon purple">
            <Users size={21} />
          </div>
          <span className="stat-label">ALL CONTACTS</span>
        </div>

        <div className="stat-card-bottom">
          <h2>{contacts.length}</h2>
          <span className="stat-description">People in your contact book</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon orange">
            <Star size={21} />
          </div>
          <span className="stat-label">FAVORITES</span>
        </div>

        <div className="stat-card-bottom">
          <h2>
            {contacts.filter((contact) => contact.favorite).length}
          </h2>
          <span className="stat-description">Your important connections</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <div className="stat-icon green">
            <UserPlus size={21} />
          </div>
          <span className="stat-label">RECENTLY ADDED</span>
        </div>

        <div className="stat-card-bottom">
          <h2>{contacts.length}</h2>
          <span className="stat-description">Contacts in your collection</span>
        </div>
      </div>

    </section>

      {/* Recent Contacts */}
      <section className="contacts-section">
        {error && (
  <p
    role="alert"
    style={{
      color: "#dc2626",
      background: "#fef2f2",
      padding: "12px 16px",
      borderRadius: "8px",
      marginBottom: "16px"
    }}
  >
    {error}
  </p>
)}

        <div className="section-heading">
          <div>
            <h2>Recent Contacts</h2>
            <p>Manage and organize your connections</p>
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
            title={contact.favorite ? "Remove from favorites" : "Add to favorites"}
            aria-label="Toggle favorite"
          >
            <Star
              size={18}
              fill={contact.favorite ? "currentColor" : "none"}
            />
          </button>

          <button
            className="edit-btn"
            onClick={() => openEditModal(contact)}
            title="Edit contact"
            aria-label={`Edit ${contact.name}`}
          >
            <Pencil size={17} />
          </button>

          <button
            className="delete-btn"
            onClick={() => handleDeleteContact(contact.id, contact.name)}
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
      <Search size={30} />
      <h3>No contacts found</h3>
      <p>Try another name, email or phone number.</p>
    </div>

  )}

</div>

      </section>

      {/* Add / Edit Modal */}
      {showModal && (

        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >

          <div
            className="contact-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">
              <div>
                <h2>
                  {editingContactId !== null
                    ? "Edit Contact"
                    : "Add New Contact"}
                </h2>

                <p>
                  {editingContactId !== null
                    ? "Update your contact information."
                    : "Enter the details of your new connection."}
                </p>
              </div>

              <button
                className="close-modal"
                onClick={() => setShowModal(false)}
                type="button"
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSaveContact}>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  maxLength={60}
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  maxLength={254}
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  maxLength={20}
                />
              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingContactId !== null
                    ? "Save Changes"
                    : "Save Contact"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </main>
  );
}

export default Dashboard;
