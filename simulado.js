// Uma indústria alimentícia, fabricante de vinhos, precisa de um sistema web (algoritmo + interface web)
// para calcular a capacidade volumétrica e o custo de fabricação de vinhos a partir do seu
// armazenamento em barris de vinho. Sabe-se que um barril de vinho é uma figura geométrica do tipo
// sólido de revolução de uma Elipse (Elipsóide), conforme mostra a figura a seguir. O fabricante precisa
// calcular o volume de vinho armazenado em barris para estimar o custo da produção de garrafas, que
// serão calculadas pelo volume de um cilindro (aproximadamente). Você ficou responsável por elaborar
// esta parte do sistema, que ajuda no dimensionamento da produção de vinho. Observe que são cálculos
// de custo separados, pois o armazenamento do barril tem um custo diferente do custo da garrafa, para
// armazenar o vinho.

// O custo do barril será calculado por metro cúbico de volume interno útil (R$/m³) e o volume da
// garrafa será calculado centímetro cúbico de volume útil (R$/m³).
// Volume do cilindro (cm³): Vc=π.r
// 2 . Hcil, onde: r = raio da base [cm], Hcil = altura do cilindro [cm]

// Volume do barril (m³): Vb = [(π . h) / 12] . (2.y
// 2 + z
// 2
// ), onde:
// h = altura[m], y = diâmetro maior [m] e z = diâmetro menor [m]
// O preço unitário do vinho em cm³ da garrafa é R$ 0.02 (dois centavos)
// Custo_garrafa (R$)=Vgarrafa (cm³) * preço_unitário (R$/cm³)
// Preço unitário do vinho no barril deve ser calculado sabendo que: 1 m³ = (100 cm)³ = 100 = 1.000.000
// 3
// cm³, logo: o preço é 1.000.000 * 0.02, ou seja, R$ 20.000,00 (vinte mil) para 1 m³ de barril.
// Custo_barrill (R$)=Vbarril (m³) * preço_vinho_no_barril_por_m³ (R$/m³





function volumeCilindro(PI,raio,hCil){
   
   return PI * raio * raio * hCil


}

function volumeBarril(H,Y,Z,PI){
    
    return ((PI * H) / 12) * ( 2 * (Y * Y) + (Z * Z))
}

function custoGarrafa(Vgarrafa,preco_unitario){
    return ((Vgarrafa) * (preco_unitario)) 
    
}

function custobarril(Vbarril,preco_unitario){
    return Vbarril * (preco_unitario * 100 **3)
    
}

let resposta  = document.getElementById('resposta')
function principal(){


    const PI = 3.14

    let raio = Number(document.getElementById('raio').value)
    
    let hCil = Number(document.getElementById('hCil').value)
    let H = Number(document.getElementById('H').value)
    let Y = Number(document.getElementById('Y').value)
    let Z = Number(document.getElementById('Z').value)
    const preco_unitario = 0.02 
    
    let Vgarrafa = 0
    let Vbarril = 0
    let custobaril = 0
    let custoGarrafaf = 0
    let tipo = document.getElementById('tipo').value

        resposta.innerHTML = ''
    if(tipo === 'garrafa'){
        Vgarrafa = volumeCilindro(PI,raio,hCil)
        custoGarrafaf = custoGarrafa(Vgarrafa,preco_unitario)
        resposta.innerHTML += `o volume da sua garrafa é: ${Vgarrafa.toFixed(2)}`
        resposta.innerHTML += `o custo da sua garrafa é: R$ ${custoGarrafaf.toFixed(2)}`

    }else if(tipo === 'barril'){
        Vbarril = volumeBarril(H,Y,Z,PI)
        custobaril = custobarril(Vbarril,preco_unitario)
        resposta.innerHTML += `o volume do barril é ${Vbarril.toFixed(2)}`
        resposta.innerHTML += `o custo do seu barril é: R$ ${custobaril.toFixed(2)}`
    }


}
