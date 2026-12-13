import { Component, Input, OnChanges } from '@angular/core';
import { Color, ScaleType } from '@swimlane/ngx-charts';
import { SweepResponse } from '../form.service';

@Component({
  selector: 'app-plot',
  templateUrl: './plot.component.html',
  styleUrls: ['./plot.component.css']
})
export class PlotComponent implements OnChanges {
  @Input() sweep!: SweepResponse;
  @Input() parameter = '';
  @Input() unit = '';

  data: { name: string; series: { name: number; value: number }[] }[] = [];
  yLabel = '';
  colorScheme: Color = { name: 'one', selectable: false, group: ScaleType.Ordinal, domain: ['#1565c0'] };

  ngOnChanges() {
    const values = this.sweep.points.map(p => p.outputs[this.parameter]);
    const max = Math.max(...values.map(Math.abs));
    let factor = 1;
    let prefix = '';
    if (!['dB', 'deg', 'V2/Hz'].includes(this.unit)) {
      const table: [number, string][] = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
      [factor, prefix] = table.find(([f]) => max >= f) ?? [1, ''];
    } else if (this.unit === 'V2/Hz') {
      factor = Math.pow(10, Math.floor(Math.log10(max)));
      prefix = `×${factor.toExponential(0)} `;
    }
    this.yLabel = `${this.parameter} (${prefix}${this.unit})`;
    this.data = [{
      name: this.parameter,
      series: this.sweep.points.map(p => ({
        name: p.inputs[this.sweep.variable],
        value: p.outputs[this.parameter] / factor
      }))
    }];
  }
}
