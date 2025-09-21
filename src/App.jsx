import React, { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "./styles/App.css";

function App() {
  const [reload, setReload] = useState(false);

  return (
    <div className="container">
      <h1>My Contacts</h1>
      <ContactForm onAdd={() => setReload(!reload)} />
      <ContactList reload={reload} />
    </div>
  );
}

export default App;
