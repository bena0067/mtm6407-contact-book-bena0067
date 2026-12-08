<script>
import { getContacts } from '../storage'

export default {
  data() {
    return {
      contacts: getContacts(),
      search: ''
    }
  },

  computed: {
    filteredContacts() {
      return this.contacts
        .filter(contact =>
          (contact.firstName + ' ' + contact.lastName)
            .toLowerCase()
            .includes(this.search.toLowerCase())
        )
        .sort((a, b) => a.lastName.localeCompare(b.lastName))
    }
  }
}
</script>

<template>
  <div class="contacts">
    <h1>My Contacts</h1>

    <p class="contact-count">
  {{ contacts.length }} {{ contacts.length === 1 ? 'contact' : 'contacts' }} saved
</p>

    <input
      v-model="search"
      type="search"
      placeholder="Search contacts..."
      aria-label="Search contacts"
    />

    <p v-if="filteredContacts.length === 0">
      No contacts found.
    </p>

    <ul>
      <li v-for="contact in filteredContacts" :key="contact.id">
        <RouterLink :to="'/contact/' + contact.id">
  <span class="avatar">
    {{ contact.firstName.charAt(0) }}{{ contact.lastName.charAt(0) }}
  </span>

  {{ contact.firstName }} {{ contact.lastName }}
</RouterLink>
      </li>
    </ul>
  </div>
</template>