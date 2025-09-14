<template>
  <div class="px-4 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-semibold text-gray-900">Trainees</h1>
    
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

    <!-- Trainees Tab -->
    <div v-if="activeTab === 'trainees'" class="mt-6">
      <div class="mb-4">
        <button 
          @click="showAddTraineeModal = true"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Add Trainee
        </button>
      </div>
      <div class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          <li v-for="trainee in trainees" :key="trainee.id" class="px-6 py-4">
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
                <button @click="editTrainee(trainee)" class="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                  Edit
                </button>
                <button @click="deleteTrainee(trainee.id)" class="text-red-600 hover:text-red-900 text-sm font-medium">
                  Delete
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Results Tab -->
    <div v-if="activeTab === 'results'" class="mt-6">
      <div class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          <li v-for="result in results" :key="result.id" class="px-6 py-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                  <span class="text-sm font-medium text-white">{{ result.result ? result.result.charAt(0).toUpperCase() : 'N' }}</span>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">Exam ID: {{ result.exam_id }}</div>
                  <div class="text-sm text-gray-500">Trainee ID: {{ result.trainee_id }}</div>
                  <div class="text-sm text-gray-400">Result: {{ result.result || 'Not graded' }}</div>
                </div>
              </div>
              <div class="flex space-x-2">
                <button @click="editResult(result)" class="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                  Edit
                </button>
                <button @click="deleteResult(result.id)" class="text-red-600 hover:text-red-900 text-sm font-medium">
                  Delete
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Add Trainee Modal -->
    <div v-if="showAddTraineeModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Add New Trainee</h3>
          <form @submit.prevent="addTrainee">
            <div class="mb-4">
              <label for="newFirstName" class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
              <input
                id="newFirstName"
                v-model="formData.first_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': traineeErrors.first_name }"
              />
              <p v-if="traineeErrors.first_name" class="mt-1 text-sm text-red-600">{{ traineeErrors.first_name }}</p>
            </div>

            <div class="mb-4">
              <label for="newLastName" class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
              <input
                id="newLastName"
                v-model="formData.last_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': traineeErrors.last_name }"
              />
              <p v-if="traineeErrors.last_name" class="mt-1 text-sm text-red-600">{{ traineeErrors.last_name }}</p>
            </div>

            <div class="mb-4">
              <label for="newEmail" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                id="newEmail"
                v-model="formData.email"
                type="email"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': traineeErrors.email }"
              />
              <p v-if="traineeErrors.email" class="mt-1 text-sm text-red-600">{{ traineeErrors.email }}</p>
            </div>

            <div class="mb-4">
              <label for="newDob" class="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
              <input
                id="newDob"
                v-model="formData.dob"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': traineeErrors.dob }"
              />
              <p v-if="traineeErrors.dob" class="mt-1 text-sm text-red-600">{{ traineeErrors.dob }}</p>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeAddTraineeModal"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="isAdding"
                class="px-4 py-2 text-sm font-medium text-white bg-purple-600 border border-transparent rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50"
              >
                {{ isAdding ? 'Adding...' : 'Add Trainee' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Edit Trainee Modal -->
    <div v-if="showTraineeModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Edit Trainee</h3>
          <form @submit.prevent="saveTrainee">
            <div class="mb-4">
              <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
              <input
                id="firstName"
                v-model="formData.first_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': traineeErrors.first_name }"
              />
              <p v-if="traineeErrors.first_name" class="mt-1 text-sm text-red-600">{{ traineeErrors.first_name }}</p>
            </div>

            <div class="mb-4">
              <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
              <input
                id="lastName"
                v-model="formData.last_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': traineeErrors.last_name }"
              />
              <p v-if="traineeErrors.last_name" class="mt-1 text-sm text-red-600">{{ traineeErrors.last_name }}</p>
            </div>

            <div class="mb-4">
              <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': traineeErrors.email }"
              />
              <p v-if="traineeErrors.email" class="mt-1 text-sm text-red-600">{{ traineeErrors.email }}</p>
            </div>

            <div class="mb-4">
              <label for="dob" class="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
              <input
                id="dob"
                v-model="formData.dob"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': traineeErrors.dob }"
              />
              <p v-if="traineeErrors.dob" class="mt-1 text-sm text-red-600">{{ traineeErrors.dob }}</p>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeTraineeModal"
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

    <!-- Edit Result Modal -->
    <div v-if="showResultModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Edit Result</h3>
          <form @submit.prevent="saveResult">
            <div class="mb-4">
              <label for="examId" class="block text-sm font-medium text-gray-700 mb-2">Exam ID</label>
              <input
                id="examId"
                :value="editingResult.exam_id"
                @change="(event) => editingResult.exam_id = Number((event.target as HTMLInputElement).value)"
                type="number"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': resultErrors.exam_id }"
              />
              <p v-if="resultErrors.exam_id" class="mt-1 text-sm text-red-600">{{ resultErrors.exam_id }}</p>
            </div>

            <div class="mb-4">
              <label for="traineeId" class="block text-sm font-medium text-gray-700 mb-2">Trainee ID</label>
              <input
                id="traineeId"
                :value="editingResult.trainee_id"
                @change="(event) => editingResult.trainee_id = Number((event.target as HTMLInputElement).value)"
                type="number"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': resultErrors.trainee_id }"
              />
              <p v-if="resultErrors.trainee_id" class="mt-1 text-sm text-red-600">{{ resultErrors.trainee_id }}</p>
            </div>

            <div class="mb-4">
              <label for="result" class="block text-sm font-medium text-gray-700 mb-2">Result</label>
              <input
                id="result"
                v-model="editingResult.result"
                type="text"
                placeholder="Enter result (e.g., Pass, Fail, Grade)"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': resultErrors.result }"
              />
              <p v-if="resultErrors.result" class="mt-1 text-sm text-red-600">{{ resultErrors.result }}</p>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeResultModal"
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
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { traineesApiService, resultsApi, classesApi } from '../services/api'

interface Trainee {
  id: number
  first_name: string
  last_name: string
  email: string
  dob: string
  created_at: string
  updated_at: string
}

interface Result {
  id: number
  exam_id: number
  trainee_id: number
  result: string | null
  created_at: string
  updated_at: string
}

interface TraineeForm {
  id: number
  first_name: string
  last_name: string
  email: string
  dob: string
}

interface ResultForm {
  id: number
  exam_id: number
  trainee_id: number
  result: string | null
}

interface ResultFormErrors {
  exam_id?: string
  trainee_id?: string
  result?: string
}

interface Toast {
  show: boolean
  message: string
  type: 'success' | 'error'
}

const activeTab = ref('trainees')
const trainees = ref<Trainee[]>([])
const results = ref<Result[]>([])
const classes = ref<any[]>([])
const selectedClassId = ref<number | null>(null)
const traineesByClass = ref<any[]>([])

// Modal states
const showTraineeModal = ref(false)
const showResultModal = ref(false)
const showAddTraineeModal = ref(false)
const isSaving = ref(false)
const isAdding = ref(false)

// Form data
const formData = ref<TraineeForm>({ 
  id: 0, 
  first_name: '', 
  last_name: '', 
  email: '', 
  dob: '' 
})
const editingResult = ref<ResultForm>({ 
  id: 0, 
  exam_id: 0, 
  trainee_id: 0, 
  result: null 
})

// Error states
const traineeErrors = ref<Partial<TraineeForm>>({})
const resultErrors = ref<ResultFormErrors>({})

// Toast state
const toast = ref<Toast>({ show: false, message: '', type: 'success' })

const tabs = [
  { id: 'trainees', name: 'Trainees' },
  { id: 'results', name: 'Results' },
]

onMounted(async () => {
  await loadData()
})

const loadData = async () => {
  try {
    const [traineesRes, resultsRes, classesRes] = await Promise.all([
      traineesApiService.getAll(),
      resultsApi.getAll(),
      classesApi.getAll()
    ])
    trainees.value = traineesRes.data
    results.value = resultsRes.data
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

const editTrainee = (trainee: Trainee) => {
  formData.value = {
    id: trainee.id,
    first_name: trainee.first_name,
    last_name: trainee.last_name,
    email: trainee.email,
    dob: trainee.dob.split('T')[0] // Format date for input
  }
  showTraineeModal.value = true
  traineeErrors.value = {}
}

const editResult = (result: Result) => {
  editingResult.value = {
    id: result.id,
    exam_id: result.exam_id,
    trainee_id: result.trainee_id,
    result: result.result
  }
  showResultModal.value = true
  resultErrors.value = {}
}

const closeTraineeModal = () => {
  showTraineeModal.value = false
  formData.value = { id: 0, first_name: '', last_name: '', email: '', dob: '' }
  traineeErrors.value = {}
}

const closeResultModal = () => {
  showResultModal.value = false
  editingResult.value = { id: 0, exam_id: 0, trainee_id: 0, result: null }
  resultErrors.value = {}
}

const closeAddTraineeModal = () => {
  showAddTraineeModal.value = false
  formData.value = { id: 0, first_name: '', last_name: '', email: '', dob: '' }
  traineeErrors.value = {}
}

const validateTraineeForm = (): boolean => {
  traineeErrors.value = {}
  
  if (!formData.value.first_name.trim()) {
    traineeErrors.value.first_name = 'First name is required'
    return false
  }
  
  if (formData.value.first_name.length > 255) {
    traineeErrors.value.first_name = 'First name must be less than 255 characters'
    return false
  }
  
  if (!formData.value.last_name.trim()) {
    traineeErrors.value.last_name = 'Last name is required'
    return false
  }
  
  if (formData.value.last_name.length > 255) {
    traineeErrors.value.last_name = 'Last name must be less than 255 characters'
    return false
  }
  
  if (!formData.value.email.trim()) {
    traineeErrors.value.email = 'Email is required'
    return false
  }
  
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
    traineeErrors.value.email = 'Please enter a valid email address'
    return false
  }
  
  if (!formData.value.dob) {
    traineeErrors.value.dob = 'Date of birth is required'
    return false
  }
  
  return true
}

const validateResultForm = (): boolean => {
  resultErrors.value = {}
  
  if (!editingResult.value.exam_id || editingResult.value.exam_id <= 0) {
    resultErrors.value.exam_id = 'Exam ID is required'
    return false
  }
  
  if (!editingResult.value.trainee_id || editingResult.value.trainee_id <= 0) {
    resultErrors.value.trainee_id = 'Trainee ID is required'
    return false
  }
  
  if (editingResult.value.result && editingResult.value.result.length > 255) {
    resultErrors.value.result = 'Result must be less than 255 characters'
    return false
  }
  
  return true
}

const saveTrainee = async () => {
  if (!validateTraineeForm()) return
  
  isSaving.value = true
  try {
    const { id, ...updateData } = formData.value
    await traineesApiService.update(id, updateData)
    await loadData()
    closeTraineeModal()
    showToast('Trainee updated successfully', 'success')
  } catch (error: any) {
    console.error('Error updating trainee:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error updating trainee', 'error')
    }
  } finally {
    isSaving.value = false
  }
}

const saveResult = async () => {
  if (!validateResultForm()) return
  
  isSaving.value = true
  try {
    const { id, ...updateData } = editingResult.value
    await resultsApi.update(id, updateData)
    await loadData()
    closeResultModal()
    showToast('Result updated successfully', 'success')
  } catch (error: any) {
    console.error('Error updating result:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error updating result', 'error')
    }
  } finally {
    isSaving.value = false
  }
}

const addTrainee = async () => {
  if (!validateTraineeForm()) return

  isAdding.value = true
  try {
    await traineesApiService.create(formData.value)
    await loadData()
    closeAddTraineeModal()
    showToast('Trainee added successfully', 'success')
  } catch (error: any) {
    console.error('Error adding trainee:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error adding trainee', 'error')
    }
  } finally {
    isAdding.value = false
  }
}

