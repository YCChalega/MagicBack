const { randomUUID } = require('crypto');

// Persistência em memória (Array)
let cards = [];

class Card {
    static findAll() {
        return cards;
    }

    static findById(id) {
        return cards.find(card => card.id === id);
    }

    static create(data) {
        const newCard = {
            id: randomUUID(), // Gera ID único automaticamente
            name: data.name,
            type: data.type,
            manaCost: data.manaCost,
            rarity: data.rarity,
            imageUrl: data.imageUrl || ""
        };
        cards.push(newCard);
        return newCard;
    }

    static update(id, data) {
        const index = cards.findIndex(card => card.id === id);
        if (index === -1) return null;
        
        cards[index] = { ...cards[index], ...data, imageUrl: data.imageUrl || "", id }; // Garante que o ID não mude e define fallback para imageUrl
        return cards[index];
    }

    static delete(id) {
        const initialLength = cards.length;
        cards = cards.filter(card => card.id !== id);
        return cards.length < initialLength;
    }
}

module.exports = Card;