import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Paper } from '../paper/paper';
import moment from 'moment';

@Component({
  imports: [Paper],
  selector: 'app-calendar',
  styleUrl: './calendar.css',
  templateUrl: './calendar.html',
})
export class Calendar {
  calendar = signal([] as any[]);

  constructor(private http:HttpClient) {
  	this.http.get('calendar.json').subscribe(calendar => {
  		this.parseCalendar(calendar as {});
  	});
  }

  parseCalendar(calendar:any) {
  	const typeOrder = ["holiday", "absence", "project", "class", "officehours_daniel"]
	//Sort calendar events
	calendar['events'].sort((a:any, b:any) => {
		return moment(a.date).diff(moment(b.date));
	});
	let cal:any = [{'date_str': moment(calendar['events'][0].date).format("ddd MMM D"), "events":[]}];
	calendar['events'].forEach((event:any) => {
		var date_str = moment(event.date).format("ddd MMM D");
		if(date_str != cal[cal.length - 1].date_str) {
			cal.push({'date_str': date_str, "events":[]});
		}
		cal[cal.length - 1].events.push(event)
	});
	this.calendar.set(cal);
  }

  containsRequiredReadings(readings:any[]) {
  	return readings.some((reading) => !reading.optional);
  }

  containsOptionalReadings(readings:any[]) {
  	return readings.some((reading) => reading.optional);
  }
}
