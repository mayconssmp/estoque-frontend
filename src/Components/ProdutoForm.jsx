import { useState } from 'react';
import api from '../services/api';

function ProdutoForm({ categorias, onProdutoCriado }) {
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [categoriaId, setCategoriaId] = useState('');
    const [erro, setErro] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');
        try {
            await api.post('/produtos', {
                nome,
                preco: parseFloat(preco),
                quantidadeAtual: 0,
                categoria: { id: parseInt(categoriaId) },
            });
            setNome('');
            setPreco('');
            setCategoriaId('');
            onProdutoCriado();
        } catch (err) {
            setErro('Erro ao criar produto. Confira os campos.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form-card">
            <h3>Novo Produto</h3>
            <input
                type="text"
                placeholder="Nome do produto"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
            />
            <input
                type="number"
                step="0.01"
                placeholder="Preço"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                required
            />
            <select
                value={categoriaId}
                onChange={(e) => setCategoriaId(e.target.value)}
                required
            >
                <option value="">Selecione a categoria</option>
                {categorias.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                        {cat.nome}
                    </option>
                ))}
            </select>
            <button type="submit">Criar</button>
            {erro && <p className="erro">{erro}</p>}
        </form>
    );
}

export default ProdutoForm;