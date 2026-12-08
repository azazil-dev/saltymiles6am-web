export interface GalleryItem {
	id: string;
	src?: string;
	alt: string;
	caption: string;
	credit?: string;
	aspect?: 'portrait' | 'landscape' | 'square';
}

export const galleryItems: GalleryItem[] = [
	{
		id: 'gal-1',
		alt: 'saltymiles6am runners during the 6AM session',
		caption: '06:00 WIB · FIRST JUMP',
		credit: 'saltymiles6am archive',
		aspect: 'portrait'
	},
	{
		id: 'gal-2',
		alt: 'Pre-run warmup with the crew',
		caption: 'WARMUP · NO EGO JUST SWEAT',
		credit: 'saltymiles6am archive',
		aspect: 'square'
	},
	{
		id: 'gal-3',
		alt: 'Climbing hills and chasing morning elevation',
		caption: 'CHASING ELEVATION · +120M',
		credit: 'saltymiles6am archive',
		aspect: 'landscape'
	},
	{
		id: 'gal-4',
		alt: 'Post-run cooldown and coffee',
		caption: 'POST-RUN · SALTY & HYDRATED',
		credit: 'saltymiles6am archive',
		aspect: 'square'
	},
	{
		id: 'gal-5',
		alt: 'Runner silhouettes under dawn flash',
		caption: 'DAWN FLASH · RAVE ENERGY',
		credit: 'saltymiles6am archive',
		aspect: 'portrait'
	},
	{
		id: 'gal-6',
		alt: 'saltymiles6am community group photo',
		caption: 'AMPHIBIA ON THE MOVE',
		credit: 'saltymiles6am archive',
		aspect: 'landscape'
	}
];
