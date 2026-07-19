import { useState } from 'react';
import api from '../services/api';

function MovimentacaoForm({ produtos, onMovimentacaoRegistrada }) {
    const [produtoId, setProdutoId] = useState('');
    const [tipo, setTipo] = useState('ENTRADA');
    const [quantidade, setQuantidade] = useState('');
    const [erro, setErro] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');
        try {
            await api.post('/movimentacoes', {
                produto: { id: parseInt(produtoId) },
                tipo,
                quantidade: parseInt(quantidade),
            });
            setProdutoId('');
            setQuantidade('');
            onMovimentacaoRegistrada();
        } catch (err) {
            setErro(err.response?.data?.message || 'Erro ao registrar movimentação.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form-card">
            <h3>Registrar Movimentação</h3>
            <select
                value={produtoId}
                onChange={(e) => setProdutoId(e.target.value)}
                required
            >
                <option value="">Selecione o produto</option>
                {produtos.map((prod) => (
                    <option key={prod.id} value={prod.id}>
                        {prod.nome} (estoque: {prod.quantidadeAtual})
                    </option>
                ))}
            </select>
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                <option value="ENTRADA">Entrada</option>
                <option value="SAIDA">Saída</option>
            </select>
            <input
                type="number"
                placeholder="Quantidade"
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
                required
            />
            <button type="submit">Registrar</button>
            {erro && <p className="erro">{erro}</p>}
        </form>
    );
}

export default MovimentacaoForm;