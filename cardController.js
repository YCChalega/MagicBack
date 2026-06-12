const Card = require('./cardModel');
const axios = require('axios');

exports.getAllCards = (req, res) => {
    const cards = Card.findAll();
    res.json(cards);
};

exports.getCardById = (req, res) => {
    const card = Card.findById(req.params.id);
    if (!card) return res.status(404).json({ error: 'Carta não encontrada' });
    res.json(card);
};

exports.createCard = async (req, res) => {
    let { name, type, manaCost, rarity, imageUrl } = req.body;

    // Validação de campos obrigatórios
    if (!name || !type || !manaCost || !rarity) {
        return res.status(400).json({ 
            error: 'Campos obrigatórios ausentes: name, type, manaCost e rarity são necessários.' 
        });
    }

    // Busca automática de imagem no Scryfall se não for fornecida
    if (!imageUrl) {
        try {
            const response = await axios.get(`${process.env.SCRYFALL_API_BASE_URL}/cards/named`, {
                params: { exact: name }
            });
            // Tenta pegar a imagem normal, ou cai para a string vazia
            imageUrl = response.data.image_uris?.normal || "";
        } catch (error) {
            // Tratamento de erro específico
            if (error.response && error.response.status === 404) {
                console.warn(`Aviso: Carta "${name}" não encontrada no Scryfall. Salvando sem imagem.`);
                imageUrl = "";
            } else {
                // Caso a API esteja fora do ar ou outro erro de rede
                console.error("Erro ao conectar com a API do Scryfall:", error.message);
                imageUrl = ""; 
            }
        }
    }

    const newCard = Card.create({ name, type, manaCost, rarity, imageUrl });
    res.status(201).json(newCard);
};

exports.updateCard = (req, res) => {
    const { name, type, manaCost, rarity, imageUrl } = req.body;

    const updatedCard = Card.update(req.params.id, { name, type, manaCost, rarity, imageUrl });
    
    if (!updatedCard) {
        return res.status(404).json({ error: 'Carta não encontrada para atualização' });
    }

    res.json(updatedCard);
};

exports.deleteCard = (req, res) => {
    const success = Card.delete(req.params.id);
    
    if (!success) {
        return res.status(404).json({ error: 'Carta não encontrada para exclusão' });
    }

    res.status(204).send(); // Sucesso sem conteúdo de retorno
};