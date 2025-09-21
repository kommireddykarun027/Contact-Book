// Home.jsx
import React, { useState, useEffect } from "react";
import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";
import { fetchContacts, addContactAPI, deleteContactAPI } from "../api";

const Home = () => {
  const [contacts, setContacts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const ITEMS_PER_PAGE = 5;

  const loadContacts = async () => {
    try {
      const data = await fetchContacts(page);
      setContacts(data.contacts);
      setTotal(data.total);
    } catch (err) {
      alert("Failed to fetch contacts");
    }
  };

  useEffect(() => {
    loadContacts();
  }, [page]);

  const handleAdd = async (contact) => {
    try {
      await addContactAPI(contact);
      loadContacts();
    } catch (err) {
      alert("Failed to add contact");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteContactAPI(id);
      loadContacts();
    } catch (err) {
      alert("Failed to delete contact");
    }
  };

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <div className="container">
      <h1>Contact Book</h1>
      <div className="form-list-grid">
        <ContactForm onAdd={handleAdd} />
        <ContactList contacts={contacts} onDelete={handleDelete} />
      </div>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span>
          Page {page} of {totalPages || 1}
        </span>
        <button disabled={page === totalPages || totalPages === 0} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Home;
