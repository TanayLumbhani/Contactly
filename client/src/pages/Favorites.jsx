
import { useContacts } from "../context/ContactContext";

import {
  Star,
  Users
} from "lucide-react";

function Favorites() {
  const {
    contacts,
    loading,
    error,
    clearError,
    toggleFavorite
  } = useContacts();

  const favoriteContacts = contacts.filter(
    (contact) => contact.favorite
  );

  return (
    <main className="dashboard">

      {/* Page Header */}
      <header className="topbar">
        <div>
          <h1>Favorites</h1>
          <p>Your most important connections, all in one place.</p>
        </div>
      </header>

      {/* Favorites Section */}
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
            <h2>Your Favorites</h2>
            <p>
              You have {favoriteContacts.length} favorite contacts.
            </p>
          </div>

          <span className="contact-count">
            {favoriteContacts.length} Favorites
          </span>
        </div>

        {/* Favorite Contact List */}
        <div className="contact-list">

          {loading ? (

            <div className="empty-state">
              <p>Loading your favorites...</p>
            </div>

          ) : favoriteContacts.length > 0 ? (

            favoriteContacts.map((contact) => (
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

                <button
                  className="favorite-btn is-favorite"
                  onClick={() => toggleFavorite(contact.id)}
                  title="Remove from favorites"
                  aria-label={`Remove ${contact.name} from favorites`}
                >
                  <Star size={18} fill="currentColor" />
                </button>

              </div>
            ))

          ) : (

            <div className="empty-state">
              <Star size={30} />

              <h3>No Favorites Yet</h3>

              <p>
                You haven't added any favorite contacts yet.
                Visit All Contacts and click the star icon to add one.
              </p>
            </div>

          )}

        </div>
      </section>

    </main>
  );
}

export default Favorites;
