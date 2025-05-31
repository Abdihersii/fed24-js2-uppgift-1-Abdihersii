import axios from 'axios';

const BASE_URL = 'https://swapi.thehiveresistance.com/api';

export async function getPeople(url = `${BASE_URL}/people/`) {
  const res = await axios.get(url);
  return res.data;
}

export async function getPerson(id: string) {
  const res = await axios.get(`${BASE_URL}/people/${id}/`);
  return res.data;
}

export async function getFilms(url = `${BASE_URL}/films/`) {
  const res = await axios.get(url);
  return res.data;
}

export async function getFilm(id: string) {
  const res = await axios.get(`${BASE_URL}/films/${id}/`);
  return res.data;
}