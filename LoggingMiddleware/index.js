// index.js
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const TEST_SERVER_URL = process.env.TEST_SERVER_URL || 'http://localhost:4000/logs';

export const log = async (stack, level, pkg, message) => {
  try {
    const payload = { stack, level, package: pkg, message, timestamp: new Date() };
    await axios.post(TEST_SERVER_URL, payload);
    console.log('Log sent successfully:', payload);
  } catch (error) {
    console.error('Failed to send log:', error.message);
  }
};

export default log;
