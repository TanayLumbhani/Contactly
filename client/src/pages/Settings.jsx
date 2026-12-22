
import {
  Settings as SettingsIcon,
  Users,
  Star,
  Download,
  RefreshCw,
  Database,
  Info
} from "lucide-react";

import { useContacts } from "../context/ContactContext";

function Settings() {
  const {
    contacts,
    loading,
    loadContacts
  } = useContacts();

  const favoriteCount = contacts.filter(
    (contact) => contact.favorite
  ).length;

  // Export contacts as JSON
  const handleExport = () => {
    const backupData = {
      application: "Contactly",
      exportedAt: new Date().toISOString(),
      totalContacts: contacts.length,
      contacts: contacts
    };

    const blob = new Blob(
      [JSON.stringify(backupData, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "contactly-backup.json";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="dashboard">

      {/* Page Header */}
      <header className="topbar">
        <div>
          <h1>Settings</h1>
          <p>Manage your Contactly preferences and data.</p>
        </div>
      </header>

      <section className="contacts-section">

        {/* Contact Statistics */}
        <div className="section-heading">
          <div>
            <h2>Data Overview</h2>
            <p>View your current contact collection.</p>
          </div>
        </div>

        <div className="settings-grid">

          <div className="settings-card">
            <Users size={24} />
            <h3>Total Contacts</h3>
            <h2>{contacts.length}</h2>
            <p>Contacts saved in your collection</p>
          </div>

          <div className="settings-card">
            <Star size={24} />
            <h3>Favorite Contacts</h3>
            <h2>{favoriteCount}</h2>
            <p>Your important connections</p>
          </div>

        </div>

        {/* Data Management */}
        <div className="settings-section">
          <div className="settings-section-heading">
            <Database size={21} />
            <div>
              <h2>Data Management</h2>
              <p>Manage your saved contact information.</p>
            </div>
          </div>

          <div className="settings-action">
            <div>
              <h3>Export Contacts</h3>
              <p>
                Download a JSON backup of all your contacts.
              </p>
            </div>

            <button
              className="save-btn"
              onClick={handleExport}
              disabled={contacts.length === 0 || loading}
            >
              <Download size={16} />
              Export Data
            </button>
          </div>

          <div className="settings-action">
            <div>
              <h3>Refresh Contact Data</h3>
              <p>
                Fetch the latest information from MongoDB.
              </p>
            </div>

            <button
              className="save-btn"
              onClick={loadContacts}
              disabled={loading}
            >
              <RefreshCw size={16} />
              {loading ? "Refreshing..." : "Refresh Data"}
            </button>
          </div>
        </div>

        {/* Application Information */}
        <div className="settings-section">
          <div className="settings-section-heading">
            <Info size={21} />
            <div>
              <h2>Application Information</h2>
              <p>Technical details about Contactly.</p>
            </div>
          </div>

          <div className="settings-info">
            <div>
              <span>Application Name</span>
              <strong>Contactly</strong>
            </div>

            <div>
              <span>Frontend</span>
              <strong>React + Vite</strong>
            </div>

            <div>
              <span>Backend</span>
              <strong>Node.js + Express.js</strong>
            </div>

            <div>
              <span>Database</span>
              <strong>MongoDB Atlas</strong>
            </div>

            <div>
              <span>Version</span>
              <strong>1.0.0</strong>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
}

export default Settings;
