import React, { useEffect, useState } from 'react';
import {
  Box, TextField, Button, Typography, Alert, Stack
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import {
  createEmployee,
  updateEmployee,
  getEmployeeById
} from '../api/employeeApi';

const initialState = {
  first_name: '',
  last_name: '',
  email: '',
  position: '',
  salary: '',
  date_of_joining: '',
  department: '',
};

const EmployeeFormPage = ({ mode }) => {
  const [form, setForm] = useState(initialState);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = mode === 'edit';

  useEffect(() => {
    if (isEdit && id) {
      getEmployeeById(id)
        .then(({ data }) => {
          const emp = data.data || data;
          setForm({
            first_name: emp.first_name,
            last_name: emp.last_name,
            email: emp.email,
            position: emp.position,
            salary: emp.salary,
            date_of_joining: emp.date_of_joining?.slice(0, 10),
            department: emp.department,
          });
        })
        .catch(() => setError('Failed to load employee'));
    }
  }, [id, isEdit]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    setFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // simple validations
    if (!form.first_name || !form.last_name || !form.email || !form.position
      || !form.salary || !form.date_of_joining || !form.department) {
      setError('All fields are required');
      return;
    }

    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => fd.append(key, value));
    if (file) fd.append('profile_image', file);

    try {
      if (isEdit) {
        await updateEmployee(id, fd);
      } else {
        await createEmployee(fd);
      }
      navigate('/employees');
    } catch (err) {
      const msg = err.response?.data?.message || 'Save failed';
      setError(msg);
    }
  };

  return (
    <Box maxWidth={600}>
      <Typography variant="h5" mb={2}>
        {isEdit ? 'Update Employee' : 'Add New Employee'}
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              label="First Name"
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              label="Last Name"
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
            />
          </Stack>
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              label="Position"
              name="position"
              value={form.position}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              label="Department"
              name="department"
              value={form.department}
              onChange={handleChange}
            />
          </Stack>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              label="Salary"
              name="salary"
              type="number"
              value={form.salary}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              label="Date of Joining"
              name="date_of_joining"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={form.date_of_joining}
              onChange={handleChange}
            />
          </Stack>

          <Button variant="outlined" component="label">
            {file ? file.name : 'Upload Profile Picture'}
            <input type="file" hidden onChange={handleFileChange} />
          </Button>

          <Button type="submit" variant="contained">
            {isEdit ? 'Update' : 'Create'}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default EmployeeFormPage;
