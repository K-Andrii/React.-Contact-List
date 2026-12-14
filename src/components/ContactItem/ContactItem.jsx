import { useDispatch, useSelector } from 'react-redux';

import { useDeleteContactMutation } from '../../api/contactApi.js';
import {
  resetCurrentContact,
  setCurrentContact,
} from '../../store/slices/contactsSlice.js';

import styles from './ContactItem.module.css';

function ContactItem({ contact }) {
  const dispatch = useDispatch();

  const currentContact = useSelector((state) => state.contacts.currentContact);
  const [deleteContact, { isLoading: isDeleting }] = useDeleteContactMutation();

  const handleDelete = () => {
    deleteContact(contact);
    if (currentContact.id === contact.id) dispatch(resetCurrentContact());
  };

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
        disabled={isDeleting}
        onClick={() => handleDelete()}
        onDoubleClick={(e) => e.stopPropagation()}
      >
        ✕
      </button>
    </div>
  );
}

export default ContactItem;
