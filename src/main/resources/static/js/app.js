Vue.createApp({
    data() {
        return {
            activeTab: 'store',
            games: [],
            players: [],
            developers: [],
            purchases: [],

            searchQuery: '',
            selectedGenre: 'All',
            showAddGameForm: false,

            newDeveloper: { name: '', country: '' },
            newPlayer: { name: '', email: '', balance: 0 },
            newGame: { title: '', price: '', genre: '' },
            topUpAmount: 100,

            selectedDeveloperId: null,
            selectedPlayerId: null,

            toasts: [],
            nextToastId: 1
        };
    },

    computed: {
        selectedPlayer() {
            return this.players.find(p => p.id === this.selectedPlayerId) || null;
        },

        genres() {
            const set = new Set(
                this.games
                    .map(g => (g.genre || '').trim())
                    .filter(Boolean)
            );
            return ['All', ...Array.from(set).sort()];
        },

        filteredGames() {
            const q = this.searchQuery.trim().toLowerCase();
            return this.games.filter(g => {
                const matchesGenre =
                    this.selectedGenre === 'All' ||
                    (g.genre || '').trim() === this.selectedGenre;
                const matchesQuery =
                    !q ||
                    (g.title || '').toLowerCase().includes(q) ||
                    (g.genre || '').toLowerCase().includes(q) ||
                    (g.developer && (g.developer.name || '').toLowerCase().includes(q));
                return matchesGenre && matchesQuery;
            });
        },

        libraryTotalValue() {
            return this.purchases.reduce((sum, p) => sum + (p.game ? Number(p.game.price) || 0 : 0), 0);
        },

        totalPlaytime() {
            return this.purchases.reduce((sum, p) => sum + (Number(p.hoursPlayed) || 0), 0);
        }
    },

    mounted() {
        this.loadGames();
        this.loadPlayers();
        this.loadDevelopers();
    },

    methods: {
        showToast(message, type = 'info') {
            const id = this.nextToastId++;
            this.toasts.push({ id, message, type });
            setTimeout(() => {
                this.dismissToast(id);
            }, 3200);
        },

        dismissToast(id) {
            this.toasts = this.toasts.filter(t => t.id !== id);
        },

        isOwned(gameId) {
            return this.purchases.some(p => p.game && p.game.id === gameId);
        },

        formatPrice(price) {
            const num = Number(price) || 0;
            if (num === 0) return 'Free';
            return '$' + num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
        },

        formatMoney(amount) {
            const num = Number(amount) || 0;
            return '$' + num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
        },

        getInitials(text) {
            if (!text) return '?';
            return text
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map(w => w[0].toUpperCase())
                .join('');
        },

        getToneClass(game) {
            const seed = (game.id || 0) + (game.genre ? game.genre.length : 0);
            return 'tone-' + (Math.abs(seed) % 6);
        },

        getDeveloperGameCount(developerId) {
            return this.games.filter(g => g.developer && g.developer.id === developerId).length;
        },

        selectPlayer(playerId) {
            this.selectedPlayerId = playerId;
            this.loadLibrary();
            const player = this.players.find(p => p.id === playerId);
            if (player) {
                this.showToast(`Active player: ${player.name}`, 'info');
            }
        },

        async loadGames() {
            try {
                const res = await fetch('/api/games');
                if (!res.ok) throw new Error();
                this.games = await res.json();
            } catch {
                this.showToast('Failed to load games.', 'error');
            }
        },

        async loadPlayers() {
            try {
                const res = await fetch('/api/players');
                if (!res.ok) throw new Error();
                this.players = await res.json();
            } catch {
                this.showToast('Failed to load players.', 'error');
            }
        },

        async loadDevelopers() {
            try {
                const res = await fetch('/api/developers');
                if (!res.ok) throw new Error();
                this.developers = await res.json();
            } catch {
                this.showToast('Failed to load developers.', 'error');
            }
        },

        async loadLibrary() {
            if (!this.selectedPlayerId) {
                this.purchases = [];
                return;
            }
            try {
                const res = await fetch('/api/players/' + this.selectedPlayerId + '/purchases');
                if (!res.ok) throw new Error();
                this.purchases = await res.json();
            } catch {
                this.showToast('Failed to load player library.', 'error');
            }
        },

        async addDeveloper() {
            if (!this.newDeveloper.name.trim() || !this.newDeveloper.country.trim()) {
                this.showToast('Please fill in developer name and country.', 'warning');
                return;
            }
            try {
                const res = await fetch('/api/developers', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: this.newDeveloper.name.trim(),
                        country: this.newDeveloper.country.trim()
                    })
                });
                if (!res.ok) throw new Error();
                this.showToast(`Developer "${this.newDeveloper.name.trim()}" added.`, 'success');
                this.newDeveloper = { name: '', country: '' };
                await this.loadDevelopers();
            } catch {
                this.showToast('Could not add developer.', 'error');
            }
        },

        async addPlayer() {
            if (!this.newPlayer.name.trim() || !this.newPlayer.email.trim()) {
                this.showToast('Please fill in player name and email.', 'warning');
                return;
            }
            const startingBalance = Math.max(0, Number(this.newPlayer.balance) || 0);
            try {
                const res = await fetch('/api/players', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: this.newPlayer.name.trim(),
                        email: this.newPlayer.email.trim(),
                        balance: startingBalance
                    })
                });
                if (!res.ok) throw new Error();
                this.showToast(`Player "${this.newPlayer.name.trim()}" added.`, 'success');
                this.newPlayer = { name: '', email: '', balance: 0 };
                await this.loadPlayers();
            } catch {
                this.showToast('Could not add player.', 'error');
            }
        },

        async addBalance(amount) {
            const val = Number(amount);
            if (!this.selectedPlayerId) {
                this.showToast('Please select a player first.', 'warning');
                return;
            }
            if (!val || val <= 0) {
                this.showToast('Enter a valid amount greater than 0.', 'warning');
                return;
            }
            try {
                const res = await fetch('/api/players/' + this.selectedPlayerId + '/balance?amount=' + encodeURIComponent(val), {
                    method: 'POST'
                });
                if (!res.ok) throw new Error();
                this.showToast(`Added ${this.formatMoney(val)} to wallet!`, 'success');
                await this.loadPlayers();
            } catch {
                this.showToast('Could not add funds.', 'error');
            }
        },

        async addGame() {
            if (!this.selectedDeveloperId) {
                this.showToast('Please select a developer first.', 'warning');
                return;
            }
            if (!this.newGame.title.trim() || !this.newGame.genre.trim() || this.newGame.price === '' || this.newGame.price < 0) {
                this.showToast('Please fill in title, genre, and a valid price.', 'warning');
                return;
            }
            try {
                const res = await fetch('/api/games/' + this.selectedDeveloperId, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        title: this.newGame.title.trim(),
                        genre: this.newGame.genre.trim(),
                        price: Number(this.newGame.price)
                    })
                });
                if (!res.ok) throw new Error();
                this.showToast(`"${this.newGame.title.trim()}" added to the store.`, 'success');
                this.newGame = { title: '', price: '', genre: '' };
                this.showAddGameForm = false;
                await this.loadGames();
            } catch {
                this.showToast('Could not add game.', 'error');
            }
        },

        async buyGame(game) {
            if (!this.selectedPlayerId) {
                this.showToast('Select a player from the top bar to buy games.', 'warning');
                return;
            }
            try {
                const res = await fetch('/api/players/' + this.selectedPlayerId + '/games/' + game.id, {
                    method: 'POST'
                });
                if (res.status === 400) {
                    this.showToast('Insufficient balance! Add funds in Library.', 'warning');
                    return;
                }
                if (!res.ok) throw new Error();
                this.showToast(`Purchased "${game.title}"!`, 'success');
                await Promise.all([this.loadLibrary(), this.loadPlayers()]);
            } catch {
                this.showToast('Purchase failed.', 'error');
            }
        },

        async playGame(purchase) {
            if (!this.selectedPlayerId || !purchase.game) return;
            try {
                const res = await fetch('/api/players/' + this.selectedPlayerId + '/games/' + purchase.game.id + '/play?hours=1', {
                    method: 'POST'
                });
                if (!res.ok) throw new Error();
                const updated = await res.json();
                purchase.hoursPlayed = updated.hoursPlayed;
                this.showToast(`Played "${purchase.game.title}" (+1h → ${updated.hoursPlayed}h total)`, 'success');
            } catch {
                this.showToast('Could not update playtime.', 'error');
            }
        },

        async refundGame(game) {
            if (!this.selectedPlayerId) {
                this.showToast('Please select a player first.', 'warning');
                return;
            }
            try {
                const res = await fetch('/api/players/' + this.selectedPlayerId + '/games/' + game.id, {
                    method: 'DELETE'
                });
                if (!res.ok) throw new Error();
                this.showToast(`Refunded "${game.title}" (+${this.formatMoney(game.price)}).`, 'warning');
                await Promise.all([this.loadLibrary(), this.loadPlayers()]);
            } catch {
                this.showToast('Refund failed.', 'error');
            }
        },

        async deleteGame(game) {
            try {
                const res = await fetch('/api/games/' + game.id, {
                    method: 'DELETE'
                });
                if (!res.ok) throw new Error();
                this.showToast(`Deleted "${game.title}" from store.`, 'warning');
                await Promise.all([this.loadGames(), this.loadLibrary()]);
            } catch {
                this.showToast('Could not delete game.', 'error');
            }
        },

        async deletePlayer(player) {
            try {
                const res = await fetch('/api/players/' + player.id, {
                    method: 'DELETE'
                });
                if (!res.ok) throw new Error();
                if (this.selectedPlayerId === player.id) {
                    this.selectedPlayerId = null;
                    this.purchases = [];
                }
                this.showToast(`Deleted player "${player.name}".`, 'warning');
                await this.loadPlayers();
            } catch {
                this.showToast('Could not delete player.', 'error');
            }
        },

        async deleteDeveloper(developer) {
            try {
                const res = await fetch('/api/developers/' + developer.id, {
                    method: 'DELETE'
                });
                if (!res.ok) throw new Error();
                if (this.selectedDeveloperId === developer.id) {
                    this.selectedDeveloperId = null;
                }
                this.showToast(`Deleted developer "${developer.name}" and their games.`, 'warning');
                await Promise.all([this.loadDevelopers(), this.loadGames(), this.loadLibrary()]);
            } catch {
                this.showToast('Could not delete developer.', 'error');
            }
        }
    }
}).mount('#app');
