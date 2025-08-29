<template>
  <div>
    <h1>Stocks</h1>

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
          <th @click="sortBy('id')">ID <span v-if="sortKey==='id'">{{ sortOrder===1 ? '↑':'↓' }}</span></th>
          <th @click="sortBy('title')">Products <span v-if="sortKey==='title'">{{ sortOrder===1 ? '↑':'↓' }}</span></th>
          <th @click="sortBy('stock')">Resiude <span v-if="sortKey==='stock'">{{ sortOrder===1 ? '↑':'↓' }}</span></th>
          <th @click="sortBy('price')">Price <span v-if="sortKey==='price'">{{ sortOrder===1 ? '↑':'↓' }}</span></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in paginatedData" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.title }}</td>
          <td>{{ item.stock }}</td>
          <td>{{ item.price }}</td>
        </tr>
      </tbody>
    </table>
    </div>
    <!-- Pagination -->
    <div class="pagination">
      <button @click="prevPage" :disabled="currentPage===1">⏮ Back</button>
      <span>Page {{ currentPage }} / {{ totalPages }}</span>
      <button @click="nextPage" :disabled="currentPage===totalPages">Next ⏭</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const stocks = ref([])
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 5
const sortKey = ref('')
const sortOrder = ref(1)

const fetchStocks = async () => {
  const res = await axios.get('https://dummyjson.com/products')
  stocks.value = res.data.products
}
onMounted(fetchStocks)

const filteredData = computed(() => {
  return stocks.value.filter(item =>
    item.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    String(item.stock).includes(searchQuery.value)
  )
})

const sortedData = computed(() => {
  if (!sortKey.value) return filteredData.value
  return [...filteredData.value].sort((a,b) => {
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
}
.pagination {
  margin-top: 16px;
  display: flex;
  justify-content: center;
  gap: 12px;
}
.pagination button {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}
.pagination button:disabled {
  background-color: #9ca3af;
  cursor: not-allowed;
}
</style>