const deleteTrainee = async (id: number) => {
  if (confirm('Are you sure you want to delete this trainee?')) {
    try {
      await traineesApiService.delete(id)
      await loadData()
      showToast('Trainee deleted successfully', 'success')
    } catch (error) {
      console.error('Error deleting trainee:', error)
      showToast('Error deleting trainee', 'error')
    }
  }
}

const deleteResult = async (id: number) => {
  if (confirm('Are you sure you want to delete this result?')) {
    try {
      await resultsApi.delete(id)
      await loadData()
      showToast('Result deleted successfully', 'success')
    } catch (error) {
      console.error('Error deleting result:', error)
      showToast('Error deleting result', 'error')
    }
  }
}

const loadTraineesByClass = async () => {
  if (!selectedClassId.value) {
    traineesByClass.value = []
    return
  }
  
  try {
    const response = await classesApi.getTrainees(selectedClassId.value)
    traineesByClass.value = response.data
  } catch (error) {
    console.error('Error loading trainees by class:', error)
    showToast('Error loading trainees for this class', 'error')
    traineesByClass.value = []
  }
}

const getCourseName = (courseId: number) => {
  // This would need to be implemented with a courses API call
  // For now, return a placeholder
  return `Course ${courseId}`
}

const getClassName = (classId: number) => {
  const classItem = classes.value.find(c => c.id === classId)
  return classItem ? classItem.class_name : 'Unknown Class'
}

const viewTraineeResults = (traineeId: number) => {
  // This would open a modal to view trainee results
  // For now, just show a toast
  showToast(`Viewing results for trainee ${traineeId}`, 'success')
}

const removeTraineeFromClass = async (traineeId: number) => {
  if (!selectedClassId.value) return
  
  if (confirm('Are you sure you want to remove this trainee from the class?')) {
    try {
      await classesApi.removeTrainee(selectedClassId.value, traineeId)
      await loadTraineesByClass()
      showToast('Trainee removed from class successfully', 'success')
    } catch (error: any) {
      console.error('Error removing trainee from class:', error)
      if (error.response?.data?.message) {
        showToast(error.response.data.message, 'error')
      } else {
        showToast('Error removing trainee from class', 'error')
      }
    }
  }
}
</script>
