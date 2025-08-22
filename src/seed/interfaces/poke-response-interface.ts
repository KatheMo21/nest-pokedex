import * as request from 'supertest';
export interface PokeResponse {
    name: string;
    next: string;
    previus: string;
    results: Result[];
}

export interface Result {
    name: string;
    url: string;
}
