{
  const B='https://www.ulbra.br/canoas/extensao/curso/';
  const areas={'area-1':'Educação','area-2':'Humanidades e Artes','area-3':'Ciências Sociais, Negócios e Direito','area-4':'Ciências, Matemática e Computação','area-5':'Engenharia, Produção e Construção','area-6':'Agricultura e Veterinária','area-7':'Saúde e Bem-estar Social'};
  const cores={'area-1':'#045A52','area-2':'#CCA269','area-3':'#66563D','area-4':'#91BAA3','area-5':'#0D3634','area-6':'#91BAA3','area-7':'#F5CE99'};
  // id | título | modalidade | investimento (texto exibido) | área
  const cursos=`658|A Vida de Martinho Lutero|ead|GRATUITO|area-2
1065|Aprender Mais: como organizar uma brinquedoteca?|ead|GRATUITO|area-1
1064|Aprender Mais: Projeto de Vida - escolha profissional e mercado de trabalho|ead|GRATUITO|area-1
1402|Assédio no Trabalho|ead|GRATUITO|area-7
1189|Atendimento ao Cliente|ead|GRATUITO|area-3
1188|Avaliação de Ciclo de Vida na Construção Civil|ead|GRATUITO|area-5
1187|Biossegurança Alimentar|ead|GRATUITO|area-7
1329|Boas Práticas para o Estudo na Modalidade EAD|ead|GRATUITO|area-1
1416|Conhecimento Histórico: a importância do ensino de História na escola|ead|GRATUITO|area-1
1205|Educação Física e suas Práticas|ead|GRATUITO|area-7
1337|Educação Física Escolar, Saúde e Educação|ead|GRATUITO|area-1
971|Educação Infantil: Base Nacional Comum Curricular (BNCC)|ead|GRATUITO|area-1
1182|Ensino das Artes na Escola|ead|GRATUITO|area-1
1326|Fisioterapia Baseada em Evidências|ead|GRATUITO|area-7
1217|Globalização e Política Internacional|ead|GRATUITO|area-3
1404|História Afro-Brasileira Antirracista|ead|GRATUITO|area-1
1357|Inflação e Variações Cambiais|ead|R$ 69,90|area-3
387|Inserção e Recolocação no Mercado de Trabalho|ead|GRATUITO|area-3
960|Introdução à Manutenção Centrada em Confiabilidade (MCC)|ead|GRATUITO|area-5
959|Introdução à Manutenção Produtiva Total (TPM)|ead|GRATUITO|area-5
1181|Libras Básico|ead|GRATUITO|area-1
1179|Liderança pelo Exemplo|ead|GRATUITO|area-3
961|Liderança, Motivação e Inspiração: desafios da gestão contemporânea|ead|GRATUITO|area-3
1191|Mandado de Segurança|ead|GRATUITO|area-3
1424|Nivelamento de Fundamentos de Engenharia|ead|GRATUITO|area-5
1197|Nivelamento em Física|ead|GRATUITO|area-4
1196|Nivelamento em Língua Espanhola|ead|GRATUITO|area-1
1200|Nivelamento em Língua Portuguesa|ead|GRATUITO|area-1
1198|Nivelamento em Matemática|ead|GRATUITO|area-4
1199|Nivelamento em Normas Técnicas Segundo a ABNT|ead|GRATUITO|area-1
1201|Nivelamento em Pré-cálculo|ead|GRATUITO|area-4
1202|Nivelamento em Química|ead|GRATUITO|area-4
1180|O Uso do Celular na Sala de Aula de Matemática|ead|GRATUITO|area-1
1151|Políticas Públicas e Meio Ambiente|ead|GRATUITO|area-3
963|Profissional Contemporâneo: administrando o tempo em 24 horas|ead|GRATUITO|area-3
1386|Revisão OAB|ead|GRATUITO|area-3
1066|Tecnologias para o Estudo de Língua Inglesa|ead|GRATUITO|area-1
1274|Teoria da Contabilidade e Estudos Atuariais|ead|R$ 69,90|area-3
1330|Usabilidade e User Experience|ead|GRATUITO|area-4`.split('\n').map(l=>{const [id,t,m,v,a]=l.split('|');return {id,t,m,v,a,inv:v==='GRATUITO'?'gratuito':'pago'}});

  const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const lista=document.getElementById('listaCursos');
  lista.innerHTML=cursos.map(c=>`<a href="${B+c.id}" class="ulbra-card curso ${c.m} ${c.a} ${c.inv}" data-busca="${esc(norm(c.t))}" style="border-top-color:${cores[c.a]}">
    <span class="ulbra-card-area">${esc(areas[c.a])}</span>
    <h3>${esc(c.t)}</h3>
    <span class="ulbra-card-rodape"><span><span class="ulbra-tag ulbra-tag-mod modalidade">${esc(c.m)}</span><span class="ulbra-tag investimento ${c.inv==='gratuito'?'ulbra-tag-gratis':'ulbra-tag-pago'}">${esc(c.v)}</span></span></span></a>`).join('');

  const fB=document.getElementById('fBusca'),fM=document.getElementById('modalidade'),fA=document.getElementById('area'),fI=document.getElementById('investimento');
  const n=document.getElementById('nCursos'),vazio=document.getElementById('semCursos'),limpar=document.getElementById('btnLimpar');
  const cards=[...lista.children];
  const POR_PAGINA=12;let qtd=POR_PAGINA;
  const boxMais=document.getElementById('boxMais');
  document.getElementById('btnMais').addEventListener('click',()=>{qtd+=POR_PAGINA;filtrar(true)});
  function filtrar(manter){
    if(manter!==true)qtd=POR_PAGINA;
    const q=norm(fB.value.trim());let k=0;
    cards.forEach(el=>{const ok=(!fM.value||el.classList.contains(fM.value))&&(!fA.value||el.classList.contains(fA.value))&&(!fI.value||el.classList.contains(fI.value))&&(!q||el.dataset.busca.includes(q));el.style.display=ok&&k<qtd?'':'none';if(ok)k++});
    n.textContent=k;vazio.classList.toggle('mostrar',k===0);boxMais.classList.toggle('mostrar',k>qtd);
    limpar.style.display=(q||fM.value||fA.value||fI.value)?'':'none';
  }
  [fM,fA,fI].forEach(s=>s.addEventListener('change',filtrar));
  fB.addEventListener('input',filtrar);
  limpar.addEventListener('click',()=>{fB.value='';fM.value='';fA.value='';fI.value='';filtrar();fB.focus()});
  document.querySelectorAll('[data-foco-busca]').forEach(a=>a.addEventListener('click',()=>setTimeout(()=>fB.focus({preventScroll:true}),400)));
  filtrar();

  // Rodapé
  const U='https://www.ulbra.br/';
  const rod=[
    ['Ensino',[['Educação Básica','educacao-basica'],['Graduação','canoas/graduacao'],['Pós-graduação','canoas/pos-graduacao'],['Educação a Distância','ead']]],
    ['Infraestrutura e Serviços',[['Apart Hotel','canoas/infraestrutura-e-servicos/apart-hotel'],['Biblioteca','canoas/infraestrutura-e-servicos/informacoes-gerais'],['Biblioteca Virtual','canoas/bibliotecas'],['Complexo Esportivo','canoas/infraestrutura-e-servicos/complexo-esportivo'],['Hemeroteca','canoas/infraestrutura-e-servicos/hemeroteca'],['Hospital Universitário','canoas/infraestrutura-e-servicos/hospital-universitario'],['Hospital Veterinário','canoas/infraestrutura-e-servicos/hospital-veterinario'],['Laboratórios','canoas/infraestrutura-e-servicos/laboratorios'],['Pastoral Universitária','canoas/infraestrutura-e-servicos/pastoral-universitaria'],['Museu de Ciências Naturais','canoas/infraestrutura-e-servicos/museu-de-ciencias-naturais'],['Rádio MIX FM Poa','canoas/infraestrutura-e-servicos/radio-mix-fm-poa'],['Capela','canoas/infraestrutura-e-servicos/capela'],['Apoio ao Aluno','canoas/infraestrutura-e-servicos/'],['Acessibilidade','canoas/acessibilidade'],['Conveniência no Campus','canoas/infraestrutura-e-servicos/'],['Atendimento à Comunidade','canoas/infraestrutura-e-servicos/'],['Transporte','canoas/infraestrutura-e-servicos/transporte']]],
    ['Pesquisa',[['Sobre a Pesquisa','canoas/pesquisa'],['Diretrizes de Pesquisa','canoas/pesquisa/diretrizes-de-pesquisa'],['Ética em Pesquisa','canoas/pesquisa/comite-de-etica-em-pesquisa-em-seres-humanos'],['Centros de Pesquisa','canoas/pesquisa/centro-de-diagnostico-genetico-e-molecular'],['Laboratórios de Pesquisa','canoas/pesquisa/laboratorios-de-pesquisa'],['Revistas Científicas','canoas/pesquisa/revistas-cientificas']]],
    ['Sobre a ULBRA',[['Sobre a Ulbra','canoas/sobre-a-ulbra'],['Reitoria','canoas/sobre-a-ulbra/reitoria'],['Mantenedora Aelbra','canoas/sobre-a-ulbra/mantenedora-aelbra'],['Missão, Visão e Valores','canoas/sobre-a-ulbra/missao-visao-principios-e-valores'],['Avaliação Institucional','canoas/sobre-a-ulbra/avaliacao-institucional'],['Relatório Social','canoas/sobre-a-ulbra/relatorio-social'],['Histórico','canoas/sobre-a-ulbra/historico'],['Hino da Ulbra','canoas/sobre-a-ulbra/hino-da-ulbra'],['Ulbra no Brasil',''],['CONVOCAÇÃO ASSEMBLEIA','upload/2adc6917042dcdadd7360b03968d027f.pdf']]],
    ['Extensão',[['Sobre a Extensão','canoas/extensao'],['Convênios Empresariais','canoas/extensao/convenios-empresariais'],['Cursos e Eventos','canoas/extensao/cursos'],['Ilulbra Idiomas','ilulbra/'],['Assuntos Comunitários','canoas/extensao/assuntos-comunitarios'],['Ações Transformadoras','acoes-transformadoras'],['Documentos e Editais','canoas/extensao/documentos-e-editais']]],
    ['Espaço Acadêmico',[['Informações Acadêmicas','canoas/espaco-academico/'],['Bolsas, Descontos e Financiamentos','canoas/espaco-academico/'],['Benefícios','beneficios'],['Convênios Empresariais','canoas/espaco-academico/convenios-empresariais'],['Formas de Ingresso','canoas/espaco-academico/'],['Formatura','canoas/espaco-academico/'],['Intercâmbio','canoas/intercambio'],['Localização','canoas/infraestrutura-e-servicos/localizacao'],['Transporte','canoas/infraestrutura-e-servicos/transporte'],['Ulbra Carreiras','carreiras'],['Estágios','canoas/espaco-academico/estagios']]],
    ['Inovação',[['Sobre a Ulbratech','ulbratech']]],
    ['Atendimento',[['Central de Relacionamento','canoas/infraestrutura-e-servicos/central-de-relacionamento'],['Ouvidoria','canoas/infraestrutura-e-servicos/ouvidoria'],['Consulta de Registro de Diploma','consulta-diploma'],['Projeto Vivenciar','vivenciar']]],
    ['Trabalhe conosco',[['Consulte as Vagas Disponíveis','trabalheconosco/']]]
  ];
  document.getElementById('rodapeMenu').innerHTML=rod.map(([t,ls],i)=>`<li class="dropup"><a href="#" class="dropdown-toggle" id="rod${i}" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">${t}</a><div class="dropdown-menu" aria-labelledby="rod${i}">${ls.map(([n,h])=>`<a class="dropdown-item" href="${U+h}">${n}</a>`).join('')}</div></li>`).join('');

  // Formulário (integrar ao CRM/endpoint da Ulbra em produção)
  document.getElementById('formContato').addEventListener('submit',e=>{
    e.preventDefault();const f=e.target;
    if(!f.checkValidity()){f.classList.add('was-validated');return}
    document.getElementById('cOk').style.display='block';f.reset();f.classList.remove('was-validated');
  });
}
