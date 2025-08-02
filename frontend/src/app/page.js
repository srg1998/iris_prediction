'use client'
import { useState } from 'react'
import axios from 'axios'

export default function Home() {
  const [form, setForm] = useState({
    sepal_length: '',
    sepal_width: '',
    petal_length: '',
    petal_width: ''
  })
  const [prediction, setPrediction] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://127.0.0.1:5000/predict', {
        sepal_length: parseFloat(form.sepal_length),
        sepal_width: parseFloat(form.sepal_width),
        petal_length: parseFloat(form.petal_length),
        petal_width: parseFloat(form.petal_width)
      })
      setPrediction(res.data.class)
    } catch (err) {
      console.error(err)
      alert("Prediction failed")
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Iris Flower Predictor</h1>

        {['sepal_length', 'sepal_width', 'petal_length', 'petal_width'].map((field) => (
          <div key={field} className="mb-4">
            <label className="block mb-1 capitalize text-gray-700">{field.replace('_', ' ')}:</label>
            <input
              type="number"
              step="0.1"
              name={field}
              value={form[field]}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-2 rounded-md"
            />
          </div>
        ))}

        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
          Predict
        </button>

        {prediction !== null && (
          <p className="mt-4 text-center text-lg font-semibold">
            Predicted Class: {prediction}
          </p>
        )}
      </form>
    </main>
  )
}
