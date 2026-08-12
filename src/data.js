import { CloudLightning, RadioTower, Waves } from 'lucide-react'

export const navItems = ['INÍCIO', 'JAPÃO', 'RÁDIO GOSPEL', 'NOTÍCIA', 'VÍDEOS', 'UTILIDADE PÚBLICA', 'ORAÇÃO']

export const leadStories = [
  { id: 1, category: 'COMUNIDADE', title: 'Brasileiros no Japão fortalecem laços em grande encontro cultural', summary: 'Evento reúne famílias, música e informação para celebrar histórias e renovar os vínculos da comunidade.', image: '/images/community.svg' },
  { id: 2, category: 'JAPÃO', title: 'Japão anuncia novas medidas de apoio para famílias estrangeiras', date: '12 AGO 2026 • 08:40', image: '/images/city.svg' },
  { id: 3, category: 'COTIDIANO', title: 'Rede ferroviária apresenta mudanças nos horários de verão', date: '12 AGO 2026 • 07:15', image: '/images/train.svg' },
  { id: 4, category: 'FÉ', title: 'Comunidades se unem em noite especial de louvor', date: '11 AGO 2026 • 20:30', image: '/images/hope.svg' }
]

export const alerts = [
  { type: 'TERREMOTO', title: 'Tremor de magnitude 4.2 registrado em Chiba', date: 'HOJE • 09:42', level: 'red', icon: Waves },
  { type: 'TUFÃO', title: 'Sistema tropical segue em observação ao sul', date: 'HOJE • 08:15', level: 'orange', icon: RadioTower },
  { type: 'CLIMA SEVERO', title: 'Alerta de chuva forte para região de Kanto', date: 'ONTEM • 22:30', level: 'yellow', icon: CloudLightning }
]

export const videos = [
  { title: 'Histórias que inspiram: brasileiros construindo sonhos no Japão', image: '/images/city.svg', time: '12:48', category: 'COMUNIDADE', date: '10 AGO 2026' },
  { title: 'Como se preparar para emergências e desastres naturais', image: '/images/train.svg', time: '08:24', category: 'UTILIDADE PÚBLICA', date: '08 AGO 2026' },
  { title: 'Uma noite de adoração, comunhão e esperança', image: '/images/hope.svg', time: '06:17', category: 'JAPAN GOSPEL', date: '05 AGO 2026' }
]

export const publicServices = ['Emissão de documentos e vistos', 'Impostos e Seguro de Saúde', 'Trabalho e Direitos do Trabalhador', 'Educação e Escolas', 'Trânsito, CNH e Veículos']
