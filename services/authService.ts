import axios from 'axios';

const API_URL = 'https://openapi.nocodebackend.com';
const INSTANCE_ID = '54182_scraft_crm_database';
const API_TOKEN = '7c75216a2a9deb111680b64caeb3ad6af5d5fece5aee4fc06f5d0abd9d22';

export interface User {
  id?: number;
  name?: string;
  email: string;
  password?: string;
  created_at?: string;
}

export const authService = {
  async signUp(name: string, email: string, password: string) {
    try {
      const response = await axios.post(
        `${API_URL}/create/users?Instance=${INSTANCE_ID}`, 
        {
          name,
          email,
          password,
        },
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    }
  },

  async signIn(email: string, password: string) {
    try {
      // Hash the password before searching
      const msgBuffer = new TextEncoder().encode(password);
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashedPassword = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

      // Validate Credentials
      const response = await axios.post(
        `${API_URL}/search/users?Instance=${INSTANCE_ID}`, 
        {
          email,
          password: hashedPassword,
        },
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data && response.data.data && response.data.data.length > 0) {
        return response.data.data[0];
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  },
};
