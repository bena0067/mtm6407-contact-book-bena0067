<script>
import { getContacts, saveContacts } from '../storage'

export default {
  data() {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: ''
    }
  },

  methods: {
    addContact() {
      const contacts = getContacts()

      const newContact = {
        id: Date.now(),
        firstName: this.firstName,
        lastName: this.lastName,
        email: this.email,
        phone: this.phone,
        address: this.address
      }

      contacts.push(newContact)

      saveContacts(contacts)

      this.$router.push('/contact/' + newContact.id)
    }
  }
}
</script>

<template>
  <div class="contact-form">
    <h1>Add Contact</h1>

    <form @submit.prevent="addContact">
      <label for="firstName">First Name</label>
      <input id="firstName" v-model="firstName" required />

      <label for="lastName">Last Name</label>
      <input id="lastName" v-model="lastName" required />

      <label for="email">Email</label>
      <input id="email" v-model="email" type="email" required />

      <label for="phone">Phone</label>
      <input id="phone" v-model="phone" type="tel" />

      <label for="address">Address</label>
      <input id="address" v-model="address" />

      <button type="submit">Save Contact</button>

      <RouterLink to="/">Cancel</RouterLink>
    </form>
  </div>
</template>