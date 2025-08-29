<template>
  <div>
    <h1>Orders</h1>

    <!-- Qidiruv -->
    <input
      v-model="searchQuery"
      type="text"
      placeholder="Qidirish..."
      class="search-input"
    />

    <!-- Jadval -->
    <div class="table-wrapper">
    <table class="table">
      <thead>
        <tr>
          <th @click="sortBy('id')">
            ID <span v-if="sortKey === 'id'">{{ sortOrder === 1 ? '↑' : '↓' }}</span>
          </th>
          <th @click="sortBy('userId')">
            User ID <span v-if="sortKey === 'userId'">{{ sortOrder === 1 ? '↑' : '↓' }}</span>
          </th>
          <th @click="sortBy('totalProducts')">
            Total Products <span v-if="sortKey === 'totalProducts'">{{ sortOrder === 1 ? '↑' : '↓' }}</span>
          </th>
          <th @click="sortBy('total')">
            Total Price <span v-if="sortKey === 'total'">{{ sortOrder === 1 ? '↑' : '↓' }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in paginatedData" :key="order.id">
          <td>{{ order.id }}</td>
          <td>{{ order.userId }}</td>
          <td>{{ order.totalProducts }}</td>
          <td>{{ order.total }}</td>
        </tr>
      </tbody>
    </table>
    </div>
    <!-- Pagination -->
    <div class="pagination">
      <button @click="prevPage" :disabled="currentPage === 1">⏮ Oldingi</button>
      <span>Sahifa {{ currentPage }} / {{ totalPages }}</span>
      <button @click="nextPage" :disabled="currentPage === totalPages">Keyingi ⏭</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const orders = ref([])
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 5

const sortKey = ref('')
const sortOrder = ref(1)

// API
const fetchOrders = async () => {
  const res = await axios.get('https://dummyjson.com/carts')
  orders.value = res.data.carts
}
onMounted(fetchOrders)

// Qidiruv
const filteredData = computed(() => {
  return orders.value.filter(item =>
    String(item.id).includes(searchQuery.value) ||
    String(item.userId).includes(searchQuery.value) ||
    String(item.totalProducts).includes(searchQuery.value) ||
    String(item.total).includes(searchQuery.value)
  )
})

// Saralash
const sortedData = computed(() => {
  if (!sortKey.value) return filteredData.value
  return [...filteredData.value].sort((a, b) => {
    if (a[sortKey.value] < b[sortKey.value]) return -1 * sortOrder.value
    if (a[sortKey.value] > b[sortKey.value]) return 1 * sortOrder.value
    return 0
  })
})

const sortBy = key => {
  if (sortKey.value === key) {
    sortOrder.value *= -1
  } else {
    sortKey.value = key
    sortOrder.value = 1
  }
}

// Pagination
const totalPages = computed(() => Math.ceil(sortedData.value.length / itemsPerPage))
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return sortedData.value.slice(start, start + itemsPerPage)
})
const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}
const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}
</script>

<style scoped>
.search-input {
  padding: 8px;
  margin-bottom: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.table {
  width: 100%;
  border-collapse: collapse;
}
.table th, .table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: center;
}
.table th {
  background-color: #f4f4f4;
  cursor: pointer;
  user-select: none;
}
.table th span {
  font-size: 14px;
  margin-left: 4px;
  color: #2563eb;
}
.pagination {
  margin-top: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}
.pagination button {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.pagination button:hover {
  background-color: #1e40af;
}
.pagination button:disabled {
  background-color: #9ca3af;
  cursor: not-allowed;
}
.pagination span {
  font-weight: bold;
}
</style>
