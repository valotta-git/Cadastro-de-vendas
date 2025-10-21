document.querySelector('#finalizarCompra').addEventListener('submit', function (e) {

    e.preventDefault();

    const tbody = document.querySelector('#dadosCompra')

    const nome = document.querySelector('#NomeCliente')
    const email = document.querySelector('#email')
    const tipoCliente = document.querySelector('#tipoCliente')
    const produtoApple = document.querySelector('#produtoApple')
    const numParcelas = document.querySelector('#numParcelas')


    if (tipoCliente.value === '0') {
        alert('Por favor, selecione o tipo de cliente.')
        tipoCliente.focus()
        return
    } else if (produtoApple.value === '0') {
        alert('Por favor, selecione um produto.')
        produtoApple.focus()
        return
    } else if (numParcelas.value === '0') {
        alert('Por favor, selecione o número de parcelas.')
        numParcelas.focus()
        return
    }

    const nomeProduto = produtoApple.options[produtoApple.selectedIndex].text.split('—')[0].trim()

    const precoOriginal = parseFloat(produtoApple.value)

    let descontoPercentual = 0;
    switch (tipoCliente.value) {
        case 'cliente A':
            descontoPercentual = 5;
            break;
        case 'cliente B':
            descontoPercentual = 15;
            break;
        case 'cliente C':
            descontoPercentual = 20;
            break;
    }

    const valorDesconto = precoOriginal * (descontoPercentual / 100);
    const valorFinal = precoOriginal - valorDesconto;
    const parcelas = parseInt(numParcelas.value);
    const valorParcelado = valorFinal / parcelas;

    const tr = document.createElement('tr')

    const campos = [
        nome.value,
        email.value,
        tipoCliente.options[tipoCliente.selectedIndex].text,
        nomeProduto,
        parcelas,
        `R$ ${precoOriginal.toFixed(2).replace('.', ',')}`,
        `R$ ${valorDesconto.toFixed(2).replace('.', ',')}`,
        `R$ ${valorFinal.toFixed(2).replace('.', ',')}`,
        `${parcelas}x R$ ${valorParcelado.toFixed(2).replace('.', ',')}`
    ]


    campos.forEach(campo => {
        
        const td = document.createElement('td');

     
        td.textContent = campo;

      
        tr.append(td);
    });

    tbody.prepend(tr);

    this.reset();

    const dataAtual = new Date();
    console.log(dataAtual);
    document.querySelector('#dataAtualizacao').textContent = '';
    document.querySelector('#dataAtualizacao').textContent =
        `Dados atualizados em ${dataAtual.toLocaleDateString()} - 
    ${dataAtual.toLocaleTimeString()}`;


}) 