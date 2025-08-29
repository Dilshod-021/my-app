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
  name: 'SalesChart',
  components: { BarChart: Bar },
  props: {
    sales: { type: Array, required: true }
  },
  setup(props) {
    const chartData = computed(() => ({
      labels: props.sales.map(item => item.title),
      datasets: [
        {
          label: 'Sales Value ($)',
          backgroundColor: '#EF5350',
          data: props.sales.map(item => item.price * item.stock)
        }
      ]
    }))

    const chartOptions = {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Sales Chart' }
      }
    }

    return { chartData, chartOptions }
  }
})
</script>
