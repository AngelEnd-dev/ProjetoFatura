const express = require('express');
const cors = require('cors'); 
const faturas = require('./src/data/mockData.json'); //vai vim de dadosMOck

const app = express();
const PORT = 3000; //porta que vai estar rodando

app.use(cors());
app.use(express.json());

// Rota GET /
app.get('/', (req, res) => {
    const { customerCode, cpf } = req.query;

    // Validação'
    if (!customerCode && !cpf) {
        return res.status(400).json({ error: "É necessário informar o 'customerCode' ou o 'cpf' para a busca." });
    }

    // Filtragem | to criando a variável faturasFiltradas onde ele vai veriricar se corresponde em algm dado
    const faturasFiltradas = faturas.invoice.filter(fatura =>{
        return (customerCode && fatura.customerCode === customerCode) || 
               (cpf && fatura.cpf === cpf);
    });

    //Se não encontrar nada, retorna 404
    if (faturasFiltradas.length === 0) {
        return res.status(404).json({ message: "Nenhuma fatura foi encontrada para os dados informados." });
    }

    // Retorna as faturas encontradas
    return res.json(faturasFiltradas);
});

// RODANDO NA PORTA 3000
app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
