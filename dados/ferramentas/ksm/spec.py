"""Spec de O sentido do medo (Verena Kast, Vozes 2023, sigla ksm).
Cada tupla: (título, classe, âncora, partes[(começo,fim)], ligações{m:[],s:[]}, trocas[(old,new)])."""
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))

T=[
# --- Introdução ---
('O medo nos impede de respirar','7.1','O significado corporal do medo: aperto, sufoco, perda de fôlego — e o alívio quando ele passa.',[('A palavra Angst (medo, ansiedade em alemão)','Então conseguimos respirar livremente.')],{},[]),

('O medo deixa você estúpido','7.1','Provérbio certeiro: o medo emburrece, e quem age de forma estúpida talvez esteja com medo.',[('O medo deixa você estúpido.','se nós mesmos provocamos medo nelas.')],{},[]),

('O medo é um sentimento que conhecemos muito bem','7.1','Parece ideal viver sem medo; por isso encobrimos o medo com outras palavras e perdemos sua função.',[('O medo é um sentimento que conhecemos muito bem','torna-se impossível aproveitar a função importante que ele exerce em nossa vida.')],{},[]),

# --- Fantasias de medo ---
('Fantasias de medo e o futuro catastrófico','7.1','Medo gera fantasias de catástrofe que se alimentam sozinhas, até que o futuro simplesmente deixa de existir.',[('O medo muda como nós vivenciamos a nós mesmos.','o futuro simplesmente deixa de existir para nós')],{},[]),

# --- Kierkegaard ---
('O chamado para o infinito: Kierkegaard','7.4','Para Kierkegaard a angústia é o chamado do infinito ao ser finito; enfrentá-la leva ao salto de fé e à alegria indizível.',[('Para afilosofia existencial, desde Kierkegaard','isso é o fundamento da vida humana e é daí que sua análise da angústia extrai o seu sentido.')],{},[]),

# --- Heidegger ---
('A angústia revela o poder-ser mais próprio','7.4','Na angústia nos sentimos estranhos — não estamos em casa; mas ela conduz do impessoal de volta à autenticidade.',[('Na angústia, continua Heidegger, sentimo-nos','para aquilo que ele realmente é e poderia ser.')],{},[]),

# --- Coragem para a angústia ---
('Coragem para a angústia','4.3','O que a filosofia existencial ensina: desmascarar o medo, suportar a angústia, e nela encontrar o si-mesmo mais autêntico.',[('O que podemos aprender com esta abordagem dafilosofia existencial?','também virtudes heroicas.')],{},[]),

# --- Aspectos da angústia ---
('A angústia revela o que é precioso','7.1','A angústia surge quando algo valioso é ameaçado; muitas pessoas só reconhecem o que importa quando estão com medo.',[('Em termos bem gerais, a angústia é vista como','a salvá-lo ou a substituir os valores no centro da nossa escala de valores e da nossa busca por eles.')],{},[]),

# --- Medo e raiva ---
('Medo e raiva: a espiral da violência','2.5','A impotência produz raiva que restaura a identidade — mas o alívio é breve, e a espiral exige cada vez mais violência.',[('Existe uma relação importante para o convívio humano','exige mais violência.')],{},[]),

# --- Separação-individuação ---
('Autonomia e angústia na separação-individuação','1.5','O desligamento da pessoa de referência e o devir do si-mesmo: angústia e autonomia são diretamente relacionadas.',[('Trata-se aqui do desligamento da pessoa de referência','Angústia e autonomia estão diretamente relacionadas uma à outra.')],{},[]),

# --- Constância do objeto ---
('A constância do objeto','1.5','Quem internaliza a pessoa de referência boa-e-má sabe que pode cuidar de si; quem não consegue, precisa de uma mãe real.',[('Hartmann fala de constância de objeto','transferido para uma mulher maternal.')],{},[]),

# --- Medos relacionais ---
('Medos relacionais: a perda que está por trás','4.5','Medo de separação, de proximidade, de perda de si-mesmo: todo medo relacional aponta para um valor que não se quer perder.',[('Relacionamentos ajudam a lidar com os medos.','Os medos de separação são medos de ser abandonado, de estar abandonado ou de abandonar.')],{},[]),

# --- Medo de proximidade ---
('O monstro devorador da proximidade','4.5','Um homem de 24 anos perde o interesse por toda namorada quando a proximidade se torna possível: o inconsciente ativa imagens de devoração.',[('Quero demonstrar isso com um exemplo.','Essa perda de potência é fantasiosa porque a experiência da proximidade aparentemente ativa imagens de um monstro devorador no inconsciente.')],{},[]),

# --- Sonhos de angústia ---
('Sonhos de angústia: ameaça e competência do eu','4.2','Todo sonho de angústia tem dois lados: a ameaça e a competência do eu onírico para enfrentá-la.',[('Uma situação vivida como ameaçadora em um sonho é sempre contrariada','com todos os sinais de angústia.')],{},[]),

# --- Contos de fadas ---
('Contos de fadas como guias para sair da angústia','2.4','Nos contos de fadas o herói deve sentir o medo, desenvolver-se e então enfrentar; companheiros interiores — velhos sábios, animais — ajudam no caminho.',[('Se os sonhos são capazes de nos ensinar tanto','eles podem se tornar importantes ajudantes.')],{},[]),

# --- Bravura ---
('O medo também pode nos fazer enxergar','4.3','Temos medos, e é normal; o medo nos desafia a desenvolver aspectos essenciais de nossa identidade.',[('Nós humanos temos muitos medos','O medo também pode nos fazer enxergar.')],{},[]),

# --- Serenidade ---
('Serenidade diante do assustador','4.3','Serenidade não é certeza de que os golpes serão evitados; é contar com a incerteza e não desistir de si mesmo.',[('Serenidade não significa a certeza de que os golpes do destino podem ser evitados.','mais serenidade em face da angústia.')],{},[]),

# --- Esperança ---
('A esperança afoga o medo','7.4','Bloch: a esperança não é ilusão, é projetar-se para o melhor; decidir ter esperança é trabalho, e exige enfrentar as angústias.',[('Ernst Bloch disse a frase importante e reveladora','moldemos nossa vida apesar dele.')],{},[]),

# --- Pânico ---
('Os ataques de pânico','7.1','Os ataques de pânico são ataques de angústia aguda imprevisíveis; a pessoa experimenta ameaça mortal sem defesa possível.',[('Os ataques de pânico representam frequentemente','indefesa.')],{},[]),

# --- Submissão projetiva ---
('A submissão projetiva e o distúrbio de pânico','1.5','Mecanismo de defesa: projetar o eu ideal sobre o parceiro e submeter-se a ele para afastar a angústia — até o pânico irromper.',[('E aqui devemos mencionar um mecanismo de defesa','realizamos no relacionamento.')],{},[]),
]
