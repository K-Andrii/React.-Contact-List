import { useDispatch } from 'react-redux';

import { useGetContactsQuery } from '../../api/contactApi.js';
import { resetCurrentContact } from '../../store/slices/contactsSlice.js';
import ContactItem from '../ContactItem/ContactItem.jsx';

import styles from './ContactList.module.css';

function ContactList() {
  const dispatch = useDispatch();

  const { data: contacts = [] } = useGetContactsQuery();

  return (
    <div className={styles.contentWrapper}>
      <div className={styles.contactListContainer}>
        {contacts.map((contact) => (
          <ContactItem key={contact.id} contact={contact} />
        ))}
      </div>
      <button
        className={styles.actionBtn}
        onClick={() => dispatch(resetCurrentContact())}
      >
        New
      </button>
    </div>
  );
}

export default ContactList;
