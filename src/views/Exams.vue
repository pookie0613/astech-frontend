<template>
  <div class="px-4 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-semibold text-gray-900">Exams</h1>
    
    <!-- Tabs -->
    <div class="mt-6">
      <div class="border-b border-gray-200">
        <nav class="-mb-px flex space-x-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="handleTabChange(tab.id)"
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

    <!-- Exams Tab -->
    <div v-if="activeTab === 'exams'" class="mt-6">
      <div class="mb-4">
        <button 
          @click="showAddExamModal = true"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Add Exam
        </button>
      </div>
      <div class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          <li v-for="exam in exams" :key="exam.id" class="px-6 py-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="h-10 w-10 rounded-full bg-yellow-500 flex items-center justify-center">
                  <span class="text-sm font-medium text-white">{{ exam.exam_name.charAt(0).toUpperCase() }}</span>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">{{ exam.exam_name }}</div>
                  <div class="text-sm text-gray-500">Date: {{ formatDate(exam.exam_date) }}</div>
                  <div class="text-sm text-gray-400">Class: {{ getClassName(exam.class_id) }}</div>
                </div>
              </div>
              <div class="flex space-x-2">
                <button @click="editExam(exam)" class="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                  Edit
                </button>
                <button @click="deleteExam(exam.id)" class="text-red-600 hover:text-red-900 text-sm font-medium">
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
      <div class="mb-4">
        <button 
          @click="showAddResultModal = true"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Add Result
        </button>
      </div>
      <div class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          <li v-for="result in results" :key="result.id" class="px-6 py-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                  <span class="text-sm font-medium text-white">{{ result.result ? result.result.charAt(0).toUpperCase() : 'N' }}</span>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">Exam: {{ getExamName(result.exam_id) }}</div>
                  <div class="text-sm text-gray-500">Trainee: {{ getTraineeName(result.trainee_id) }}</div>
                  <div class="text-sm text-gray-400">Result: {{ result.result || 'Not graded' }}</div>
                </div>
              </div>
              <div class="flex space-x-2">
                <button @click="editResult(result)" class="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                  Edit Result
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

    <!-- Add Exam Modal -->
    <div v-if="showAddExamModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Add New Exam</h3>
          <form @submit.prevent="addExam">
            <div class="mb-4">
              <label for="newExamName" class="block text-sm font-medium text-gray-700 mb-2">Exam Name</label>
              <input
                id="newExamName"
                v-model="newExam.exam_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': newExamErrors.exam_name }"
              />
              <p v-if="newExamErrors.exam_name" class="mt-1 text-sm text-red-600">{{ newExamErrors.exam_name }}</p>
            </div>

            <div class="mb-4">
              <label for="newClassId" class="block text-sm font-medium text-gray-700 mb-2">Class</label>
              <select
                id="newClassId"
                v-model="newExam.class_id"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': newExamErrors.class_id }"
              >
                <option value="">Select a class</option>
                <option v-for="classItem in classes" :key="classItem.id" :value="classItem.id">
                  {{ classItem.class_name }}
                </option>
              </select>
              <p v-if="newExamErrors.class_id" class="mt-1 text-sm text-red-600">{{ newExamErrors.class_id }}</p>
            </div>

            <div class="mb-4">
              <label for="newExamDate" class="block text-sm font-medium text-gray-700 mb-2">Exam Date</label>
              <input
                id="newExamDate"
                v-model="newExam.exam_date"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': newExamErrors.exam_date }"
              />
              <p v-if="newExamErrors.exam_date" class="mt-1 text-sm text-red-600">{{ newExamErrors.exam_date }}</p>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeAddExamModal"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="isAdding"
                class="px-4 py-2 text-sm font-medium text-white bg-yellow-600 border border-transparent rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50"
              >
                {{ isAdding ? 'Adding...' : 'Add Exam' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Edit Exam Modal -->
    <div v-if="showExamModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Edit Exam</h3>
          <form @submit.prevent="saveExam">
            <div class="mb-4">
              <label for="examName" class="block text-sm font-medium text-gray-700 mb-2">Exam Name</label>
              <input
                id="examName"
                v-model="editingExam.exam_name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': examErrors.exam_name }"
              />
              <p v-if="examErrors.exam_name" class="mt-1 text-sm text-red-600">{{ examErrors.exam_name }}</p>
            </div>

            <div class="mb-4">
              <label for="classId" class="block text-sm font-medium text-gray-700 mb-2">Class</label>
              <select
                id="classId"
                v-model="editingExam.class_id"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': examErrors.class_id }"
              >
                <option value="">Select a class</option>
                <option v-for="classItem in classes" :key="classItem.id" :value="classItem.id">
                  {{ classItem.class_name }}
                </option>
              </select>
              <p v-if="examErrors.class_id" class="mt-1 text-sm text-red-600">{{ examErrors.class_id }}</p>
            </div>

            <div class="mb-4">
              <label for="examDate" class="block text-sm font-medium text-gray-700 mb-2">Exam Date</label>
              <input
                id="examDate"
                v-model="editingExam.exam_date"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': examErrors.exam_date }"
              />
              <p v-if="examErrors.exam_date" class="mt-1 text-sm text-red-600">{{ examErrors.exam_date }}</p>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeExamModal"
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

    <!-- Add/Edit Result Modal -->
    <div v-if="showResultModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingResult.id ? 'Edit Result' : 'Add Result' }}
          </h3>
          <form @submit.prevent="saveResult">
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Trainee</label>
              <div class="text-sm text-gray-900 bg-gray-100 p-2 rounded">
                {{ getTraineeName(editingResult.trainee_id) }}
              </div>
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Exam</label>
              <div class="text-sm text-gray-900 bg-gray-100 p-2 rounded">
                {{ getExamName(editingResult.exam_id) }}
              </div>
            </div>

            <div class="mb-4">
              <label for="resultValue" class="block text-sm font-medium text-gray-700 mb-2">Result</label>
              <input
                id="resultValue"
                v-model="editingResult.result"
                type="text"
                placeholder="Enter result (e.g., A, B, C, Pass, Fail, 85%)"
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
                :disabled="isSavingResult"
                class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {{ isSavingResult ? 'Saving...' : 'Save Result' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Add New Result Modal -->
    <div v-if="showAddResultModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-10">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Add New Result</h3>
          <form @submit.prevent="addNewResult">
            <div class="mb-4">
              <label for="newResultExamId" class="block text-sm font-medium text-gray-700 mb-2">Exam</label>
              <select
                id="newResultExamId"
                v-model="newResult.exam_id"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': newResultErrors.exam_id }"
              >
                <option value="">Select an exam</option>
                <option v-for="exam in exams" :key="exam.id" :value="exam.id">
                  {{ exam.exam_name }} - {{ getClassName(exam.class_id) }}
                </option>
              </select>
              <p v-if="newResultErrors.exam_id" class="mt-1 text-sm text-red-600">{{ newResultErrors.exam_id }}</p>
            </div>

            <div class="mb-4">
              <label for="newResultTraineeId" class="block text-sm font-medium text-gray-700 mb-2">Trainee</label>
              <select
                id="newResultTraineeId"
                v-model="newResult.trainee_id"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': newResultErrors.trainee_id }"
              >
                <option value="">Select a trainee</option>
                <option v-for="trainee in allTrainees" :key="trainee.id" :value="trainee.id">
                  {{ trainee.first_name }} {{ trainee.last_name }}
                </option>
              </select>
              <p v-if="newResultErrors.trainee_id" class="mt-1 text-sm text-red-600">{{ newResultErrors.trainee_id }}</p>
            </div>

            <div class="mb-4">
              <label for="newResultScore" class="block text-sm font-medium text-gray-700 mb-2">Score</label>
              <input
                id="newResultScore"
                v-model="newResult.result"
                type="text"
                placeholder="Enter score (e.g., A, B, C, Pass, Fail, 85%)"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                :class="{ 'border-red-500': newResultErrors.result }"
              />
              <p v-if="newResultErrors.result" class="mt-1 text-sm text-red-600">{{ newResultErrors.result }}</p>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeAddResultModal"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="isAddingResult"
                class="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {{ isAddingResult ? 'Adding...' : 'Add Result' }}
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
import { examsApiService, classesApi, traineesApiService, resultsApi } from '../services/api'

interface Exam {
  id: number
  class_id: number
  exam_name: string
  exam_date: string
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

interface ExamForm {
  id: number
  class_id: number
  exam_name: string
  exam_date: string
}

interface ExamFormErrors {
  class_id?: string
  exam_name?: string
  exam_date?: string
}

interface Toast {
  show: boolean
  message: string
  type: 'success' | 'error'
}

const exams = ref<Exam[]>([])
const classes = ref<Class[]>([])

// Modal states
const showExamModal = ref(false)
const showAddExamModal = ref(false)
const showResultModal = ref(false)
const showAddResultModal = ref(false)
const isSaving = ref(false)
const isAdding = ref(false)
const isSavingResult = ref(false)
const isAddingResult = ref(false) // New state for adding new result

// Form data
const editingExam = ref<ExamForm>({ 
  id: 0, 
  class_id: 0, 
  exam_name: '', 
  exam_date: '' 
})

const newExam = ref<ExamForm>({ 
  id: 0, 
  class_id: 0, 
  exam_name: '', 
  exam_date: '' 
})

const editingResult = ref<any>({ // For adding/editing results
  id: 0,
  exam_id: 0,
  trainee_id: 0,
  result: ''
})

const newResult = ref<any>({ // For creating new results
  exam_id: 0,
  trainee_id: 0,
  result: ''
})

// Error states
const examErrors = ref<ExamFormErrors>({})
const newExamErrors = ref<ExamFormErrors>({})
const resultErrors = ref<any>({}) // For result form errors
const newResultErrors = ref<any>({}) // For new result form errors

// Toast state
const toast = ref<Toast>({ show: false, message: '', type: 'success' })

// Tabs
const tabs = ref([
  { id: 'exams', name: 'Exams' },
  { id: 'results', name: 'Results' }
])
const activeTab = ref('exams')

// Results data
const results = ref<any[]>([]) // This will be populated with exam results
const traineeNames = ref<Record<number, string>>({})
const allTrainees = ref<any[]>([]) // For the new result modal

onMounted(async () => {
  await loadData()
})

const loadData = async () => {
  try {
    const [examsRes, classesRes, traineesRes] = await Promise.all([
      examsApiService.getAll(),
      classesApi.getAll(),
      traineesApiService.getAll()
    ])
    exams.value = examsRes.data
    classes.value = classesRes.data
    allTrainees.value = traineesRes.data
  } catch (error) {
    console.error('Error loading data:', error)
    showToast('Error loading data', 'error')
  }
}

const loadResults = async () => {
  try {
    const res = await resultsApi.getAll()
    results.value = res.data
    // Load trainee names for results
    await loadTraineeNames(res.data.map(r => r.trainee_id))
  } catch (error) {
    console.error('Error fetching results:', error)
    showToast('Error fetching results', 'error')
  }
}

const handleTabChange = (tabId: string) => {
  activeTab.value = tabId
  if (tabId === 'results') {
    loadResults()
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

const editExam = (exam: Exam) => {
  editingExam.value = {
    id: exam.id,
    class_id: exam.class_id,
    exam_name: exam.exam_name,
    exam_date: exam.exam_date.split('T')[0] // Format date for input
  }
  showExamModal.value = true
  examErrors.value = {}
}

const closeExamModal = () => {
  showExamModal.value = false
  editingExam.value = { id: 0, class_id: 0, exam_name: '', exam_date: '' }
  examErrors.value = {}
}

const closeAddExamModal = () => {
  showAddExamModal.value = false
  newExam.value = { id: 0, class_id: 0, exam_name: '', exam_date: '' }
  newExamErrors.value = {}
}

const closeResultModal = () => {
  showResultModal.value = false
  editingResult.value = { id: 0, exam_id: 0, trainee_id: 0, result: '' }
  resultErrors.value = {}
}

const closeAddResultModal = () => {
  showAddResultModal.value = false
  newResult.value = { exam_id: 0, trainee_id: 0, result: '' }
  newResultErrors.value = {}
}

const validateExamForm = (): boolean => {
  examErrors.value = {}
  
  if (!editingExam.value.exam_name.trim()) {
    examErrors.value.exam_name = 'Exam name is required'
    return false
  }
  
  if (editingExam.value.exam_name.length > 255) {
    examErrors.value.exam_name = 'Exam name must be less than 255 characters'
    return false
  }
  
  if (!editingExam.value.class_id || editingExam.value.class_id <= 0) {
    examErrors.value.class_id = 'Class is required'
    return false
  }
  
  if (!editingExam.value.exam_date) {
    examErrors.value.exam_date = 'Exam date is required'
    return false
  }
  
  return true
}

const saveExam = async () => {
  if (!validateExamForm()) return
  
  isSaving.value = true
  try {
    const { id, ...updateData } = editingExam.value
    await examsApiService.update(id, updateData)
    await loadData()
    closeExamModal()
    showToast('Exam updated successfully', 'success')
  } catch (error: any) {
    console.error('Error updating exam:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error updating exam', 'error')
    }
  } finally {
    isSaving.value = false
  }
}

const addExam = async () => {
  if (!validateNewExamForm()) return

  isAdding.value = true
  try {
    await examsApiService.create(newExam.value)
    await loadData()
    closeAddExamModal()
    showToast('Exam added successfully', 'success')
  } catch (error: any) {
    console.error('Error adding exam:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error adding exam', 'error')
    }
  } finally {
    isAdding.value = false
  }
}

const validateNewExamForm = (): boolean => {
  newExamErrors.value = {}
  
  if (!newExam.value.exam_name.trim()) {
    newExamErrors.value.exam_name = 'Exam name is required'
    return false
  }
  
  if (newExam.value.exam_name.length > 255) {
    newExamErrors.value.exam_name = 'Exam name must be less than 255 characters'
    return false
  }
  
  if (!newExam.value.class_id || newExam.value.class_id <= 0) {
    newExamErrors.value.class_id = 'Class is required'
    return false
  }
  
  if (!newExam.value.exam_date) {
    newExamErrors.value.exam_date = 'Exam date is required'
    return false
  }
  
  return true
}

const deleteExam = async (id: number) => {
  if (confirm('Are you sure you want to delete this exam?')) {
    try {
      await examsApiService.delete(id)
      await loadData()
      showToast('Exam deleted successfully', 'success')
    } catch (error) {
      console.error('Error deleting exam:', error)
      showToast('Error deleting exam', 'error')
    }
  }
}

const loadTraineeNames = async (traineeIds: number[]) => {
  for (const traineeId of traineeIds) {
    if (!traineeNames.value[traineeId]) {
      try {
        const response = await traineesApiService.getById(traineeId)
        const trainee = response.data
        traineeNames.value[traineeId] = `${trainee.first_name} ${trainee.last_name}`
      } catch (error) {
        console.error('Error fetching trainee:', error)
        traineeNames.value[traineeId] = `Trainee ${traineeId}`
      }
    }
  }
}

const getTraineeName = (traineeId: number): string => {
  return traineeNames.value[traineeId] || `Trainee ${traineeId}`
}

const getExamName = (examId: number) => {
  const exam = exams.value.find(e => e.id === examId)
  return exam ? exam.exam_name : 'N/A'
}

const getClassName = (classId: number) => {
  const classItem = classes.value.find(c => c.id === classId)
  return classItem ? classItem.class_name : 'N/A'
}

const getTraineeResult = (traineeId: number) => {
  const result = results.value.find(r => r.trainee_id === traineeId)
  return result ? result.result : null
}

const editResult = (result: any) => {
  editingResult.value = {
    id: result.id,
    exam_id: result.exam_id,
    trainee_id: result.trainee_id,
    result: result.result
  }
  showResultModal.value = true
  resultErrors.value = {}
}

const deleteResult = async (id: number) => {
  if (confirm('Are you sure you want to delete this result?')) {
    try {
      await resultsApi.delete(id)
      await loadResults() // Reload results to update the list
      showToast('Result deleted successfully', 'success')
    } catch (error) {
      console.error('Error deleting result:', error)
      showToast('Error deleting result', 'error')
    }
  }
}

const saveResult = async () => {
  if (!validateResultForm()) return

  isSavingResult.value = true
  try {
    const { id, ...updateData } = editingResult.value
    if (id === 0) { // New result
      await examsApiService.addResult(updateData)
    } else { // Edit result
      await examsApiService.updateResult(editingResult.value.exam_id, editingResult.value.trainee_id, editingResult.value.result)
    }
    closeResultModal()
    showToast('Result saved successfully', 'success')
    // Reload results to show the updated one
    await loadResults()
  } catch (error: any) {
    console.error('Error saving result:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error saving result', 'error')
    }
  } finally {
    isSavingResult.value = false
  }
}

const validateResultForm = (): boolean => {
  resultErrors.value = {}
  
  if (!editingResult.value.result.trim()) {
    resultErrors.value.result = 'Result is required'
    return false
  }
  
  if (editingResult.value.result.length > 255) {
    resultErrors.value.result = 'Result must be less than 255 characters'
    return false
  }
  
  return true
}

const addNewResult = async () => {
  if (!validateNewResultForm()) return

  isAddingResult.value = true
  try {
    await examsApiService.addResult(newResult.value)
    closeAddResultModal()
    showToast('Result added successfully', 'success')
    // Reload results to show the new one
    await loadResults()
  } catch (error: any) {
    console.error('Error adding new result:', error)
    if (error.response?.data?.message) {
      showToast(error.response.data.message, 'error')
    } else {
      showToast('Error adding new result', 'error')
    }
  } finally {
    isAddingResult.value = false
  }
}

const validateNewResultForm = (): boolean => {
  newResultErrors.value = {}
  
  if (!newResult.value.exam_id || newResult.value.exam_id <= 0) {
    newResultErrors.value.exam_id = 'Exam is required'
    return false
  }
  
  if (!newResult.value.trainee_id || newResult.value.trainee_id <= 0) {
    newResultErrors.value.trainee_id = 'Trainee is required'
    return false
  }
  
  if (!newResult.value.result.trim()) {
    newResultErrors.value.result = 'Result is required'
    return false
  }
  
  if (newResult.value.result.length > 255) {
    newResultErrors.value.result = 'Result must be less than 255 characters'
    return false
  }
  
  return true
}
</script>
