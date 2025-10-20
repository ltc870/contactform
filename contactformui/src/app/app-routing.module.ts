import { provideRouter, Routes } from '@angular/router';
import { FormComponent } from './components/form/form.component';

const routes: Routes = [
  { path: '', component: FormComponent }
];

export const appRoutes = provideRouter(routes);
