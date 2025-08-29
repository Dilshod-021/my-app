<template>
  <div>
    <h1>Incomes</h1>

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
            ID
            <span class="arrow" :class="arrowClass('id')">▲</span>
          </th>
          <th @click="sortBy('total')">
            Total
            <span class="arrow" :class="arrowClass('total')">▲</span>
          </th>
          <th @click="sortBy('discountedTotal')">
            Discounted Total
            <span class="arrow" :class="arrowClass('discountedTotal')">▲</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="income in paginatedData" :key="income.id">
          <td>{{ income.id }}</td>
          <td>{{ income.total }}</td>
          <td>{{ income.discountedTotal }}</td>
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

const incomes = ref([])
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 5

const sortKey = ref('')
const sortOrder = ref(1) // 1 = o'sish, -1 = kamayish

// API
const fetchIncomes = async () => {
  const res = await axios.get('https://dummyjson.com/carts')
  incomes.value = res.data.carts
}
onMounted(fetchIncomes)

// Qidiruv
const filteredData = computed(() => {
  return incomes.value.filter(item =>
    String(item.id).includes(searchQuery.value) ||
    String(item.total).includes(searchQuery.value) ||
    String(item.discountedTotal).includes(searchQuery.value)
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

const arrowClass = key => {
  if (sortKey.value !== key) return 'arrow-default'
  return sortOrder.value === 1 ? 'arrow-asc' : 'arrow-desc'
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

/* O‘qlar dizayni */
.arrow {
  font-size: 12px;
  margin-left: 4px;
  transition: transform 0.2s ease, color 0.2s ease;
}

.arrow-default {
  color: #9ca3af; /* kulrang */
  transform: rotate(0deg);
}

.arrow-asc {
  color: #2563eb; /* ko‘k */
  transform: rotate(0deg);
}

.arrow-desc {
  color: #2563eb; /* ko‘k */
  transform: rotate(180deg);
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
