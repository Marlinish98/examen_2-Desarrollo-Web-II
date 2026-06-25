'use client';
import { productoXmarca } from '@/app/servicios/api';
import React, { useState,useEffect } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
ChartJS.register(ArcElement, Tooltip, Legend);

export default function page() {

  const [chartData,setChartData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: 'Productos Por Marca',
        data: [] as number[],
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      }
    ]
  })


  useEffect(() => {
    productoXmarca()
    .then((data) => {

     
        let marcas = data.data.map((item: any) => item.brandCode);
        
        let cantidades = data.data.map((item: any) => parseInt(item.cantidadProductos));

        setChartData({
          labels: marcas, 
          datasets: [
            {
              label: 'Productos',
              data: cantidades,
              backgroundColor: [
                'rgba(255, 99, 132, 0.6)', 
                'rgba(54, 162, 235, 0.6)', 
                'rgba(255, 206, 86, 0.6)', 
              ] as any,
              borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
              ] as any,
              borderWidth: 2,
            
            }
          ]
        })
      })
  }, []);

  return (

    <div style={{ width: '400px', margin: '0 auto' }}> 
        <Pie data={chartData} />
    </div>
  )
}