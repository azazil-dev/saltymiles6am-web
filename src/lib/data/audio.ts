export interface AudioTrack {
	title: string;
	src: string;
}

export const audioTracks: AudioTrack[] = [
	{
		title: 'Otro Mundo',
		src: encodeURI('/audio/Otro Mundo.mp3')
	},
	{
		title: 'Polygonia - Vespula Pensylvanica',
		src: encodeURI('/audio/Polygonia - Vespula Pensylvanica [ARA009].mp3')
	},
	{
		title: 'Polygonia, Simon Popp - Honeydrop',
		src: encodeURI('/audio/Polygonia, Simon Popp - Honeydrop (Official Audio) [Squama].mp3')
	},
	{
		title: 'Tonal',
		src: encodeURI('/audio/Tonal.mp3')
	}
];
