'use client'

import { useEffect, useRef } from 'react'

export default function LaunchChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<unknown>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Dynamically import chart.js to avoid SSR issues
    import('chart.js').then((ChartModule) => {
      const {
        Chart,
        BarController,
        BarElement,
        CategoryScale,
        LinearScale,
        Tooltip,
        Legend,
      } = ChartModule

      Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

      const isMobile = window.innerWidth < 500

      const labels = isMobile
        ? ['E','F','M','A','My','Jn','Jl','Ag','S','O','N','D','E27','F27','M27','A27']
        : ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic','E27','F27','M27','A27']

      if (chartRef.current) {
        ;(chartRef.current as { destroy: () => void }).destroy()
      }

      chartRef.current = new Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Pre-launch',
              data: [8,8,7,9,0,0,0,0,0,0,0,0,0,5,7,9],
              backgroundColor: '#4DB8C4',
              stack: 'a',
              borderRadius: 3,
              borderSkipped: false,
            },
            {
              label: 'Kickstarter',
              data: [0,0,0,0,10,8,6,0,0,0,0,0,0,0,0,0],
              backgroundColor: '#FF5722',
              stack: 'a',
              borderRadius: 3,
              borderSkipped: false,
            },
            {
              label: 'Campaña activa',
              data: [0,0,0,2,5,7,9,9,10,8,4,2,0,0,3,7],
              backgroundColor: '#FF845C',
              stack: 'a',
              borderRadius: 3,
              borderSkipped: false,
            },
            {
              label: 'Ventas/retail',
              data: [0,0,0,0,0,0,0,4,8,10,7,6,5,4,6,9],
              backgroundColor: '#2A9BA6',
              stack: 'a',
              borderRadius: 3,
              borderSkipped: false,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(0,0,0,.85)',
              padding: 10,
              titleFont: { size: 12, weight: 'bold' },
              bodyFont: { size: 11 },
              borderColor: '#ddd',
              borderWidth: 1,
              cornerRadius: 6,
              callbacks: {
                label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y}/10`,
              },
            },
          },
          scales: {
            x: {
              stacked: true,
              ticks: {
                font: { size: isMobile ? 9 : 11 },
                autoSkip: false,
                maxRotation: 45,
                color: '#6b7280',
              },
              grid: { display: false },
            },
            y: { stacked: true, display: false, max: 26 },
          },
        },
      })
    })

    return () => {
      if (chartRef.current) {
        ;(chartRef.current as { destroy: () => void }).destroy()
      }
    }
  }, [])

  return (
    <div className="chart-wrap">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Cronograma de intensidad de campaña por mes 2026-2027"
      >
        Gráfico de barras de intensidad de lanzamiento mes a mes.
      </canvas>
    </div>
  )
}
