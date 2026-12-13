import { useDispatch } from 'react-redux';

import {
  deleteContact,
  setCurrentContact,
} from '../../store/slices/contactsSlice.js';

import styles from './ContactItem.module.css';

function ContactItem({ contact }) {
  const dispatch = useDispatch();

  return (
    <div
      className={styles.contactContainer}
      onDoubleClick={() => dispatch(setCurrentContact(contact))}
    >
      <div className={styles.contactInfo}>
        <span>
          {contact.firstName} {contact.lastName}
        </span>
      </div>
      <button
        className={styles.deleteContactBtn}
        onClick={() => dispatch(deleteContact(contact))}
      >
        ✕
      </button>
    </div>
  );
}

export default ContactItem;
