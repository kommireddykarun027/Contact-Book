
  // Central API helper

export const fetchContacts = (page = 1) =>
  fetch(`http://localhost:5000/api/contacts?page=${page}&limit=5`);

export const addContact = (data) =>
  fetch("http://localhost:5000/api/contacts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const deleteContact = (id) =>
  fetch(`http://localhost:5000/api/contacts/${id}`, {
    method: "DELETE",
  });

