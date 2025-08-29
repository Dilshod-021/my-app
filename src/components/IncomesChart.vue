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
  name: 'IncomesChart',
  components: { BarChart: Bar },
  props: {
    incomes: { type: Array, required: true }
  },
  setup(props) {
    const chartData = computed(() => ({
      labels: props.incomes.map(item => `Cart #${item.id}`),
      datasets: [
        {
          label: 'Total Income ($)',
          backgroundColor: '#66BB6A',
          data: props.incomes.map(item => item.total)
        }
      ]
    }))

    const chartOptions = {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Incomes Chart' }
      }
    }

    return { chartData, chartOptions }
  }
})
</script>
