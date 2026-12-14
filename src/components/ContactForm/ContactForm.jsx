import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import {
  useAddContactMutation,
  useDeleteContactMutation,
  useUpdateContactMutation,
} from '../../api/contactApi.js';
import {
  resetCurrentContact,
  setCurrentContact,
} from '../../store/slices/contactsSlice.js';

import styles from './ContactForm.module.css';

function ContactForm() {
  const dispatch = useDispatch();

  const currentContact = useSelector((state) => state.contacts.currentContact);
  const [addContact, { isLoading: isAdding }] = useAddContactMutation();
  const [updateContact, { isLoading: isUpdating }] = useUpdateContactMutation();
  const [deleteContact, { isLoading: isDeleting }] = useDeleteContactMutation();
  const isLoading = isAdding || isUpdating || isDeleting;

  const [formData, setFormData] = useState(currentContact);

  useEffect(() => {
    setFormData(currentContact);
  }, [currentContact]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveClick = async (e) => {
    e.preventDefault();

    const trimmedData = {
      ...formData,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    };

    if (!trimmedData.firstName) return;

    try {
      if (currentContact.id) {
        const updatedContact = await updateContact(trimmedData).unwrap();
        dispatch(setCurrentContact(updatedContact));
      } else {
        await addContact(trimmedData).unwrap();
        dispatch(resetCurrentContact());
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteClick = async () => {
    try {
      await deleteContact(currentContact).unwrap();
      dispatch(resetCurrentContact());
    } catch (error) {
      console.log(error);
    }
  };

  const handleClearField = (fieldName) => {
    setFormData((prev) => ({ ...prev, [fieldName]: '' }));
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSaveClick}>
      <div className={styles.inputsWrapper}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="FirstName *"
            required
          />
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => handleClearField('firstName')}
          >
            ✕
          </button>
        </div>

        <div className={styles.inputGroup}>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="LastName"
          />
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => handleClearField('lastName')}
          >
            ✕
          </button>
        </div>

        <div className={styles.inputGroup}>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => handleClearField('email')}
          >
            ✕
          </button>
        </div>

        <div className={styles.inputGroup}>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
          />
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => handleClearField('phone')}
          >
            ✕
          </button>
        </div>
      </div>

      <div className={styles.buttonsWrapper}>
        <button
          type="submit"
          className={styles.actionBtn}
          disabled={isLoading || !formData.firstName.trim()}
        >
          Save
        </button>
        {currentContact.id && (
          <button
            type="button"
            className={styles.actionBtn}
            onClick={handleDeleteClick}
            disabled={isLoading}
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
