<script>
import { getContacts, saveContacts } from '../storage'
export default {

    
  data() {
    return {
      contact: null
    }
  },

  mounted()
  {
    const contacts = getContacts()

    this.contact = contacts.find(
      contact => String(contact.id) === this.$route.params.id
    )
  },

  methods: {
  deleteContact() {
    if (confirm('Are you sure you want to delete this contact?')) {
      const contacts = getContacts()

      const updatedContacts = contacts.filter(
        contact => contact.id !== this.contact.id
      )

      saveContacts(updatedContacts)

      this.$router.push('/')
    }
  }
}
}
</script>

<template>
  <div class="contact-details">
    <RouterLink to="/">Back to Contacts</RouterLink>

    <div v-if="contact">
      <h1>{{ contact.firstName }} {{ contact.lastName }}</h1>

      <p><strong>Email:</strong> {{ contact.email }}</p>
      <p><strong>Phone:</strong> {{ contact.phone }}</p>
      <p><strong>Address:</strong> {{ contact.address }}</p>

      <RouterLink :to="'/edit/' + contact.id">
        Edit Contact
      </RouterLink>
      <button @click="deleteContact" class="delete-btn">
  Delete Contact
</button>
    </div>

    <p v-else>Contact not found.</p>
  </div>
</template>