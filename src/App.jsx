import { useState, useEffect } from 'react';
import api from './services/api';
import CategoriaForm from './components/CategoriaForm';
import ProdutoForm from './components/ProdutoForm';
import ProdutoList from './components/ProdutoList';
import MovimentacaoForm from './components/MovimentacaoForm';
import './App.css';

function App() {
  const [categorias, setCategorias] = useState([]);
  const [produtos, setProdutos] = useState([]);

  const carregarCategorias = async () => {
    const response = await api.get('/categorias');
    setCategorias(response.data);
  };

  const carregarProdutos = async () => {
    const response = await api.get('/produtos');
    setProdutos(response.data);
  };

  useEffect(() => {
    carregarCategorias();
    carregarProdutos();
  }, []);

  return (
      <div className="app">
        <h1> Controle de Estoque</h1>

        <div className="grid">
          <CategoriaForm onCategoriaCriada={carregarCategorias} />
          <ProdutoForm categorias={categorias} onProdutoCriado={carregarProdutos} />
          <MovimentacaoForm produtos={produtos} onMovimentacaoRegistrada={carregarProdutos} />
        </div>

        <ProdutoList produtos={produtos} />
      </div>
  );
}

export default App;