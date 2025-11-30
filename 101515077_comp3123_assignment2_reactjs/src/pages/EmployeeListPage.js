import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableHead, TableRow,
  Button, Box, Typography, TextField, MenuItem, Stack, Avatar
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  getEmployees,
  deleteEmployee,
  searchEmployees
} from '../api/employeeApi';

const EmployeeListPage = () => {
  const [employees, setEmployees] = useState([]);
  const [dept, setDept] = useState('');
  const [position, setPosition] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadEmployees = async () => {
    try {
      const { data } = await getEmployees();
      setEmployees(data.data || data.employees || []);
    } catch (err) {
      setError('Failed to load employees');
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await deleteEmployee(id);
      setEmployees((prev) => prev.filter((e) => e.employee_id !== id && e._id !== id));
    } catch (err) {
      alert('Delete failed');
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!dept && !position) {
      loadEmployees();
      return;
    }
    try {
      const { data } = await searchEmployees({
        department: dept || undefined,
        position: position || undefined,
      });
      setEmployees(data.data || data);
    } catch (err) {
      setError('Search failed');
    }
  };

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h5">Employees</Typography>
        <Button variant="contained" onClick={() => navigate('/employees/new')}>
          Add Employee
        </Button>
      </Stack>

      <Box component="form" onSubmit={handleSearch} mb={2}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            label="Department"
            value={dept}
            onChange={(e) => setDept(e.target.value)}
          />
          <TextField
            label="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
          />
          <Button type="submit" variant="outlined">
            Search
          </Button>
          <Button
            variant="text"
            onClick={() => {
              setDept('');
              setPosition('');
              loadEmployees();
            }}
          >
            Clear
          </Button>
        </Stack>
      </Box>

      {error && <Typography color="error" mb={2}>{error}</Typography>}

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Photo</TableCell>
            <TableCell>First Name</TableCell>
            <TableCell>Last Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Position</TableCell>
            <TableCell>Salary</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((emp) => {
            const id = emp.employee_id || emp._id;
            return (
              <TableRow key={id}>
                <TableCell>
                  {emp.profile_image_url && (
                    <Avatar
                      src={process.env.REACT_APP_API_BASE_URL.replace('/api/v1', '') + emp.profile_image_url}
                      alt={emp.first_name}
                    />
                  )}
                </TableCell>
                <TableCell>{emp.first_name}</TableCell>
                <TableCell>{emp.last_name}</TableCell>
                <TableCell>{emp.email}</TableCell>
                <TableCell>{emp.department}</TableCell>
                <TableCell>{emp.position}</TableCell>
                <TableCell>{emp.salary}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => navigate(`/employees/${id}`)}
                    >
                      View
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => navigate(`/employees/${id}/edit`)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      variant="outlined"
                      onClick={() => handleDelete(id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Box>
  );
};

export default EmployeeListPage;
