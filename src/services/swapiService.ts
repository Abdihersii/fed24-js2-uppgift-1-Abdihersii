// src/services/swapiService.ts
import axios from 'axios';
import type { PersonListItem, PersonDetails } from '../types/people';
import type { FilmListItem, FilmDetails } from '../types/film';

const BASE_URL = 'https://swapi.thehiveresistance.com/api';

// Generisk typ för listor
interface SwapiListResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// Hämta lista med personer
export async function getPeople(url = `${BASE_URL}/people/`) {
  const res = await axios.get<SwapiListResponse<PersonListItem>>(url);
  return res.data;
}

// Hämta en enskild person
export async function getPerson(id: string) {
  const res = await axios.get<PersonDetails>(`${BASE_URL}/people/${id}/`);
  return res.data;
}

// Hämta lista med filmer
export async function getFilms(url = `${BASE_URL}/films/`) {
  const res = await axios.get<SwapiListResponse<FilmListItem>>(url);
  return res.data;
}

// Hämta en enskild film
export async function getFilm(id: string) {
  const res = await axios.get<FilmDetails>(`${BASE_URL}/films/${id}/`);
  return res.data;
}