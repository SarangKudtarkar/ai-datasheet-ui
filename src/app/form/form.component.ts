import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormService, Inputs, PredictResponse, SweepResponse, Variable } from '../form.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit {
  corners = ['ss', 'tt', 'ff', 'sf', 'fs'];
  inputs: Inputs = { corner: 'tt', Vdd: 1.8, temperature: 25, wd: 4 };
  variables: { key: Variable; label: string; step: number }[] = [
    { key: 'temperature', label: 'Temperature (°C)', step: 5 },
    { key: 'Vdd', label: 'Vdd (V)', step: 0.02 },
    { key: 'wd', label: 'wd', step: 0.5 },
  ];
  ranges: Record<Variable, [number, number]> = { Vdd: [1.62, 1.98], temperature: [-40, 125], wd: [2, 14] };
  units: Record<string, string> = {};
  outputNames: string[] = [];

  variable: Variable = 'temperature';
  parameter = 'DC_Gain';
  result: PredictResponse | null = null;
  sweep: SweepResponse | null = null;
  error = '';

  constructor(private api: FormService) { }

  ngOnInit() {
    this.api.metadata().subscribe({
      next: m => {
        this.ranges = m.ranges;
        this.units = m.units;
        this.outputNames = Object.keys(m.units);
        this.run();
      },
      error: e => this.fail(e)
    });
  }

  /** Predict the selected point and sweep the chosen input across its trained range. */
  run() {
    this.error = '';
    const [start, stop] = this.ranges[this.variable];
    const step = this.variables.find(v => v.key === this.variable)!.step;
    this.api.predict(this.inputs).subscribe({ next: r => this.result = r, error: e => this.fail(e) });
    this.api.sweep(this.inputs, this.variable, start, stop, step)
      .subscribe({ next: s => this.sweep = s, error: e => this.fail(e) });
  }

  format(name: string, value: number): string {
    const unit = this.units[name];
    if (['dB', 'deg', 'V2/Hz'].includes(unit)) {
      return `${unit === 'V2/Hz' ? value.toExponential(3) : value.toFixed(2)} ${unit}`;
    }
    const prefixes: [number, string][] = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
    const [factor, prefix] = prefixes.find(([f]) => Math.abs(value) >= f) ?? [1, ''];
    return `${(value / factor).toPrecision(4)} ${prefix}${unit}`;
  }

  private fail(e: HttpErrorResponse) {
    this.result = null;
    this.sweep = null;
    this.error = e.status === 0
      ? 'Cannot reach the backend on port 5000. Is uvicorn running?'
      : `Request rejected (${e.status}): ${e.error?.detail?.[0]?.msg ?? e.message}`;
  }
}
