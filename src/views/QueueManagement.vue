<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Queue Management</h1>
        <p class="mt-2 text-gray-600">
          Monitor and manage queued requests when microservices are down
        </p>
      </div>

      <!-- Error Display -->
      <div v-if="error" class="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
        <div class="flex">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-3">
            <h3 class="text-sm font-medium text-red-800">Error</h3>
            <div class="mt-2 text-sm text-red-700">
              {{ error }}
            </div>
          </div>
          <div class="ml-auto pl-3">
            <div class="-mx-1.5 -my-1.5">
              <button
                @click="error = null"
                class="inline-flex bg-red-50 rounded-md p-1.5 text-red-500 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-red-50 focus:ring-red-600"
              >
                <span class="sr-only">Dismiss</span>
                <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Queue Status Overview -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Main Queue</p>
              <p class="text-2xl font-semibold text-gray-900">{{ queueStatus.request_queue?.message_count || 0 }}</p>
            </div>
          </div>
        </div>

        

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Processed</p>
              <p class="text-2xl font-semibold text-gray-900">{{ metrics.processed || 0 }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Retried</p>
              <p class="text-2xl font-semibold text-gray-900">{{ metrics.retried || 0 }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-wrap gap-4 mb-8">
        <button
          @click="processQueuedRequests"
          :disabled="isProcessing || !isConnected"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg v-if="isProcessing" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <svg v-else class="-ml-1 mr-2 h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          {{ isProcessing ? 'Processing...' : 'Process Queue' }}
        </button>

        

        <button
          @click="refreshData"
          :disabled="isLoading"
          class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg v-if="isLoading" class="animate-spin -ml-1 mr-2 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <svg v-else class="-ml-1 mr-2 h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          {{ isLoading ? 'Refreshing...' : 'Refresh' }}
        </button>

        <button
          @click="resetMetrics"
          class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Reset Metrics
        </button>
      </div>

      <!-- Tabs -->
      <div class="bg-white rounded-lg shadow">
        <div class="border-b border-gray-200">
          <nav class="-mb-px flex space-x-8 px-6">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm'
              ]"
            >
              {{ tab.name }}
              <span
                v-if="tab.count !== undefined"
                :class="[
                  activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-900',
                  'ml-2 py-0.5 px-2.5 rounded-full text-xs font-medium'
                ]"
              >
                {{ tab.count }}
              </span>
            </button>
          </nav>
        </div>

        <!-- Tab Content -->
        <div class="p-6">
          <!-- Main Queue Tab -->
          <div v-if="activeTab === 'main'" class="space-y-6">
            <div class="flex justify-between items-center">
              <h3 class="text-lg font-medium text-gray-900">Main Queue Requests</h3>
              <button
                @click="purgeMainQueue"
                class="inline-flex items-center px-3 py-2 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Purge Queue
              </button>
            </div>
            
            <div v-if="queuedRequests.length === 0" class="text-center py-12">
              <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <h3 class="mt-2 text-sm font-medium text-gray-900">No queued requests</h3>
              <p class="mt-1 text-sm text-gray-500">All requests are being processed normally.</p>
            </div>

            <div v-else class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table class="min-w-full divide-y divide-gray-300">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Retries</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="request in queuedRequests" :key="request.id">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {{ request.endpoint }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {{ request.service }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {{ request.method }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ request.retry_count }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ formatTimestamp(request.timestamp) }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        @click="retryRequest(request.id, 'main')"
                        class="text-blue-600 hover:text-blue-900"
                      >
                        Retry
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          

          <!-- Metrics Tab -->
          <div v-if="activeTab === 'metrics'" class="space-y-6">
            <h3 class="text-lg font-medium text-gray-900">Queue Metrics</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="bg-gray-50 rounded-lg p-6">
                <h4 class="text-sm font-medium text-gray-500 mb-4">Processing Statistics</h4>
                <dl class="space-y-3">
                  <div class="flex justify-between">
                    <dt class="text-sm text-gray-600">Processed</dt>
                    <dd class="text-sm font-medium text-gray-900">{{ metrics.processed || 0 }}</dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-sm text-gray-600">Failed</dt>
                    <dd class="text-sm font-medium text-gray-900">{{ metrics.failed || 0 }}</dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-sm text-gray-600">Retried</dt>
                    <dd class="text-sm font-medium text-gray-900">{{ metrics.retried || 0 }}</dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-sm text-gray-600">Dead Lettered</dt>
                    <dd class="text-sm font-medium text-gray-900">{{ metrics.dead_lettered || 0 }}</dd>
                  </div>
                </dl>
              </div>

              <div class="bg-gray-50 rounded-lg p-6">
                <h4 class="text-sm font-medium text-gray-500 mb-4">Queue Status</h4>
                <dl class="space-y-3">
                  <div class="flex justify-between">
                    <dt class="text-sm text-gray-600">Queue Status</dt>
                    <dd class="text-sm font-medium">
                      <span :class="isConnected ? 'text-green-600' : 'text-red-600'">
                        {{ isConnected ? 'Connected' : 'Disconnected' }}
                      </span>
                    </dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-sm text-gray-600">Total Queued</dt>
                    <dd class="text-sm font-medium text-gray-900">{{ queueStatus.total_queued || 0 }}</dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-sm text-gray-600">Last Updated</dt>
                    <dd class="text-sm font-medium text-gray-900">{{ lastRefresh ? formatTimestamp(lastRefresh) : 'N/A' }}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted } from 'vue'
