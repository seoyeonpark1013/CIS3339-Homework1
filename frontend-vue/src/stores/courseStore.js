
import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_URL = ''

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([])
  const enrolledStudents = ref([])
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

  async function fetchCourses() {
    await run(async () => {
      courses.value = await request('/api/courses')
    })
  }

  async function addCourse(course) {
    await run(async () => {
      const data = await request('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(course)
      })

      courses.value = await request('/api/courses')
      message.value = data.message
    })
  }

  async function deleteCourse(id) {
    await run(async () => {
      const data = await request(`/api/courses/${id}`, {
        method: 'DELETE'
      })

      courses.value = await request('/api/courses')
      enrolledStudents.value = []
      message.value = data.message
    })
  }

  async function enrollStudent(studentId, courseId) {
    await run(async () => {
      const data = await request('/api/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, courseId })
      })

      enrolledStudents.value = await request(
        `/api/courses/${courseId}/students`
      )

      message.value = data.message
    })
  }

  async function fetchEnrolledStudents(courseId) {
    await run(async () => {
      enrolledStudents.value = []

      enrolledStudents.value = await request(
        `/api/courses/${courseId}/students`
      )
    })
  }

  return {
    courses,
    enrolledStudents,
    error,
    message,
    loading,
    fetchCourses,
    addCourse,
    deleteCourse,
    enrollStudent,
    fetchEnrolledStudents
  }
})
