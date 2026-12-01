import { use } from 'react';

import ContactItem from '../ContactItem/ContactItem.jsx';

import styles from './ContactList.module.css';

function ContactList({ contacts, onEdit, onDelete, onNew }) {
  use;

  return (
    <div className={styles.contentWrapper}>
      <div className={styles.contactListContainer}>
        {contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
      <button className={styles.actionBtn} onClick={onNew}>
        New
      </button>
    </div>
  );
}

export default ContactList;
