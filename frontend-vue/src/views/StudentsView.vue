
<script setup>
import { ref, onMounted } from 'vue'
import { useStudentStore } from '../stores/studentStore'
import BaseButton from '../components/BaseButton.vue'

const store = useStudentStore()

const searchName = ref('')

const newStudent = ref({
  name: '',
  id: '',
  phone: '',
  zip: ''
})

onMounted(() => {
  store.fetchStudents()
})

async function searchStudent() {
  if (!searchName.value.trim()) {
    await store.fetchStudents()
    return
  }

  await store.searchStudent(searchName.value)
}

async function addStudent() {
  await store.addStudent({ ...newStudent.value })

  if (!store.error) {
    newStudent.value = {
      name: '',
      id: '',
      phone: '',
      zip: ''
    }
  }
}

async function deleteStudent(id) {
  if (window.confirm('Are you sure you want to delete this student?')) {
    await store.deleteStudent(id)
  }
}
</script>

<template>
  <div>
    <h1>Search for a Student</h1>

    <form @submit.prevent="searchStudent">
      <label for="searchName">Student Name: </label>
      <input id="searchName" v-model="searchName" />
      <BaseButton type="submit" :disabled="store.loading">Search</BaseButton>
      <BaseButton type="button" @click="store.fetchStudents()" :disabled="store.loading">
        List All Students
      </BaseButton>
    </form>

    <h1>Add a Student</h1>

    <form @submit.prevent="addStudent">
      <div>
        <label for="name">Name: </label>
        <input id="name" v-model="newStudent.name" required />
      </div>

      <div>
        <label for="id">ID: </label>
        <input id="id" v-model="newStudent.id" required />
      </div>

      <div>
        <label for="phone">Phone: </label>
        <input id="phone" v-model="newStudent.phone" required />
      </div>

      <div>
        <label for="zip">Zip: </label>
        <input id="zip" v-model="newStudent.zip" required />
      </div>

      <BaseButton type="submit" :disabled="store.loading">
        Add Student
      </BaseButton>
    </form>

    <p v-if="store.loading">Loading...</p>
    <p v-if="store.error" class="error">{{ store.error }}</p>
    <p v-if="store.message" class="success">{{ store.message }}</p>

    <h2>Result:</h2>

    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>ID</th>
          <th>Phone</th>
          <th>Zip</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="student in store.students" :key="student._id">
          <td>{{ student.name }}</td>
          <td>{{ student.id }}</td>
          <td>{{ student.phone }}</td>
          <td>{{ student.zip }}</td>
          <td>
            <BaseButton
              @click="deleteStudent(student.id)"
              :disabled="store.loading"
            >
              Delete
            </BaseButton>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.error {
  color: red;
}

.success {
  color: green;
}

button {
  margin: 3px;
}

input {
  margin: 3px;
}

th,
td {
  padding: 5px;
}
</style>
