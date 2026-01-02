🌍 PROJETO: NEXUS GLOBAL (Grand Strategy Engine)
Versão do Documento: 1.0 (Alpha Planning)
Arquitetura: Python (Backend Flask/Pandas) + HTML5/JS (Stitch UI)
Foco: Simulação Geopolítica Ultra-Realista baseada em Texto e Dados.
📑 1. Visão Geral e Arquitetura
O jogo é uma simulação de turnos onde o jogador assume o papel de "Chefe de Estado/Espírito da Nação". Diferente de jogos de tabuleiro, o mundo não espera pelo jogador. O backend processa 190+ países simultaneamente, cada um com necessidades econômicas, fome, ambições territoriais e medos.
1.1 O Loop Core (O "Heartbeat")
Cada clique em "PRÓXIMO TURNO" representa 1 Mês no tempo do jogo.
O Backend executa a seguinte ordem de operações (Pipeline de Execução):
Cálculo de População & Necessidades: (Comida, Energia consumida).
Produção de Recursos: (Fazendas, Minas, Fábricas geram output).
Mercado Global (Tick 1): Definição de preços baseados na oferta/demanda inicial.
IA Diplomática: Nações propõem acordos, declaram guerras ou formam alianças.
Movimentação Militar & Combate: Resolução de conflitos em "Theaters".
Resolução Financeira: Cobrança de impostos, pagamento de dívidas, atualização do PIB.
Eventos Aleatórios: Desastres, golpes de estado, descobertas tecnológicas.
🏭 2. Economia Profunda (Deep Economy)
A economia não é baseada em apenas "Ouro". É baseada em Cadeias de Suprimentos. Se não há Aço, não há Tanques. Se não há Fertilizantes, a comida acaba.
2.1 Os Recursos Primários (Commodities)
O jogo rastreia os seguintes recursos globais (com preços flutuantes em Dólar/Unidade):
Categoria	Recurso	Função	Dependência
Energia	Petróleo Bruto	Combustível militar, Indústria Plástica.	Vital para tanques/navios.
Gás Natural	Energia elétrica, aquecimento.	Vital para estabilidade no inverno.
Urânio	Energia Nuclear, Bombas.	Altamente regulado.
Material	Aço	Construção, Armas leves, Infraestrutura.	Ferro + Carvão.
Terras Raras	Eletrônicos, Mísseis, Chips.	Controlado pela China (Meta).
Lítio	Baterias (Veículos Elétricos), Drones.	Recurso do futuro.
Agro	Grãos (Trigo/Soja)	Alimentação base, Ração animal.	Afetado pelo clima.
Fertilizantes	Aumenta produção de Grãos em 200%.	Derivado de Gás/Potássio.
Manufatura	Chips (Semicondutores)	Necessário para tudo High-Tech.	Produzido em Taiwan/EUA/Coreia.
2.2 Importação e Exportação (O Mercado Global vs. Contratos)
Existem duas formas de obter recursos:
O Mercado Spot (Global Market):
Qualquer excedente não usado pelos países vai para um "Pool Global".
Preço Dinâmico: Se a Rússia entra em guerra e para de vender Gás, a oferta cai, o preço sobe 300%. Países pobres entram em colapso energético.
Risco: Volátil. Sujeito a sanções da ONU.
Contratos Bilaterais (B2B):
O Jogador (Brasil) assina um contrato com a China: "Vendo 500 un. de Soja por mês a $40 fixos por 5 anos".
Vantagem: Imunidade à flutuação de preço. Garante renda fixa.
Penalidade: Quebrar contrato gera "Unreliability" (ninguém mais confia em você) e multas pesadas no Tesouro.
2.3 Sistema Financeiro e Dívida Soberana
O dinheiro (Treasury) não é infinito.
Credit Rating (Risco País): Varia de AAA (EUA/Alemanha) a D (Calote/Venezuela).
Juros da Dívida:
País AAA paga 2% de juros ao ano sobre a dívida.
País B paga 12%.
País D não consegue empréstimos.
Emissão de Moeda: O jogador pode imprimir dinheiro para pagar dívidas.
Consequência: Inflação dispara -> Poder de compra da população cai -> Estabilidade cai -> Revolta.
🏛️ 3. Sociedade e Governo
3.1 O Sistema de POPs (População Simplificada)
A população é dividida em 3 classes para performance:
Elite: Donos de indústrias. Querem impostos baixos e livre mercado.
Militares: Querem orçamento de defesa e nacionalismo.
Trabalhadores: Querem comida barata, serviços sociais e empregos.
Estabilidade (0-100%): É a média da satisfação dessas 3 classes.
< 30%: Greves (Produção cai 50%).
< 10%: Guerra Civil (O jogo pode acabar ou você perde territórios).
3.2 Ideologias e Modificadores
Ao iniciar, cada país tem uma matriz política:
Democracia Liberal: Bônus em Pesquisa e Comércio. Malus: Difícil declarar guerra (precisa de aprovação).
Autocracia: Pode declarar guerra quando quiser. Controle total da mídia (aumenta estabilidade artificialmente). Malus: Corrupção alta (perda de dinheiro), Sanções internacionais.
Comunismo/Economia Planificada: Controle total da produção (sem elite). Distribuição igualitária de comida. Malus: Ineficiência industrial, isolamento comercial.
🔭 4. IA "Behavior Tree" (O Cérebro do Mundo)
A IA não deve ser randômica. Ela deve seguir uma lógica de Sobrevivência e Ambição.
Cada país NPC tem um arquivo de personalidade (personality.json):
4.1 Hierarquia de Necessidades da IA
A cada turno, a IA verifica:
CRÍTICO: Tenho comida/energia para o próximo mês?
Não: Tentar comprar -> Se não tiver dinheiro -> Pedir ajuda -> Se negado -> Invadir vizinho rico em recursos.
SEGURANÇA: Meus vizinhos têm exército maior que o meu?
Sim: Aumentar gastos militares, procurar alianças defensivas (NATO/BRICS).
AMBIÇÃO: Estou estável e rico?
Sim: Expandir influência (Soft Power), financiar golpes em países menores, investir em tecnologia nuclear.
4.2 Memória Diplomática
A IA guarda um "Score de Rancor":
Se o Brasil votar contra a Rússia na ONU, a Rússia guarda russia_anger_brazil += 10.
Se passar de 80, a Rússia cortará exportação de Fertilizantes para o Brasil e financiará rebeldes na Amazônia.
⚔️ 5. Militar e Guerra (Warfare System)
A guerra não é apenas números maiores ganhando. É Logística e Tecnologia.
5.1 Estrutura das Forças Armadas
Infantaria: Barata, boa para defesa urbana e floresta. Consome: Comida, Munição.
Blindados (Tanques): Ofensiva alta em planícies. Inútil em montanhas/cidade. Consome: Petróleo, Aço.
Força Aérea: Multiplicador de combate. Bombardeia infraestrutura inimiga (reduz PIB deles). Consome: Petróleo Refinado, Alumínio.
Marinha: Permite bloqueios comerciais (O inimigo para de importar comida).
5.2 O Teatro de Operações (Fronts)
O combate ocorre em "Fronts".
Fórmula de Combate Simplificada:
Dano = (Ataque * Tecnologia) * (Eficiência de Suprimento) * (Terreno)
O Fator Logística:
Se você mandar 1 milhão de soldados para invadir a Sibéria no inverno, mas sua "Linha de Suprimento" for baixa (falta de caminhões ou combustível), a eficiência cai para 10%. Suas tropas morrem de frio e fome, não de tiros.
5.3 Armas de Destruição em Massa (WMDs)
Nuclear: O botão do fim do mundo. Usar destrói o alvo, mas gera "Nuclear Winter" (Colheitas globais caem 90% = Fome mundial) e todos os países declaram guerra a você.
Cibernética: Sabotar a rede elétrica do inimigo (reduz produção industrial sem disparar um tiro).
🌍 6. Lista de Países Chave e Cenário Inicial (2025)
O jogo deve carregar um JSON com dados reais aproximados.
Estados Unidos (EUA):
Poder: Hegemonia Militar e Financeira (Dólar).
Fraqueza: Dívida interna monstruosa, polarização política (Estabilidade média).
China (CHN):
Poder: Fábrica do mundo (Capacidade industrial infinita).
Fraqueza: Dependente de importação de Energia e Comida. Cercada por rivais (Índia, Japão).
Rússia (RUS):
Poder: Recursos infinitos (Gás, Petróleo), Arsenal Nuclear.
Fraqueza: Economia pequena, Sanções, Tecnologia atrasada.
Brasil (BRA):
Poder: Celeiro do Mundo (Agro), Matriz Energética limpa, Isolamento geográfico seguro.
Fraqueza: Baixa tecnologia, industrialização fraca, corrupção.
Objetivo: Tornar-se uma superpotência industrial usando o Agro como alavanca diplomática.
União Europeia (Bloco):
Poder: Tecnologia, Diplomacia, Riqueza.
Fraqueza: Fragmentação, falta de exército unificado, crise energética.
💻 7. Estrutura Técnica de Dados (JSON Exemplo)
O arquivo country_data_structure.json deve ser assim:
code
JSON
"bra": {
    "name": "Brazil",
    "attributes": {
        "gdp_trillions": 2.1,
        "population_millions": 216,
        "stability_index": 0.65,
        "corruption_index": 0.45
    },
    "resources_balance": {
        "oil": 0.2,       // Exportador líquido (sobra)
        "food": 0.8,      // Exportador massivo
        "tech": -0.6,     // Importador dependente
        "fertilizer": -0.7 // Crise: Depende de importação
    },
    "military": {
        "manpower_active": 360000,
        "manpower_reserve": 1300000,
        "equipment_quality": 0.6 // 0 a 1.0 (EUA é 1.0)
    },
    "diplomacy": {
        "alignment": "Neutral", // West, East, Global_South
        "rivals": ["arg"],
        "trade_partners": ["chn", "usa", "arg"]
    }
}
🛠️ 8. Funcionalidades do Jogador (Ações Possíveis)
No seu turno, você tem Pontos de Ação Política (PP) para gastar:
Reformas Econômicas:
"Subsídio à Indústria Verde" (Custa 
, Aumenta Energia, Agrada Ambientalistas).
"Austeridade Fiscal" (Corta gastos, Reduz Inflação, Irrita Povo).
Ações Clandestinas (Espionagem):
"Financiar Oposição no País X".
"Roubar Tecnologia Industrial".
Gestão de Crise:
Responder a desastres naturais.
Negociar com líderes de greves.
Diplomacia de Guerra:
Enviar "Voluntários" para guerras alheias (Proxy War) para ganhar experiência militar sem declarar guerra oficial.
📝 9. Plano de Desenvolvimento (Roadmap)
Fase 1 (O Esqueleto): Backend Python apenas com Economia rodando. Sem guerra, sem UI. Apenas números subindo e descendo no console.
Fase 2 (A Cara): Conectar o Stitch UI. Fazer os gráficos funcionarem.
Fase 3 (O Cérebro): Implementar a IA dos países NPCs. Eles devem começar a fazer comércio entre si.
Fase 4 (O Martelo): Implementar o sistema de Guerra e movimentação de tropas.
Fase 5 (O Polimento): Eventos de sabor ("O Papa visitou o Brasil", "Olimpíadas").