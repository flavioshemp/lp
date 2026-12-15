{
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
