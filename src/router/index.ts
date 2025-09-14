import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Courses from '../views/Courses.vue'
import Trainees from '../views/Trainees.vue'
import Exams from '../views/Exams.vue'
import QueueManagement from '../views/QueueManagement.vue'

const router = createRouter({
  history: createWebHistory((import.meta as any).env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: Dashboard
    },
    {
      path: '/courses',
      name: 'courses',
      component: Courses
    },
    {
      path: '/trainees',
      name: 'trainees',
      component: Trainees
    },
    {
      path: '/exams',
      name: 'exams',
      component: Exams
    },
    {
      path: '/queue',
      name: 'queue',
      component: QueueManagement
    },
  ]
})

export default router
