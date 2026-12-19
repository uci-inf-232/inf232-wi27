import { Routes } from '@angular/router';
import { Homepage } from './homepage/homepage';
import { Assignments } from './assignments/assignments';
import { Readings } from './readings/readings';
import { Calendar } from './calendar/calendar';

export const routes: Routes = [
    { path: '', component: Homepage},
	{ path: 'assignments', component: Assignments},
	{ path: 'readings', component: Readings},
	{ path: 'calendar', component: Calendar}
];