import { healthApi } from '../services/api'

// Reactive data
const queueStatus = ref<any>({})
const queuedRequests = ref<any[]>([])
const metrics = ref<any>({})
const activeTab = ref('main')
const isProcessing = ref(false)
const isLoading = ref(false)
const error = ref<string | null>(null)
const lastRefresh = ref<string | null>(null)

// Computed properties
const tabs = computed(() => [
  { id: 'main', name: 'Main Queue', count: queueStatus.value.request_queue?.message_count },
  { id: 'metrics', name: 'Metrics' }
])

const isConnected = computed(() => queueStatus.value.connected === true)

// Methods
const refreshData = async () => {
  if (isLoading.value) return
  
  isLoading.value = true
  error.value = null
  
  try {
    const [statusResponse, requestsResponse, metricsResponse] = await Promise.all([
      healthApi.getQueueStatus(),
      healthApi.getQueuedRequests(100),
      healthApi.getQueueMetrics()
    ])

    queueStatus.value = statusResponse.data.queue_status
    queuedRequests.value = requestsResponse.data.requests || []
    metrics.value = metricsResponse.data.metrics || {}
    lastRefresh.value = new Date().toISOString()
    
    console.log('Data refreshed successfully:', {
      queueStatus: queueStatus.value,
      queuedRequests: queuedRequests.value.length,
      metrics: metrics.value
    })
    
  } catch (error: any) {
    console.error('Error refreshing data:', error)
    error.value = error.response?.data?.error || error.message || 'Failed to refresh data'
    
    // Set default values on error
    queueStatus.value = { connected: false, error: error.value }
    queuedRequests.value = []
    metrics.value = {}
  } finally {
    isLoading.value = false
  }
}

const processQueuedRequests = async () => {
  if (isProcessing.value) return
  
  isProcessing.value = true
  error.value = null
  
  try {
    await healthApi.processQueuedRequests()
    await refreshData()
  } catch (error: any) {
    console.error('Error processing queued requests:', error)
    error.value = error.response?.data?.error || error.message || 'Failed to process queued requests'
  } finally {
    isProcessing.value = false
  }
}

 

const retryRequest = async (messageId: string, queueType: string) => {
  try {
    await healthApi.retrySpecificRequest(messageId, queueType)
    await refreshData()
  } catch (error: any) {
    console.error('Error retrying request:', error)
    error.value = error.response?.data?.error || error.message || 'Failed to retry request'
  }
}

const purgeMainQueue = async () => {
  if (confirm('Are you sure you want to purge the main queue? This will remove all queued requests.')) {
    try {
      await healthApi.purgeQueue('main')
      await refreshData()
    } catch (error: any) {
      console.error('Error purging main queue:', error)
      error.value = error.response?.data?.error || error.message || 'Failed to purge main queue'
    }
  }
}

 

const resetMetrics = async () => {
  try {
    await healthApi.resetQueueMetrics()
    await refreshData()
  } catch (error: any) {
    console.error('Error resetting metrics:', error)
    error.value = error.response?.data?.error || error.message || 'Failed to reset metrics'
  }
}

const formatTimestamp = (timestamp: string) => {
  if (!timestamp) return 'N/A'
  return new Date(timestamp).toLocaleString()
}

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'healthy':
      return 'text-green-600'
    case 'degraded':
      return 'text-yellow-600'
    case 'unhealthy':
      return 'text-red-600'
    default:
      return 'text-gray-600'
  }
}

// Lifecycle
onMounted(() => {
  refreshData()
  
  // Auto-refresh every 30 seconds
  const interval = setInterval(refreshData, 30000)
  
  onUnmounted(() => {
    clearInterval(interval)
  })
})
</script>
