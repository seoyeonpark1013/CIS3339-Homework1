
import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_URL = ''

export const useStudentStore = defineStore('students', () => {
  const students = ref([])
  const error = ref('')
  const message = ref('')
  const loading = ref(false)

  async function request(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, options)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Request failed.')
    }

    return data
  }

  async function run(action) {
    loading.value = true
    error.value = ''
    message.value = ''

    try {
      await action()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function fetchStudents() {
    await run(async () => {
      students.value = await request('/api/students')
    })
  }

  async function searchStudent(name) {
    await run(async () => {
      students.value = []

      const student = await request('/find-student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      })

      students.value = [student]
    })
  }

  async function addStudent(student) {
    await run(async () => {
      const data = await request('/add-student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student)
      })

      students.value = await request('/api/students')
      message.value = data.message
    })
  }

  async function deleteStudent(id) {
    await run(async () => {
      const data = await request('/delete-student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      })

      students.value = await request('/api/students')
      message.value = data.message
    })
  }

  return {
    students,
    error,
    message,
    loading,
    fetchStudents,
    searchStudent,
    addStudent,
    deleteStudent
  }
})
