export interface RunItem {
	id: string;
	title: string;
	day: string;
	time: string;
	meetingPoint: string;
	distance: string;
	pace: string;
	elevation: string;
	isThisWeek?: boolean;
	stravaRouteUrl?: string;
	notes?: string;
}

export const runs: RunItem[] = [
	{
		id: 'run-this-week',
		title: '6AM SALTY ELEVATION SESSION',
		day: 'Saturday / Sunday (Check IG Story)',
		time: '06:00 WIB',
		meetingPoint: 'Meeting point announced weekly',
		distance: '8–10 KM',
		pace: 'Social / Party Pace (6:30–7:30)',
		elevation: '+120m Elevation',
		isThisWeek: true,
		stravaRouteUrl: 'https://strava.app.link/U8f3px10f6b',
		notes: 'Bring your own hydration. Arrive 15 minutes before start.'
	},
	{
		id: 'run-midweek',
		title: 'MIDWEEK SHAKEOUT & STAIRS',
		day: 'Wednesday',
		time: '06:00 WIB',
		meetingPoint: 'City Center Area',
		distance: '5–6 KM',
		pace: 'Easy Pace',
		elevation: '+60m Elevation',
		isThisWeek: false
	}
];
