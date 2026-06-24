import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:5000';

export async function submitData(data) {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/bfhl`,
      { data },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  } catch (error) {
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error(
      error.message ||
        'Failed to submit data. Please check your connection.'
    );
  }
}
