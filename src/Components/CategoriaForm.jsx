import { useState } from 'react';
import api from '../services/api';

function CategoriaForm({ onCategoriaCriada }) {
    const [nome, setNome] = useState('');
    const [erro, setErro] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');
        try {
            await api.post('/categorias', { nome });
            setNome('');
            onCategoriaCriada();
        } catch (err) {
            setErro('Erro ao criar categoria. O nome pode já existir.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form-card">
            <h3>Nova Categoria</h3>
            <input
                type="text"
                placeholder="Nome da categoria"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
            />
            <button type="submit">Criar</button>
            {erro && <p className="erro">{erro}</p>}
        </form>
    );
}

export default CategoriaForm;