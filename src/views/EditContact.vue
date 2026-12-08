<script>
import { getContacts, saveContacts } from '../storage'

export default {
  data() {
    return {
      contact: null
    }
  },

  mounted() {
    const contacts = getContacts()

    this.contact = contacts.find(
      contact => String(contact.id) === this.$route.params.id
    )
  },

  methods: {
    updateContact() {
      const contacts = getContacts()

      const index = contacts.findIndex(
        contact => contact.id === this.contact.id
      )

      contacts[index] = this.contact

      saveContacts(contacts)

      this.$router.push('/contact/' + this.contact.id)
    }
  }
}
</script>

<template>
  <div class="contact-form">
    <h1>Edit Contact</h1>

    <form v-if="contact" @submit.prevent="updateContact">
      <label for="firstName">First Name</label>
      <input id="firstName" v-model="contact.firstName" required />

      <label for="lastName">Last Name</label>
      <input id="lastName" v-model="contact.lastName" required />

      <label for="email">Email</label>
      <input id="email" v-model="contact.email" type="email" required />

      <label for="phone">Phone</label>
      <input id="phone" v-model="contact.phone" type="tel" />

      <label for="address">Address</label>
      <input id="address" v-model="contact.address" />

      <button type="submit">Update Contact</button>

      <RouterLink :to="'/contact/' + contact.id">
        Cancel
      </RouterLink>
    </form>

    <p v-else>Contact not found.</p>
  </div>
</template>