<template>
  <div>
    <BarChart
      :chart-data="chartData"
      :chart-options="chartOptions"
    />
  </div>
</template>

<script>
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import { defineComponent, computed } from 'vue'
import { Bar } from 'vue-chartjs'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

export default defineComponent({
  name: 'OrdersChart',
  components: { BarChart: Bar },
  props: {
    orders: { type: Array, required: true }
  },
  setup(props) {
    const chartData = computed(() => ({
      labels: props.orders.map(item => `Order #${item.id}`),
      datasets: [
        {
          label: 'Total Items',
          backgroundColor: '#FFA726',
          data: props.orders.map(item => item.totalProducts)
        }
      ]
    }))

    const chartOptions = {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Orders Chart' }
      }
    }

    return { chartData, chartOptions }
  }
})
</script>
