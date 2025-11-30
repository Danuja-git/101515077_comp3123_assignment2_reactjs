import React, { useEffect, useState } from 'react';
import { Box, Typography, Stack, Avatar, Button } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { getEmployeeById } from '../api/employeeApi';

const EmployeeDetailPage = () => {
  const { id } = useParams();
  const [emp, setEmp] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getEmployeeById(id)
      .then(({ data }) => setEmp(data.data || data))
      .catch(() => {});
  }, [id]);

  if (!emp) return <Typography>Loading...</Typography>;

  const base = process.env.REACT_APP_API_BASE_URL.replace('/api/v1', '');

  return (
    <Box maxWidth={600}>
      <Button sx={{ mb: 2 }} onClick={() => navigate('/employees')}>
        Back
      </Button>
      <Stack direction="row" spacing={2} alignItems="center" mb={2}>
        {emp.profile_image_url && (
          <Avatar
            src={base + emp.profile_image_url}
            alt={emp.first_name}
            sx={{ width: 80, height: 80 }}
          />
        )}
        <Typography variant="h5">
          {emp.first_name} {emp.last_name}
        </Typography>
      </Stack>

      <Typography><b>Email:</b> {emp.email}</Typography>
      <Typography><b>Department:</b> {emp.department}</Typography>
      <Typography><b>Position:</b> {emp.position}</Typography>
      <Typography><b>Salary:</b> {emp.salary}</Typography>
      <Typography><b>Date of Joining:</b> {emp.date_of_joining?.slice(0, 10)}</Typography>
    </Box>
  );
};

export default EmployeeDetailPage;
