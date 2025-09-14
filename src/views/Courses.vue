<template>
  <div class="px-4 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-semibold text-gray-900">Courses & Classes</h1>
    
    <!-- Tabs -->
    <div class="mt-6">
      <div class="border-b border-gray-200">
        <nav class="-mb-px flex space-x-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              activeTab === tab.id
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>
    </div>

    <!-- Courses Tab -->
    <div v-if="activeTab === 'courses'" class="mt-6">
      <div class="mb-4">
        <button 
          @click="showAddCourseModal = true"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Add Course
        </button>
      </div>
      <div class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          <li v-for="course in courses" :key="course.id" class="px-6 py-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="h-10 w-10 rounded-full bg-indigo-500 flex items-center justify-center">
                  <span class="text-sm font-medium text-white">{{ course.course_name.charAt(0).toUpperCase() }}</span>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">{{ course.course_name }}</div>
                  <div class="text-sm text-gray-500">Created {{ formatDate(course.created_at) }}</div>
                </div>
              </div>
              <div class="flex space-x-2">
                <button @click="editCourse(course)" class="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                  Edit
                </button>
                <button @click="deleteCourse(course.id)" class="text-red-600 hover:text-red-900 text-sm font-medium">
                  Delete
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Classes Tab -->
    <div v-if="activeTab === 'classes'" class="mt-6">
      <div class="mb-4">
        <button 
          @click="showAddClassModal = true"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Add Class
        </button>
      </div>
      <div class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          <li v-for="classItem in classes" :key="classItem.id" class="px-6 py-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                  <span class="text-sm font-medium text-white">{{ classItem.class_name.charAt(0).toUpperCase() }}</span>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">{{ classItem.class_name }}</div>
                  <div class="text-sm text-gray-500">
                    {{ formatDate(classItem.start_date) }} - {{ formatDate(classItem.end_date) }}
                  </div>
                  <div class="text-sm text-gray-400">
                    Course: {{ getCourseName(classItem.course_id) }}
                  </div>
                  <div class="text-sm text-gray-400">
                    Enrolled Trainees: {{ classItem.trainees.length }}
                  </div>
                </div>
              </div>
              <div class="flex space-x-2">
                <button @click="viewClassDetails(classItem)" class="text-blue-600 hover:text-blue-900 text-sm font-medium">
                  View Details
                </button>
                <button @click="editClass(classItem)" class="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                  Edit
                </button>
                <button @click="deleteClass(classItem.id)" class="text-red-600 hover:text-red-900 text-sm font-medium">
                  Delete
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Add Course Modal -->
    <div v-if="showAddCourseModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Add New Course</h3>
          <form @submit.prevent="addCourse">
            <div class="mb-4">
              <label for="newCourseName" class="block text-sm font-medium text-gray-700 mb-2">Course Name</label>
              <input
                id="newCourseName"
                v-model="editingCourse.course_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': courseErrors.course_name }"
              />
              <p v-if="courseErrors.course_name" class="mt-1 text-sm text-red-600">{{ courseErrors.course_name }}</p>
            </div>
            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeAddCourseModal"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="isAdding"
                class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {{ isAdding ? 'Adding...' : 'Add Course' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Add Class Modal -->
    <div v-if="showAddClassModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Add New Class</h3>
          <form @submit.prevent="addClass">
            <div class="mb-4">
              <label for="newClassName" class="block text-sm font-medium text-gray-700 mb-2">Class Name</label>
              <input
                id="newClassName"
                v-model="formData.class_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': classErrors.class_name }"
              />
              <p v-if="classErrors.class_name" class="mt-1 text-sm text-red-600">{{ classErrors.class_name }}</p>
            </div>
            
            <div class="mb-4">
              <label for="newCourseSelect" class="block text-sm font-medium text-gray-700 mb-2">Course</label>
              <select
                id="newCourseSelect"
                v-model="formData.course_id"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': classErrors.course_id }"
              >
                <option value="">Select a course</option>
                <option v-for="course in courses" :key="course.id" :value="course.id">
                  {{ course.course_name }}
                </option>
              </select>
              <p v-if="classErrors.course_id" class="mt-1 text-sm text-red-600">{{ classErrors.course_id }}</p>
            </div>

            <div class="mb-4">
              <label for="newStartDate" class="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <input
                id="newStartDate"
                v-model="formData.start_date"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': classErrors.start_date }"
              />
              <p v-if="classErrors.start_date" class="mt-1 text-sm text-red-600">{{ classErrors.start_date }}</p>
            </div>

            <div class="mb-4">
              <label for="newEndDate" class="block text-sm font-medium text-gray-700 mb-2">End Date</label>
              <input
                id="newEndDate"
                v-model="formData.end_date"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': classErrors.end_date }"
              />
              <p v-if="classErrors.end_date" class="mt-1 text-sm text-red-600">{{ classErrors.end_date }}</p>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeAddClassModal"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="isAdding"
                class="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {{ isAdding ? 'Adding...' : 'Add Class' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Edit Course Modal -->
    <div v-if="showCourseModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Edit Course</h3>
          <form @submit.prevent="saveCourse">
            <div class="mb-4">
              <label for="courseName" class="block text-sm font-medium text-gray-700 mb-2">Course Name</label>
              <input
                id="courseName"
                v-model="editingCourse.course_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': courseErrors.course_name }"
              />
              <p v-if="courseErrors.course_name" class="mt-1 text-sm text-red-600">{{ courseErrors.course_name }}</p>
            </div>
            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeCourseModal"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="isSaving"
                class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {{ isSaving ? 'Saving...' : 'Save' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Edit Class Modal -->
    <div v-if="showClassModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Edit Class</h3>
          <form @submit.prevent="saveClass">
            <div class="mb-4">
              <label for="className" class="block text-sm font-medium text-gray-700 mb-2">Class Name</label>
              <input
                id="className"
                v-model="formData.class_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': classErrors.class_name }"
              />
              <p v-if="classErrors.class_name" class="mt-1 text-sm text-red-600">{{ classErrors.class_name }}</p>
            </div>
            
            <div class="mb-4">
              <label for="courseSelect" class="block text-sm font-medium text-gray-700 mb-2">Course</label>
              <select
                id="courseSelect"
                :value="formData.course_id"
                @change="(event) => formData.course_id = Number((event.target as HTMLSelectElement).value)"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': classErrors.course_id }"
              >
                <option value="">Select a course</option>
                <option v-for="course in courses" :key="course.id" :value="course.id">
                  {{ course.course_name }}
                </option>
              </select>
              <p v-if="classErrors.course_id" class="mt-1 text-sm text-red-600">{{ classErrors.course_id }}</p>
            </div>

            <div class="mb-4">
              <label for="startDate" class="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <input
                id="startDate"
                v-model="formData.start_date"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': classErrors.start_date }"
              />
              <p v-if="classErrors.start_date" class="mt-1 text-sm text-red-600">{{ classErrors.start_date }}</p>
            </div>

            <div class="mb-4">
              <label for="endDate" class="block text-sm font-medium text-gray-700 mb-2">End Date</label>
              <input
                id="endDate"
                v-model="formData.end_date"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': classErrors.end_date }"
              />
              <p v-if="classErrors.end_date" class="mt-1 text-sm text-red-600">{{ classErrors.end_date }}</p>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeClassModal"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="isSaving"
                class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {{ isSaving ? 'Saving...' : 'Save' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Success/Error Toast -->
    <div v-if="toast.show" class="fixed top-4 right-4 z-50">
      <div :class="[
        'px-4 py-3 rounded-md shadow-lg',
        toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
      ]">
        {{ toast.message }}
      </div>
    </div>

    <!-- Class Details Modal -->
    <div v-if="showClassDetailsModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-4/5 max-w-4xl shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-medium text-gray-900">Class Details: {{ selectedClass?.class_name }}</h3>
            <button @click="closeClassDetailsModal" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Class Information -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="font-medium text-gray-900 mb-3">Class Information</h4>
              <div class="space-y-2 text-sm">
                <div><span class="font-medium">Name:</span> {{ selectedClass?.class_name }}</div>
                <div><span class="font-medium">Course:</span> {{ getCourseName(selectedClass?.course_id) }}</div>
                <div><span class="font-medium">Start Date:</span> {{ formatDate(selectedClass?.start_date) }}</div>
                <div><span class="font-medium">End Date:</span> {{ formatDate(selectedClass?.end_date) }}</div>
                <div><span class="font-medium">Total Trainees:</span> {{ classTrainees.length }}</div>
              </div>
            </div>

            <!-- Trainee Management -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="font-medium text-gray-900 mb-3">Trainee Management</h4>
              <button 
                @click="showAssignTraineesModal = true"
                class="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                Assign Trainees
              </button>
            </div>
          </div>

          <!-- Trainees List -->
          <div class="mt-6">
            <h4 class="font-medium text-gray-900 mb-3">Enrolled Trainees</h4>
            <div v-if="classTrainees.length === 0" class="text-center py-8 text-gray-500">
              No trainees enrolled in this class yet.
            </div>
            <div v-else class="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <ul class="divide-y divide-gray-200">
                <li v-for="trainee in classTrainees" :key="trainee.id" class="px-6 py-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center">
                      <div class="h-10 w-10 rounded-full bg-purple-500 flex items-center justify-center">
                        <span class="text-sm font-medium text-white">{{ trainee.first_name.charAt(0).toUpperCase() }}{{ trainee.last_name.charAt(0).toUpperCase() }}</span>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">{{ trainee.first_name }} {{ trainee.last_name }}</div>
                        <div class="text-sm text-gray-500">{{ trainee.email }}</div>
                        <div class="text-sm text-gray-400">DOB: {{ formatDate(trainee.dob) }}</div>
                      </div>
                    </div>
                    <div class="flex space-x-2">
                      <button @click="removeTraineeFromClass(trainee.id)" class="text-red-600 hover:text-red-900 text-sm font-medium">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Assign Trainees Modal -->
    <div v-if="showAssignTraineesModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-4/5 max-w-4xl shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-medium text-gray-900">Assign Trainees to {{ selectedClass?.class_name }}</h3>
            <button @click="closeAssignTraineesModal" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Available Trainees -->
            <div>
              <h4 class="font-medium text-gray-900 mb-3">Available Trainees</h4>
              <div class="bg-gray-50 p-4 rounded-lg max-h-96 overflow-y-auto">
                <div v-if="availableTrainees.length === 0" class="text-center py-8 text-gray-500">
                  No available trainees to assign.
                </div>
                <div v-else class="space-y-2">
                  <div v-for="trainee in availableTrainees" :key="trainee.id" class="flex items-center justify-between p-3 bg-white rounded border">
                    <div>
                      <div class="font-medium">{{ trainee.first_name }} {{ trainee.last_name }}</div>
                      <div class="text-sm text-gray-500">{{ trainee.email }}</div>
                    </div>
                    <button 
                      @click="assignTraineeToClass(trainee.id)"
                      class="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Assign
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Currently Enrolled -->
            <div>
              <h4 class="font-medium text-gray-900 mb-3">Currently Enrolled</h4>
              <div class="bg-gray-50 p-4 rounded-lg max-h-96 overflow-y-auto">
                <div v-if="classTrainees.length === 0" class="text-center py-8 text-gray-500">
                  No trainees enrolled yet.
                </div>
                <div v-else class="space-y-2">
                  <div v-for="trainee in classTrainees" :key="trainee.id" class="flex items-center justify-between p-3 bg-white rounded border">
                    <div>
                      <div class="font-medium">{{ trainee.first_name }} {{ trainee.last_name }}</div>
                      <div class="text-sm text-gray-500">{{ trainee.email }}</div>
                    </div>
                    <button 
                      @click="removeTraineeFromClass(trainee.id)"
                      class="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { coursesApi, classesApi, traineesApiService } from '../services/api'

interface Course {
  id: number
  course_name: string
  created_at: string
  updated_at: string
}

interface Class {
  id: number
  class_name: string
  start_date: string
  end_date: string
  course_id: number
  created_at: string
  updated_at: string
}

interface CourseForm {
  id: number
  course_name: string
}

interface ClassForm {
  id: number
  class_name: string
  course_id: number
  start_date: string
  end_date: string
}

interface ClassFormErrors {
  class_name?: string
  course_id?: string
  start_date?: string
  end_date?: string
}

interface Toast {
  show: boolean
  message: string
  type: 'success' | 'error'
}

const activeTab = ref('courses')
const courses = ref<Course[]>([])
const classes = ref<Class[]>([])

// Modal states
const showCourseModal = ref(false)
const showClassModal = ref(false)
const showAddCourseModal = ref(false)
const showAddClassModal = ref(false)
const showClassDetailsModal = ref(false)
const showAssignTraineesModal = ref(false)
const showEditClassModal = ref(false)
const isSaving = ref(false)
const isAdding = ref(false)

// Form data
const editingCourse = ref<CourseForm>({ id: 0, course_name: '' })
const formData = ref<ClassForm>({ 
  id: 0,
  class_name: '', 
  course_id: 0, 
  start_date: '', 
  end_date: '' 
})

// Error states
const courseErrors = ref<Partial<CourseForm>>({})
const classErrors = ref<ClassFormErrors>({})

// Toast state
const toast = ref<Toast>({ show: false, message: '', type: 'success' })

const tabs = [
  { id: 'courses', name: 'Courses' },
  { id: 'classes', name: 'Classes' }
]

onMounted(async () => {
  await loadData()
})

const loadData = async () => {
  try {
    const [coursesRes, classesRes] = await Promise.all([
      coursesApi.getAll(),
      classesApi.getAll()
    ])
    courses.value = coursesRes.data
    classes.value = classesRes.data
  } catch (error) {
    console.error('Error loading data:', error)
    showToast('Error loading data', 'error')
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

const showToast = (message: string, type: 'success' | 'error') => {
  toast.value = { show: true, message, type }
  setTimeout(() => {
    toast.value.show = false
  }, 3000)
}

const editCourse = (course: Course) => {
  editingCourse.value = { id: course.id, course_name: course.course_name }
  showCourseModal.value = true
  courseErrors.value = {}
}

const editClass = (classItem: Class) => {
  formData.value = {
    id: classItem.id,
    class_name: classItem.class_name,
    course_id: classItem.course_id,
    start_date: classItem.start_date.split('T')[0], // Format date for input
    end_date: classItem.end_date.split('T')[0]
  }
  showClassModal.value = true
  classErrors.value = {}
}

const closeCourseModal = () => {
  showCourseModal.value = false
  editingCourse.value = { id: 0, course_name: '' }
  courseErrors.value = {}
}

const closeClassModal = () => {
  showClassModal.value = false
  formData.value = { id: 0, class_name: '', course_id: 0, start_date: '', end_date: '' }
  classErrors.value = {}
}

const closeAddCourseModal = () => {
  showAddCourseModal.value = false
  editingCourse.value = { id: 0, course_name: '' }
  courseErrors.value = {}
}

const closeAddClassModal = () => {
  showAddClassModal.value = false
  formData.value = { id: 0, class_name: '', course_id: 0, start_date: '', end_date: '' }
  classErrors.value = {}
}

const validateCourseForm = (): boolean => {
  courseErrors.value = {}
  
  if (!editingCourse.value.course_name.trim()) {
    courseErrors.value.course_name = 'Course name is required'
    return false
  }
  
  if (editingCourse.value.course_name.length > 255) {
    courseErrors.value.course_name = 'Course name must be less than 255 characters'
    return false
  }
  
  return true
}

const validateClassForm = (): boolean => {
  classErrors.value = {}
  
  if (!formData.value.class_name.trim()) {
    classErrors.value.class_name = 'Class name is required'
    return false
  }
  
  if (formData.value.class_name.length > 255) {
    classErrors.value.class_name = 'Class name must be less than 255 characters'
    return false
  }
  
  if (!formData.value.course_id && formData.value.course_id !== 0) {
    classErrors.value.course_id = 'Course is required'
    return false
  }
  
  if (!formData.value.start_date) {
    classErrors.value.start_date = 'Start date is required'
    return false
  }
  
  if (!formData.value.end_date) {
    classErrors.value.end_date = 'End date is required'
    return false
  }
  
  if (new Date(formData.value.end_date) <= new Date(formData.value.start_date)) {
    classErrors.value.end_date = 'End date must be after start date'
    return false
  }
  
  return true
}

const saveCourse = async () => {
  if (!validateCourseForm()) return
  
  isSaving.value = true
  try {
    // Use the stored id from editingCourse
    const { id, ...updateData } = editingCourse.value
    await coursesApi.update(id, updateData)
    await loadData()
    closeCourseModal()
    showToast('Course updated successfully', 'success')
  } catch (error: any) {
    console.error('Error updating course:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error updating course', 'error')
    }
  } finally {
    isSaving.value = false
  }
}

const saveClass = async () => {
  if (!validateClassForm()) return
  
  isSaving.value = true
  try {
    // Use the stored id from formData
    const { id, ...updateData } = formData.value
    await classesApi.update(id, updateData)
    await loadData()
    closeClassModal()
    showToast('Class updated successfully', 'success')
  } catch (error: any) {
    console.error('Error updating class:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error updating class', 'error')
    }
  } finally {
    isSaving.value = false
  }
}

const addCourse = async () => {
  if (!validateCourseForm()) return

  isAdding.value = true
  try {
    await coursesApi.create(editingCourse.value)
    await loadData()
    closeAddCourseModal()
    showToast('Course added successfully', 'success')
  } catch (error: any) {
    console.error('Error adding course:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error adding course', 'error')
    }
  } finally {
    isAdding.value = false
  }
}

const addClass = async () => {
  if (!validateClassForm()) return

  isAdding.value = true
  try {
    await classesApi.create(formData.value)
    await loadData()
    closeAddClassModal()
    showToast('Class added successfully', 'success')
  } catch (error: any) {
    console.error('Error adding class:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error adding class', 'error')
    }
  } finally {
    isAdding.value = false
  }
}

const deleteCourse = async (id: number) => {
  if (confirm('Are you sure you want to delete this course?')) {
    try {
      await coursesApi.delete(id)
      await loadData()
      showToast('Course deleted successfully', 'success')
    } catch (error) {
      console.error('Error deleting course:', error)
      showToast('Error deleting course', 'error')
    }
  }
}

const deleteClass = async (id: number) => {
  if (confirm('Are you sure you want to delete this class?')) {
    try {
      await classesApi.delete(id)
      await loadData()
      showToast('Class deleted successfully', 'success')
    } catch (error) {
      console.error('Error deleting class:', error)
      showToast('Error deleting class', 'error')
    }
  }
}

const viewClassDetails = (classItem: Class) => {
  selectedClass.value = classItem
  classTrainees.value = [] // Clear previous trainees
  fetchClassTrainees(classItem.id)
  showClassDetailsModal.value = true
}

const closeClassDetailsModal = () => {
  showClassDetailsModal.value = false
  selectedClass.value = null
  classTrainees.value = []
}

const closeAssignTraineesModal = () => {
  showAssignTraineesModal.value = false
}

const availableTrainees = ref<any[]>([])
const classTrainees = ref<any[]>([])
const selectedClass = ref<Class | null>(null)

const fetchAvailableTrainees = async () => {
  try {
    const response = await traineesApiService.getAll()
    availableTrainees.value = response.data
  } catch (error) {
    console.error('Error fetching available trainees:', error)
    showToast('Error fetching available trainees', 'error')
  }
}

const fetchClassTrainees = async (classId: number) => {
  try {
    const response = await traineesApiService.getAll()
    const filteredTrainees = response.data.filter((trainee: any) => trainee.classes.some((c: any) => c.id === classId))
    classTrainees.value = filteredTrainees
  } catch (error) {
    console.error('Error fetching class trainees:', error)
    showToast('Error fetching class trainees', 'error')
  }
}

const assignTraineeToClass = async (traineeId: number) => {
  if (!selectedClass.value) return
  try {
    await traineesApiService.enrollInClass(traineeId, selectedClass.value.id)
    await loadData()
    showToast('Trainee assigned successfully', 'success')
    fetchClassTrainees(selectedClass.value.id)
    fetchAvailableTrainees()
  } catch (error: any) {
    console.error('Error assigning trainee:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error assigning trainee', 'error')
    }
  }
}

const removeTraineeFromClass = async (traineeId: number) => {
  if (!selectedClass.value) return
  if (confirm('Are you sure you want to remove this trainee from the class?')) {
    try {
      await traineesApiService.removeFromClass(traineeId, selectedClass.value.id)
      await loadData()
      showToast('Trainee removed successfully', 'success')
      fetchClassTrainees(selectedClass.value.id)
      fetchAvailableTrainees()
    } catch (error: any) {
      console.error('Error removing trainee:', error)
      if (error.response?.data?.message) {
        showToast(error.response.data.message, 'error')
      } else {
        showToast('Error removing trainee', 'error')
      }
    }
  }
}

const getCourseName = (courseId: number) => {
  const course = courses.value.find(c => c.id === courseId)
  return course ? course.course_name : 'N/A'
}

const getTraineeCount = (classId: number) => {
  const classItem = classes.value.find(c => c.id === classId)
  if (!classItem) return 0
  return classTrainees.value.length
}

onMounted(async () => {
  await fetchAvailableTrainees()
})
</script>
