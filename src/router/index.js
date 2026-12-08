import { createRouter, createWebHashHistory } from 'vue-router'

import Contacts from '../views/Contacts.vue'
import ContactDetails from '../views/ContactDetails.vue'
import AddContact from '../views/AddContact.vue'
import EditContact from '../views/EditContact.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: Contacts
    },
    {
      path: '/contact/:id',
      component: ContactDetails
    },
    {
      path: '/add',
      component: AddContact
    },
    {
      path: '/edit/:id',
      component: EditContact
    }
  ]
})

export default router