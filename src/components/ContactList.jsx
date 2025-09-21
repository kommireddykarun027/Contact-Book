import React, { useEffect, useState } from "react";
import { fetchContacts, deleteContact } from "../api";

const ITEMS_PER_PAGE = 5;

const ContactList = ({ reload }) => {
  const [contacts, setContacts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const loadContacts = async () => {
    try {
      const res = await fetchContacts(page);
      const data = await res.json();
      setContacts(data.contacts);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadContacts();
  }, [page, reload]);

  const handleDelete = async (id) => {
    await deleteContact(id);
    loadContacts();
  };

  return (
    <>
      <div className="contact-list">
        {contacts.map((c) => (
          <div key={c._id} className="contact-card">
            <div className="contact-info">
              <h3>{c.name}</h3>
              <p>{c.email}</p>
              <p>{c.phone}</p>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(c._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span>
          Page {page} / {Math.ceil(total / ITEMS_PER_PAGE)}
        </span>
        <button
          disabled={page * ITEMS_PER_PAGE >= total}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default ContactList;
