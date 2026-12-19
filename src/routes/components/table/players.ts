export interface Player {
	id: number;
	name: string;
	club: string;
	born: number;
	rating: number | null;
	games: number;
	points: number;
}

const first = ['Alva', 'Bo', 'Clara', 'David', 'Elsa', 'Frans', 'Greta', 'Hugo', 'Iris', 'Johan'];
const last = ['Åberg', 'Öst', 'Lind', 'Ek', 'Ängström', 'Berg', 'Dahl'];
const clubs = ['Norra', 'Södra', 'Västra', 'Östra'];

/** Made-up players. Computed rather than random, so the server and the browser agree. */
export const players: Player[] = Array.from({ length: 48 }, (_, i) => ({
	id: i + 1,
	name: `${first[(i * 7) % 10]} ${last[(i * 3) % 7]}`,
	club: clubs[(i * 5) % 4],
	born: 1960 + ((i * 17) % 50),
	rating: i % 9 === 4 ? null : 2450 - i * 13 - ((i * 37) % 60),
	games: 5 + ((i * 11) % 20),
	points: 48 - i
}));
