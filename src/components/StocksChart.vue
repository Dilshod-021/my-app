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
  name: 'StocksChart',
  components: { BarChart: Bar },
  props: {
    stocks: { type: Array, required: true }
  },
  setup(props) {
    const chartData = computed(() => ({
      labels: props.stocks.map(item => item.title),
      datasets: [
        {
          label: 'Stock Quantity',
          backgroundColor: '#42A5F5',
          data: props.stocks.map(item => item.stock)
        }
      ]
    }))

    const chartOptions = {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Stocks Chart' }
      }
    }

    return { chartData, chartOptions }
  }
})
</script>
