export const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Contato', href: '#contato' },
]

export const aboutItems = [
  {
    id: 'quem-sou',
    question: 'Quem é você?',
    answer:
      'Me chamo João Marcelo, sou desenvolvedor web. E gosto de criar soluções que facilitem a vida das pessoas. E tenho experiência em desenvolvimento front-end e back-end. Gosto de aprender novas tecnologias e aplica-las em projetos reais.',
  },
  {
    id: 'de-onde',
    question: 'De onde é?',
    answer: 'Sou de Osvaldo Cruz, SP.',
  },
  {
    id: 'o-que-construo',
    question: 'O que gosta de construir?',
    answer:
      'Gosto de construir aplicações web interativas e responsivas, que proporcionem uma boa experiência ao usuário. Também gosto de desenvolver APIs eficientes e escaláveis para suportar essas aplicações.',
  },
]

export const projects = [
  {
    id: 'landing-page-evento',
    title: 'Landing page de evento',
    roleLabel: 'O que eu fiz',
    whatItIs:
      'Site de inscrição para um evento, com design responsivo e otimizado para dispositivos móveis.',
    contribution:
      'Desenvolvi a landing page utilizando React e Tailwind CSS, garantindo uma experiência de usuário fluida e agradável, e implementei formulários de inscrição',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    liveUrl: 'https://lp-evento-joao-marcelo.vercel.app',
    liveLabel: 'lp-evento-joao-marcelo.vercel.app',
    codeUrl: 'https://github.com/Joao-Marcelo856/lp-evento-JoaoMarcelo',
    iconType: 'globe',
  },
  {
    id: 'sistema-notificacoes',
    title: 'Sistema de Notificações (projeto em grupo)',
    roleLabel: 'A minha parte',
    whatItIs:
      'Sistema de notificações em tempo real para uma aplicação web, permitindo que os usuários recebam alertas e atualizações instantâneas.',
    contribution:
      'Desenvolvi a funcionalidade de envio de notificações, garantindo que as mensagens fossem entregues de forma eficiente e confiável, e implementei a interface de usuário para exibir as notificações recebidas.',
    technologies: ['Node.js', 'Express'],
    liveUrl: '(http://localhost:3000/api-docs/)',
    liveLabel: 'Notificações API',
    codeUrl: 'https://github.com/Airam-D/notificacoes-api-grupo5',
    iconType: 'bell',
  },
]

export const skillGroups = [
  {
    category: 'Front-end',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Vite', 'PWA'],
  },
  {
    category: 'Back-end',
    items: ['Node.js', 'Express', 'REST APIs', 'MySQL'],
  },
]

export const contactInfo = {
  email: 'joao.m.oliveira23@aluno.senai.br',
  github: 'https://github.com/Joao-Marcelo856',
  linkedin:
    'https://www.linkedin.com/in/jo%C3%A3o-marcelo-monteiro-de-oliveira-52aaa235b/',
}
