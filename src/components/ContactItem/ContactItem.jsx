import { useDispatch, useSelector } from 'react-redux';

import {
  deleteContact,
  setCurrentContact,
} from '../../store/slices/contactsSlice.js';

import styles from './ContactItem.module.css';

function ContactItem({ contact }) {
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => state.isLoading);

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
        disabled={isLoading}
        onClick={() => dispatch(deleteContact(contact))}
        onDoubleClick={(e) => e.stopPropagation()}
      >
        ✕
      </button>
    </div>
  );
}

export default ContactItem;
