export interface Post {
  id: number;
  autor: string;
  conteudo: string;
  data: string;
  likes: number;
  tag?: string;
}

export const posts: Post[] = [
  {
    id: 1,
    autor: '@whiskers_99',
    conteudo: 'acordei as 3 da tarde e ainda assim acho que foi cedo demais. voltando a dormir.',
    data: '14/02/2006',
    likes: 312,
    tag: 'vida',
  },
  {
    id: 2,
    autor: '@whiskers_99',
    conteudo: 'meu humano tentou me tirar do teclado enquanto eu dormia nele. resultado: ele vai usar o celular hoje.',
    data: '09/03/2006',
    likes: 487,
    tag: 'relato',
  },
  {
    id: 3,
    autor: '@gatao_felix',
    conteudo: 'alguem mais fica olhando pro peixe do aquario por horas ou so eu? perguntando por um amigo.',
    data: '22/03/2006',
    likes: 91,
    tag: 'pensamento',
  },
  {
    id: 4,
    autor: '@whiskers_99',
    conteudo: 'topico: qual e o melhor lugar para dormir? vou comecar: em cima da impressora ligada. 10/10.',
    data: '01/04/2006',
    likes: 203,
    tag: 'topico',
  },
  {
    id: 5,
    autor: '@mimi_fofa',
    conteudo: 'derrubei o copo dagua do meu humano pela 4a vez hoje. nao por acidente.',
    data: '05/04/2006',
    likes: 678,
    tag: 'confissao',
  },
  {
    id: 6,
    autor: '@gatao_felix',
    conteudo: 'novo recorde: fiz o humano se levantar 7 vezes em uma noite. motivacao: nenhuma. resultado: satisfatorio.',
    data: '10/04/2006',
    likes: 544,
    tag: 'recorde',
  },
];