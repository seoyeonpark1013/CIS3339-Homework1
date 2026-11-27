
<script setup>
import { ref, onMounted } from 'vue'
import { useCourseStore } from '../stores/courseStore'
import { useStudentStore } from '../stores/studentStore'
import BaseButton from '../components/BaseButton.vue'

const courseStore = useCourseStore()
const studentStore = useStudentStore()

const classId = ref('')
const className = ref('')
const selectedStudent = ref('')
const selectedCourse = ref('')
const rosterCourse = ref('')

onMounted(async () => {
  await courseStore.fetchCourses()
  await studentStore.fetchStudents()
})

async function addCourse() {
  await courseStore.addCourse({
    classId: classId.value.trim(),
    className: className.value.trim()
  })

  if (!courseStore.error) {
    classId.value = ''
    className.value = ''
  }
}

async function deleteCourse(course) {
  if (!confirm(`Delete ${course.classId}?`)) return

  await courseStore.deleteCourse(course._id)

  if (!courseStore.error) {
    if (selectedCourse.value === course._id) {
      selectedCourse.value = ''
    }

    rosterCourse.value = ''
  }
}

async function enrollStudent() {
  await courseStore.enrollStudent(
    selectedStudent.value,
    selectedCourse.value
  )

  if (!courseStore.error) {
    rosterCourse.value = selectedCourse.value
    selectedStudent.value = ''
    selectedCourse.value = ''
  }
}

async function showEnrolledStudents() {
  await courseStore.fetchEnrolledStudents(
    rosterCourse.value
  )
}
</script>

<template>
  <main>
    <h1>Course Management</h1>

    <p v-if="courseStore.loading" role="status">
      Loading...
    </p>

    <p v-if="courseStore.message"
       style="color: green"
       role="status">
      {{ courseStore.message }}
    </p>

    <p v-if="courseStore.error"
       style="color: red"
       role="alert">
      {{ courseStore.error }}
    </p>

    <h2>Add a Course</h2>

    <form @submit.prevent="addCourse">
      <div>
        <label for="classId">Course ID: </label>
        <input
          id="classId"
          v-model="classId"
          required
        />
      </div>

      <div>
        <label for="className">Course Name: </label>
        <input
          id="className"
          v-model="className"
          required
        />
      </div>

      <BaseButton type="submit" :disabled="courseStore.loading">
        Add Course
      </BaseButton>
    </form>

    <h2>Course List</h2>

    <p v-if="!courseStore.courses.length">
      No courses available.
    </p>

    <table v-else border="1" cellpadding="8">
      <thead>
        <tr>
          <th>Course ID</th>
          <th>Course Name</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="course in courseStore.courses"
          :key="course._id"
        >
          <td>{{ course.classId }}</td>
          <td>{{ course.className }}</td>
          <td>
            <BaseButton
              :disabled="courseStore.loading"
              @click="deleteCourse(course)"
            >
              Delete
            </BaseButton>
          </td>
        </tr>
      </tbody>
    </table>

    <hr />

    <h2>Enroll a Student</h2>

    <form @submit.prevent="enrollStudent">
      <div>
        <label for="student">Student: </label>

        <select
          id="student"
          v-model="selectedStudent"
          required
        >
          <option disabled value="">
            Select a student
          </option>

          <option
            v-for="student in studentStore.students"
            :key="student._id"
            :value="student._id"
          >
            {{ student.name }} ({{ student.id }})
          </option>
        </select>
      </div>

      <div>
        <label for="course">Course: </label>

        <select
          id="course"
          v-model="selectedCourse"
          required
        >
          <option disabled value="">
            Select a course
          </option>

          <option
            v-for="course in courseStore.courses"
            :key="course._id"
            :value="course._id"
          >
            {{ course.classId }} - {{ course.className }}
          </option>
        </select>
      </div>

      <BaseButton type="submit" :disabled="courseStore.loading">
        Enroll Student
      </BaseButton>
    </form>

    <hr />

    <h2>View Enrolled Students</h2>

    <form @submit.prevent="showEnrolledStudents">
      <label for="rosterCourse">Course: </label>

      <select
        id="rosterCourse"
        v-model="rosterCourse"
        required
        @change="courseStore.enrolledStudents = []"
      >
        <option disabled value="">
          Select a course
        </option>

        <option
          v-for="course in courseStore.courses"
          :key="course._id"
          :value="course._id"
        >
          {{ course.classId }} - {{ course.className }}
        </option>
      </select>

      <BaseButton type="submit" :disabled="courseStore.loading">
        Show Students
      </BaseButton>
    </form>

    <h3>Enrolled Students</h3>

    <p v-if="!courseStore.enrolledStudents.length">
      No students to display.
    </p>

    <table v-else border="1" cellpadding="8">
      <thead>
        <tr>
          <th>Name</th>
          <th>Student ID</th>
          <th>Phone</th>
          <th>Zip</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="student in courseStore.enrolledStudents"
          :key="student._id"
        >
          <td>{{ student.name }}</td>
          <td>{{ student.id }}</td>
          <td>{{ student.phone }}</td>
          <td>{{ student.zip }}</td>
        </tr>
      </tbody>
    </table>
  </main>
</template>

<style scoped>
form {
  margin-bottom: 20px;
}

form div {
  margin-bottom: 8px;
}

button {
  margin: 5px;
}

hr {
  margin: 25px 0;
}

table {
  border-collapse: collapse;
}

select {
  max-width: 100%;
}
</style>
