
import Contact from "../Models/Contact.js";

// ADD CONTACT MESSAGE
export const contactController = (req, res) => {

  // Get contact details sent from the frontend.
  const { name, email, subject, message } = req.body;

  // Create a new contact message using the received details.
  const newContact = new Contact({
    name,
    email,
    subject,
    message
  });

  // Save the contact message in the database.
  newContact.save()
    .then(() => res.status(201).send("Message sent successfully"))

    // Send an error message if saving fails.
    .catch((error) => res.status(500).send("Error sending message: " + error));
};


// VIEW CONTACT MESSAGES
export const viewContactsController = (req, res) => {

  // Get all contact messages from the database.
  Contact.find()
    .then((contacts) =>

      // Send all contact messages to the frontend in JSON format.
      res.status(200).json(contacts)
    )

    // Send an error if messages cannot be fetched.
    .catch((error) => res.status(500).send("Error fetching messages: " + error));
};


// GET CONTACT MESSAGE BY ID
export const getContactByIdController = (req, res) => {

  // Get the contact message ID from the URL.
  const { id } = req.params;

  // Find a specific contact message using its ID.
  Contact.findById(id)
    .then((contact) => {

      // Check if the contact message exists.
      if (!contact) {
        return res.status(404).send("Message not found");
      }

      // Send the contact message to the frontend.
      return res.status(200).json(contact);
    })

    // Send an error if the message cannot be fetched.
    .catch((error) =>
      res.status(500).send("Error fetching message: " + error)
    );
};


// DELETE CONTACT MESSAGE
export const deleteContactController = (req, res) => {

  // Get the contact message ID from the URL.
  const { contactId } = req.params;

  // Find the contact message by ID and delete it from the database.
  Contact.findByIdAndDelete(contactId)
    .then((contact) => {

      // Check if the contact message exists.
      if (!contact) {
        return res.status(404).send("Message not found");
      }

      // Send a success message after deleting the contact message.
      res.status(200).send("Message deleted successfully");
    })

    // Send an error if deleting fails.
    .catch((error) => res.status(500).send("Error deleting message: " + error));
};
