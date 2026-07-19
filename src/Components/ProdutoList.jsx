function ProdutoList({ produtos }) {
    return (
        <div className="lista-card">
            <h3>Produtos em Estoque</h3>
            {produtos.length === 0 ? (
                <p>Nenhum produto cadastrado ainda.</p>
            ) : (
                <table>
                    <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Categoria</th>
                        <th>Preço</th>
                        <th>Estoque</th>
                    </tr>
                    </thead>
                    <tbody>
                    {produtos.map((produto) => (
                        <tr key={produto.id}>
                            <td>{produto.nome}</td>
                            <td>{produto.categoria?.nome || '-'}</td>
                            <td>R$ {produto.preco.toFixed(2)}</td>
                            <td className={produto.quantidadeAtual < 10 ? 'estoque-baixo' : ''}>
                                {produto.quantidadeAtual}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ProdutoList;