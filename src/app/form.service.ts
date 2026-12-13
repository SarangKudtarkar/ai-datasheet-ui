import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const API = 'http://127.0.0.1:5000';

export type Variable = 'Vdd' | 'temperature' | 'wd';
export interface Inputs { corner: string; Vdd: number; temperature: number; wd: number; }
export type Outputs = Record<string, number>;
export interface PredictResponse { inputs: Inputs; outputs: Outputs; }
export interface SweepResponse { variable: Variable; points: PredictResponse[]; }
export interface Metadata { ranges: Record<Variable, [number, number]>; units: Record<string, string>; }

@Injectable({ providedIn: 'root' })
export class FormService {
  constructor(private http: HttpClient) { }

  metadata() {
    return this.http.get<Metadata>(`${API}/v1/metadata`);
  }

  predict(inputs: Inputs) {
    return this.http.post<PredictResponse>(`${API}/v1/predict`, inputs);
  }

  sweep(inputs: Inputs, variable: Variable, start: number, stop: number, step: number) {
    return this.http.post<SweepResponse>(`${API}/v1/sweep`, { ...inputs, variable, start, stop, step });
  }
}
