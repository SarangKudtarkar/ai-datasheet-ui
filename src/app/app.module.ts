import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientModule } from '@angular/common/http'; // Import HttpClient module
import { NgxChartsModule } from '@swimlane/ngx-charts';

import { AppComponent } from './app.component';
import { FormComponent } from './form/form.component';
import { FormService } from './form.service'; // Import FormService
import { PlotComponent } from './plot/plot.component';
import { ChatComponent } from './chat.component';


@NgModule({
  declarations: [
    AppComponent,
    FormComponent,
    PlotComponent,
    ChatComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    BrowserAnimationsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSliderModule,
    MatCardModule,
    MatButtonModule,
    HttpClientModule, // Add HttpClientModule to imports
    NgxChartsModule,

  ],
  providers: [FormService], // Provide FormService globally
  bootstrap: [AppComponent]
})
export class AppModule { }
