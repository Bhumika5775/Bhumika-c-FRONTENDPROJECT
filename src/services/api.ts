import type { Patient } from '../types/patient';

const API_BASE_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const API_USERNAME = 'coalition';
const API_PASSWORD = 'skills-test';

const getAuthHeader = () => {
  const credentials = btoa(`${API_USERNAME}:${API_PASSWORD}`);
  return `Basic ${credentials}`;
};

export const fetchPatients = async (): Promise<Patient[]> => {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'GET',
      headers: {
        'Authorization': getAuthHeader(),
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Patient[] = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching patients:', error);
    throw error;
  }
};

export const fetchJessicaTaylor = async (): Promise<Patient | null> => {
  try {
    const patients = await fetchPatients();
    const jessica = patients.find(
      (patient) => patient.name === 'Jessica Taylor'
    );
    return jessica || null;
  } catch (error) {
    console.error('Error fetching Jessica Taylor:', error);
    throw error;
  }
};
