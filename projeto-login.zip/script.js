function abrirPaginaProduto(nome, preco, imagem, descricao){

    let novaPagina = window.open("", "_blank");
    
    novaPagina.document.write(`
    
    <!DOCTYPE html>
    
    <html lang="pt-BR">
    
    <head>
    
    <meta charset="UTF-8">
    
    <title>${nome} • IVONE</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet">
    
    <style>
    
    *{
    margin:0;
    padding:0;
    box-sizing:border-box;
    }
    
    body{
    font-family:'Montserrat',sans-serif;
    /* SEM BRANCO: Degradê suave seguindo a paleta de cremes e beges aquecidos */
    background: linear-gradient(to bottom, #f3e5c8, #eedeb9, #f3e5c8);
    padding:60px;
    color:#5c4714; /* Marrom-ouro profundo para leitura perfeita */
    }
    
    .pagina-produto{
    max-width:1300px;
    margin:auto;
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:60px;
    background: #eddcb8; /* Fundo baunilha aquecido no lugar do linho cinzento */
    padding:45px;
    border-radius:40px;
    box-shadow:0 15px 50px rgba(201, 158, 26, 0.25);
    border:3px solid #e5b22d; /* Moldura em Ouro Imperial */
    }
    
    .imagem-produto img{
    width:100%;
    height:750px;
    object-fit:cover;
    border-radius:30px;
    border: 2px solid #c9961a; /* Ajustado tom da borda da foto */
    }
    
    .info h1{
    font-family:'Cormorant Garamond',serif;
    font-size:75px;
    color:#6e551c; /* Tom mais denso para casar com o fundo claro */
    margin-bottom:20px;
    text-shadow: 0px 2px 8px rgba(229, 178, 45, 0.2);
    }
    
    .info p{
    line-height:2;
    color:#614d1f;
    font-size:16px;
    margin-bottom:30px;
    font-weight: 500;
    }
    
    .preco{
    font-size:45px;
    font-weight:700;
    color:#c9961a; /* Valor destacado em ouro puro */
    margin-bottom:30px;
    text-shadow: 1px 1px 2px rgba(255, 238, 196, 0.5);
    }
    
    .cupom{
    padding:16px;
    background:#eedeb9; /* Tom interno do cupom harmonizado */
    border:2px solid #e5b22d; 
    border-radius:20px;
    margin-bottom:35px;
    color:#946c10;
    font-weight:700;
    letter-spacing:1px;
    box-shadow: 0 4px 15px rgba(201, 158, 26, 0.1);
    }
    
    button{
    padding:18px 45px;
    border: 2px solid #e5b22d;
    background:linear-gradient(135deg, #fcd366, #c9961a);
    color:#44330b; /* Texto escuro para contraste suave */
    font-weight:700;
    font-size:14px;
    letter-spacing:2px;
    border-radius:50px;
    cursor:pointer;
    transition:0.4s;
    box-shadow: 0 8px 25px rgba(201, 150, 26, 0.3);
    }
    
    button:hover{
    transform:translateY(-5px);
    background:linear-gradient(135deg, #ffe08a, #e5a913);
    color:#332403; /* SEM BRANCO: Mantém o marrom escuro no hover para legibilidade */
    border-color: #f7ce53;
    box-shadow: 0 15px 35px rgba(229, 169, 19, 0.5), 0 0 20px rgba(247, 206, 83, 0.4);
    }
    
    /* Responsivo para manter a elegância em telas menores */
    @media(max-width: 992px) {
        body { padding: 20px; }
        .pagina-produto { grid-template-columns: 1fr; gap: 40px; padding: 25px; }
        .imagem-produto img { height: 450px; }
        .info h1 { font-size: 50px; }
    }
    
    </style>
    
    </head>
    
    <body>
    
    <div class="pagina-produto">
    
    <div class="imagem-produto">
    
    <img src="${imagem}">
    
    </div>
    
    <div class="info">
    
    <h1>${nome}</h1>
    
    <p>
    ${descricao}
    </p>
    
    <div class="preco">
    ${preco}
    </div>
    
    <div class="cupom">
    ✨ CUPOM PREMIUM10 • GANHE 10% OFF
    </div>
    
    <a target="_blank"
    href="https://wa.me/5511994334022?text=${encodeURIComponent(`Olá! Estou interessada em comprar o produto ${nome} no valor de ${preco}.`) }">
    
    <button>
    COMPRAR PELO WHATSAPP
    </button>
    
    </a>
    
    </div>
    
    </div>
    
    </body>
    
    </html>
    
    `);
    
}