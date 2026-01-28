export const config = {
  whatsappNumber: '5511993619129',
  coupon: {
    code: '123VENDER',
    fixedPrice: 900,
  },
  installments: 4,
  steps: ['Consultoria', 'Estruturação', 'Estratégia', 'Suporte', 'Resumo'],
  consultoria: {
    title: 'Consultoria Estratégica',
    price: 600,
    description: [
      'Avaliação do produto',
      'Pesquisa de mercado',
      'Validação de preço/demanda',
      'Identificação de ponto fraco da concorrência',
      'Definição de estratégia principal',
    ],
    delivery: 'Documento de Direcionamento',
    required: true,
  },
  estruturacao: {
    title: 'Estruturação Técnica',
    warning: 'Aqui é estrutura técnica. Não é promessa de vendas.',
    services: [
      {
        id: 'erp',
        title: 'ERP — Configuração + Integração + Ensino',
        price: 250,
      },
      {
        id: 'gestao-produto',
        title: 'Gestão de Produto',
        price: 200,
      },
      {
        id: 'anuncio',
        title: 'Anúncio Profissional',
        price: 250,
      },
      {
        id: 'fiscal',
        title: 'Fiscal Suporte',
        price: 200,
      },
    ],
  },
  estrategia: {
    title: 'Escolha de Estratégia',
    required: true,
    options: [
      {
        id: 'live',
        title: 'Live',
        icon: 'Radio',
        description: 'Marketplace',
      },
      {
        id: 'ads',
        title: 'Ads',
        icon: 'Rocket',
        description: 'Alcance pago dentro do marketplace',
      },
      {
        id: 'afiliado',
        title: 'Afiliado',
        icon: 'Users',
        description: 'Marketing de afiliados',
      },
    ],
  },
  suporte: {
    title: 'Suporte e Acompanhamento',
    price: 950,
    duration: '30 dias',
    description: [
      'Correções e ajustes pontuais',
      'Direcionamento durante a execução',
      'Apoio para dúvidas operacionais',
    ],
    note: 'Não é operação diária terceirizada.',
  },
  landing: {
    title: 'Monte seu plano em 2 minutos',
    subtitle: 'Você escolhe as etapas, vê o total, e recebe a execução por semanas.',
    etapas: [
      { title: 'Consultoria estratégica', icon: 'ClipboardList' },
      { title: 'Estruturação técnica', icon: 'Settings' },
      { title: 'Estratégia de alcance', icon: 'Target' },
      { title: 'Suporte por 30 dias', icon: 'Headphones' },
    ],
    buttonText: 'Começar',
  },
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function generateWhatsAppMessage(proposal) {
  const lines = ['*Proposta de Serviços E-commerce*', '']

  lines.push('📋 *Consultoria Estratégica*')
  lines.push(`   ${formatCurrency(config.consultoria.price)}`)
  lines.push('')

  if (proposal.estruturacao.length > 0) {
    lines.push('🔧 *Estruturação Técnica*')
    proposal.estruturacao.forEach(serviceId => {
      const service = config.estruturacao.services.find(s => s.id === serviceId)
      if (service) {
        lines.push(`   • ${service.title}: ${formatCurrency(service.price)}`)
      }
    })
    lines.push('')
  }

  if (proposal.estrategia) {
    const estrategia = config.estrategia.options.find(o => o.id === proposal.estrategia)
    if (estrategia) {
      lines.push('🎯 *Estratégia*')
      lines.push(`   ${estrategia.title} - ${estrategia.description}`)
      lines.push('')
    }
  }

  if (proposal.suporte) {
    lines.push('🛠️ *Suporte e Acompanhamento*')
    lines.push(`   ${config.suporte.duration}: ${formatCurrency(config.suporte.price)}`)
    lines.push('')
  }

  lines.push('💰 *Total*')
  if (proposal.couponApplied) {
    lines.push(`   ~~${formatCurrency(proposal.originalTotal)}~~`)
    lines.push(`   Com cupom: ${formatCurrency(proposal.total)}`)
  } else {
    lines.push(`   ${formatCurrency(proposal.total)}`)
  }
  lines.push('')
  lines.push(`📅 *Parcelas*: 4x de ${formatCurrency(proposal.total / 4)}/semana`)

  return lines.join('\n')
}

export function generateWhatsAppUrl(proposal) {
  const message = generateWhatsAppMessage(proposal)
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${config.whatsappNumber}?text=${encodedMessage}`
}

export function generateShareableUrl(proposal, baseUrl) {
  const params = new URLSearchParams()
  params.set('estruturacao', proposal.estruturacao.join(','))
  params.set('estrategia', proposal.estrategia || '')
  params.set('suporte', proposal.suporte ? '1' : '0')
  if (proposal.couponApplied) {
    params.set('cupom', config.coupon.code)
  }
  return `${baseUrl}?${params.toString()}`
}

export function parseShareableUrl(searchParams) {
  const estruturacao = searchParams.get('estruturacao')
  const estrategia = searchParams.get('estrategia')
  const suporte = searchParams.get('suporte')
  const cupom = searchParams.get('cupom')

  return {
    estruturacao: estruturacao ? estruturacao.split(',').filter(Boolean) : [],
    estrategia: estrategia || null,
    suporte: suporte === '1',
    couponApplied: cupom === config.coupon.code,
  }
}

export function calculateTotal(proposal) {
  let total = config.consultoria.price

  proposal.estruturacao.forEach(serviceId => {
    const service = config.estruturacao.services.find(s => s.id === serviceId)
    if (service) {
      total += service.price
    }
  })

  if (proposal.suporte) {
    total += config.suporte.price
  }

  return total
}
