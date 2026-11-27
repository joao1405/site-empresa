'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [status, setStatus] = useState<'IDLE' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [modalContent, setModalContent] = useState<'TERMOS' | 'PRIVACIDADE' | null>(null);
  const [cookiesAceitos, setCookiesAceitos] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const dados = new FormData(form);

    try {
      const resposta = await fetch('https://formspree.io/f/xwprynpz', {
        method: 'POST',
        body: dados,
        headers: { 'Accept': 'application/json' }
      });

      if (resposta.ok) {
        setStatus('SUCCESS');
        form.reset();
        setTimeout(() => setStatus('IDLE'), 6000);
      } else {
        setStatus('ERROR');
      }
    } catch (_erro) {
      setStatus('ERROR');
    }
  };

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen font-sans scroll-smooth relative">
      
      {/* CABEÇALHO */}
      <header className="bg-slate-950/90 backdrop-blur text-white sticky top-0 z-50 shadow-lg border-b border-blue-900/30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image 
              src="/logo.png" 
              alt="Logo JL Tecnologia Integrada" 
              width={45} 
              height={45} 
              className="object-contain"
            />
            <div className="text-xl font-black tracking-wider hidden sm:block">
              <span className="text-blue-500">JL</span> 
              <span className="text-slate-300 font-light text-sm border-l border-slate-700 pl-2 ml-2">TECNOLOGIA INTEGRADA</span>
            </div>
          </div>
          <nav>
            <ul className="flex items-center space-x-4 md:space-x-6 text-sm md:text-base">
              <li><a href="#sobre" className="text-slate-400 hover:text-blue-400 transition">Quem Somos</a></li>
              <li><a href="#servicos" className="text-slate-400 hover:text-blue-400 transition">Serviços</a></li>
              <li><a href="#projetos" className="text-slate-400 hover:text-blue-400 transition">Sistemas</a></li>
              <li><a href="#depoimentos" className="text-slate-400 hover:text-blue-400 transition">Avaliações</a></li>
              <li><a href="#contato" className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-md transition font-semibold shadow-md">Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* HERO BANNER CORPORATIVO */}
      <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 py-24 md:py-32 text-center px-4 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] bg-[size:16px_16px]"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 text-blue-400 font-semibold uppercase tracking-wider text-xs md:text-sm bg-blue-950/80 px-4 py-1.5 rounded-full border border-blue-900/60 mb-6 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Excelência em Infraestrutura e Automação Corporativa
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent leading-tight">
            Tecnologia Robusta e Sistemas Inteligentes para o seu Negócio
          </h1>

          <p className="text-base md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Garantimos estabilidade de redes, segurança operacional avançada e soluções de software sob medida para eliminar gargalos da sua operação.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#contato" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-md text-base shadow-xl shadow-blue-950/60 transition transform hover:-translate-y-0.5">
              Solicitar Análise Técnica
            </a>
            <a href="#projetos" className="w-full sm:w-auto bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-semibold px-8 py-4 rounded-md text-base border border-slate-700 transition">
              Conhecer Sistemas
            </a>
          </div>

          {/* MÉTRICAS CORPORATIVAS */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-slate-800/80 max-w-3xl mx-auto text-center">
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-blue-400">+10</p>
              <p className="text-xs md:text-sm text-slate-400 mt-1">Anos de Experiência</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-emerald-400">100%</p>
              <p className="text-xs md:text-sm text-slate-400 mt-1">Foco em Performance</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-3xl md:text-4xl font-extrabold text-blue-400">24/7</p>
              <p className="text-xs md:text-sm text-slate-400 mt-1">Suporte e Soluções</p>
            </div>
          </div>

        </div>
      </section>

      {/* QUEM SOMOS / EMPRESA */}
      <section id="sobre" className="py-24 px-4 max-w-6xl mx-auto">
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          
          <div className="md:col-span-1 flex flex-col items-center justify-center text-center bg-slate-900/90 p-8 rounded-xl border border-slate-800 shadow-inner">
            <div className="relative w-36 h-36 flex items-center justify-center p-3 mb-4">
              <Image 
                src="/logo.png" 
                alt="Logo JL Tecnologia Integrada" 
                width={130} 
                height={130} 
                className="object-contain drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              />
            </div>
            <h3 className="text-lg font-bold text-white tracking-wide">JL Tecnologia</h3>
            <p className="text-xs text-blue-400 uppercase tracking-widest font-semibold mt-1">Integrada & Sistemas</p>
          </div>

          <div className="md:col-span-2 space-y-4 text-slate-300">
            <span className="text-blue-500 font-bold uppercase tracking-widest text-xs">Quem Somos</span>
            <h2 className="text-3xl font-extrabold text-white">Parceiro estratégico em TI e inovação para o seu negócio</h2>
            <p className="text-sm md:text-base leading-relaxed text-slate-300">
              A <strong>JL Tecnologia Integrada</strong> é uma empresa especializada no desenvolvimento de softwares de alta performance e gestão de infraestrutura corporativa de TI. Unimos mais de uma década de experiência prática a arquiteturas de sistemas modernos.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-slate-400">
              Atendemos empresas e operações logísticas que exigem máxima estabilidade, segurança de pátio com CFTV, automação de processos críticos e eliminação absoluta de gargalos tecnológicos.
            </p>
          </div>

        </div>
      </section>

      {/* SEÇÃO DE SERVIÇOS COM IMAGENS ILUSTRATIVAS NOS CARDS */}
      <section id="servicos" className="bg-slate-950 py-24 px-4 border-t border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-500 font-bold uppercase tracking-widest text-xs bg-blue-950/60 px-3 py-1 rounded-full border border-blue-900/40">Nossas Soluções</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-3">Infraestrutura e Sistemas de Alto Padrão</h2>
            <p className="text-slate-400 text-sm md:text-base">Garantia de conformidade operacional, segurança de dados e eliminação total de gargalos tecnológicos.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* CARD 1 */}
            <div className="bg-slate-900/90 backdrop-blur rounded-xl border border-slate-800 hover:border-blue-500/60 transition-all duration-300 flex flex-col justify-between group shadow-xl overflow-hidden">
              <div className="p-6 pb-2">
                <div className="text-blue-400 text-2xl mb-3"></div>
                <h3 className="text-xl font-bold mb-2 text-white">Infraestrutura & Redes</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Projetos e execução de cabeamento estruturado, configuração avançada de servidores Linux/Windows e gerenciamento seguro de ativos de rede.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300 pb-4">
                  <li className="flex items-center gap-2">✓ Servidores de Alta Disponibilidade</li>
                  <li className="flex items-center gap-2">✓ Segurança e Firewall Corporativo</li>
                  <li className="flex items-center gap-2">✓ Organização e Cabeamento de Pátio</li>
                </ul>
              </div>
              <div className="w-full h-36 relative border-t border-slate-800/80">
                <Image 
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=500" 
                  alt="Infraestrutura e Redes" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-slate-900/90 backdrop-blur rounded-xl border border-slate-800 hover:border-blue-500/60 transition-all duration-300 flex flex-col justify-between group shadow-xl overflow-hidden">
              <div className="p-6 pb-2">
                <div className="text-blue-400 text-2xl mb-3"></div>
                <h3 className="text-xl font-bold mb-2 text-white">Suporte Técnico</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Atendimento ágil de níveis 1 e 2 em hardware e software. Manutenção preventiva e corretiva com foco absoluto na continuidade do seu negócio.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300 pb-4">
                  <li className="flex items-center gap-2">✓ Atendimento Rápido e Eficiente</li>
                  <li className="flex items-center gap-2">✓ Manutenção de Computadores e Ativos</li>
                  <li className="flex items-center gap-2">✓ Garantia de Continuidade Operacional</li>
                </ul>
              </div>
              <div className="w-full h-36 relative border-t border-slate-800/80">
                <Image 
                  src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=500" 
                  alt="Suporte Técnico" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
            </div>

            {/* CARD 3 */}
            <div className="bg-slate-900/90 backdrop-blur rounded-xl border border-slate-800 hover:border-blue-500/60 transition-all duration-300 flex flex-col justify-between group shadow-xl overflow-hidden">
              <div className="p-6 pb-2">
                <div className="text-blue-400 text-2xl mb-3"></div>
                <h3 className="text-xl font-bold mb-2 text-white">Automação & Sistemas</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Desenvolvimento sob medida em PHP, JavaScript e SQL. Criação de dashboards gerenciais, relatórios automáticos e ferramentas logísticas.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300 pb-4">
                  <li className="flex items-center gap-2">✓ Softwares Exclusivos para Logística</li>
                  <li className="flex items-center gap-2">✓ Dashboards de KPIs em Tempo Real</li>
                  <li className="flex items-center gap-2">✓ Automação de Processos Administrativos</li>
                </ul>
              </div>
              <div className="w-full h-36 relative border-t border-slate-800/80">
                <Image 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=500" 
                  alt="Automação e Sistemas" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEÇÃO DE SISTEMAS / PROJETOS DESTACADOS */}
      <section id="projetos" className="py-24 px-4 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-blue-500 font-bold uppercase tracking-widest text-xs bg-blue-950/60 px-3 py-1 rounded-full border border-blue-900/40">Nossos Softwares</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-2">Sistemas de Alta Performance</h2>
          <p className="text-slate-400 text-sm md:text-base">Soluções tecnológicas robustas desenvolvidas para trazer inteligência e controle total à sua operação.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* CARD REVERTA */}
          <div className="bg-slate-950 p-6 rounded-xl border border-blue-500/40 flex flex-col justify-between shadow-2xl shadow-blue-950/30">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-800">Destaque • Logística Reversa</span>
              <h3 className="text-xl font-bold mt-3 mb-2 text-white">REVERTA | Gestão Inteligente</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Sistema avançado para controle, rastreabilidade e eficiência em devoluções logísticas. Conta com dashboard operacional em tempo real, gestão multi-filial e relatórios dinâmicos.
              </p>
            </div>
            <div>
              <div className="w-full h-44 relative rounded-lg overflow-hidden border border-slate-800 mb-4 bg-slate-900">
                <Image 
                  src="/reverta-system.png" 
                  alt="REVERTA - Sistema de Gestão Inteligente de Devoluções" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition duration-500" 
                />
              </div>
              <a 
                href="https://wa.me/5581982066836?text=Olá equipe JL Tecnologia, vi o sistema REVERTA no site e gostaria de saber mais sobre essa solução!" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-4 rounded-md text-sm transition"
              >
                Conhecer o REVERTA
              </a>
            </div>
          </div>

          {/* CARD TRANSP */}
          <div className="bg-slate-950 p-6 rounded-xl border border-blue-500/40 flex flex-col justify-between shadow-2xl shadow-blue-950/30">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-950/80 px-2.5 py-1 rounded border border-amber-800">Sistema • Logística & Pátio</span>
              <h3 className="text-xl font-bold mt-3 mb-2 text-white">Plataforma TRANSP | Logística & Gestão</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Painel operacional integrado para controle de acessos de pátio, acompanhamento de recebimentos e lançamento de cargas. Visibilidade total de KPIs táticos.
              </p>
            </div>
            <div>
              <div className="w-full h-44 relative rounded-lg overflow-hidden border border-slate-800 mb-4 bg-slate-900">
                <Image 
                  src="/transp-system.png" 
                  alt="Plataforma TRANSP - Gestão de Transportes e Distribuição" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition duration-500" 
                />
              </div>
              <a 
                href="https://wa.me/5581982066836?text=Olá equipe JL Tecnologia, vi a Plataforma TRANSP no site e gostaria de saber mais sobre o controle logístico!" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-4 rounded-md text-sm transition"
              >
                Conhecer o TRANSP
              </a>
            </div>
          </div>

          {/* CARD SISTEMA DE FRETES */}
          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-950 px-2.5 py-1 rounded">Sistema • Gestão de Fretes</span>
              <h3 className="text-xl font-bold mt-3 mb-2 text-white">Sistema Inteligente de Fretes</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Desenvolvido para gestão rigorosa do fluxo de fretes, contendo cadastro por cidades, regras de reajuste dinâmico e relatórios estruturados de auditoria.
              </p>
            </div>
            <div>
              <div className="w-full h-44 relative rounded-lg overflow-hidden border border-slate-800 mb-4">
                <Image 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600" 
                  alt="Finanças e Gráficos" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover grayscale hover:grayscale-0 transition duration-500" 
                />
              </div>
              <a 
                href="https://wa.me/5581982066836?text=Olá equipe JL Tecnologia, gostaria de saber mais sobre o Sistema Inteligente de Fretes!" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-2.5 px-4 rounded-md text-sm transition border border-slate-700"
              >
                Solicitar Detalhes
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO: AVALIAÇÃO DOS CLIENTES */}
      <section id="depoimentos" className="bg-slate-950/60 py-24 px-4 border-t border-b border-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-blue-500 font-bold uppercase tracking-widest text-xs bg-blue-950/60 px-3 py-1 rounded-full border border-blue-900/40">Depoimentos</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-2">O que dizem nossos clientes</h2>
          <p className="text-slate-400 mb-16 text-sm md:text-base">A confiança de quem vivencia a estabilidade tecnológica no dia a dia.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 flex flex-col justify-between shadow-lg">
              <div className="text-amber-400 mb-3 tracking-widest">⭐⭐⭐⭐⭐</div>
              <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">
                &quot;O suporte da JL mudou nossa rotina operacional. Antes tínhamos quedas frequentes de rede que paravam o faturamento, hoje o ambiente é 100% estável.&quot;
              </p>
              <div>
                <h4 className="text-white font-bold text-sm">Ricardo Mendes</h4>
                <p className="text-xs text-slate-500">Diretor de Operações Administrativas</p>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 flex flex-col justify-between shadow-lg">
              <div className="text-amber-400 mb-3 tracking-widest">⭐⭐⭐⭐⭐</div>
              <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">
                &quot;A customização do painel de logística eliminou as planilhas paralelas que geravam erros de lançamento. Uma automação fantástica sob medida.&quot;
              </p>
              <div>
                <h4 className="text-white font-bold text-sm">Marcos Silva</h4>
                <p className="text-xs text-slate-500">Supervisor de Distribuição & Logística</p>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 flex flex-col justify-between shadow-lg">
              <div className="text-amber-400 mb-3 tracking-widest">⭐⭐⭐⭐⭐</div>
              <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">
                &quot;Contratamos o serviço de reestruturação de servidores e câmeras de monitoramento (CFTV). Serviço ágil, limpo e de altíssima competência técnica.&quot;
              </p>
              <div>
                <h4 className="text-white font-bold text-sm">Carla Vasconcelos</h4>
                <p className="text-xs text-slate-500">Gerente Geral de Pátio Atacadista</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE CONTATO SEGURO */}
      <section id="contato" className="bg-slate-950 py-24 px-4 relative overflow-hidden border-t border-slate-900">
        <div className="max-w-2xl mx-auto relative z-10 text-center">
          <span className="text-blue-500 font-bold uppercase tracking-widest text-xs bg-blue-950/60 px-3 py-1 rounded-full border border-blue-900/40">Canal Seguro & Direto</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-2">Solicite uma Análise Técnica</h2>
          <p className="text-slate-400 text-sm md:text-base mb-10 max-w-lg mx-auto">
            Preencha o formulário abaixo para enviar sua solicitação de forma segura diretamente à nossa equipe técnica.
          </p>
          
          <div className="bg-slate-900/85 backdrop-blur p-6 md:p-8 rounded-xl border border-slate-800 shadow-2xl text-left">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nome" className="block text-xs font-bold text-slate-400 uppercase mb-1">Seu Nome *</label>
                  <input 
                    type="text" 
                    id="nome" 
                    name="nome" 
                    placeholder="Ex: Carlos Eduardo" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition" 
                    required 
                    maxLength={100}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-400 uppercase mb-1">E-mail Corporativo *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="_replyto" 
                    placeholder="seu@email.com" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition" 
                    required 
                    maxLength={150}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="empresa" className="block text-xs font-bold text-slate-400 uppercase mb-1">Nome da Empresa (Opcional)</label>
                <input 
                  type="text" 
                  id="empresa" 
                  name="empresa" 
                  placeholder="Sua Empresa Ltda" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition" 
                  maxLength={100}
                />
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-xs font-bold text-slate-400 uppercase mb-1">Como podemos ajudar a sua empresa? *</label>
                <textarea 
                  id="mensagem" 
                  name="mensagem" 
                  rows={4} 
                  placeholder="Descreva brevemente sua necessidade de infraestrutura ou software..." 
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition resize-none" 
                  required
                  maxLength={1000}
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={status === 'SUCCESS'}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3.5 px-6 rounded-md transition shadow-lg shadow-blue-950 text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === 'SUCCESS' ? 'Mensagem Enviada com Sucesso!' : 'Enviar Mensagem Segura'}
              </button>

              {status === 'SUCCESS' && (
                <div className="p-4 bg-emerald-950/80 border border-emerald-800 text-emerald-400 rounded-md text-sm text-center">
                  <strong>✅ Mensagem Enviada!</strong> Sua solicitação foi encaminhada com segurança. Entraremos em contato em breve.
                </div>
              )}
              {status === 'ERROR' && (
                <div className="p-4 bg-rose-950/80 border border-rose-800 text-rose-400 rounded-md text-sm text-center">
                  <strong>❌ Erro ao enviar.</strong> Ocorreu uma falha no processamento. Se preferir, nos acione diretamente pelo WhatsApp flutuante!
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-slate-950 text-slate-500 py-8 text-center text-xs border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <p>&copy; 2026 JL Tecnologia Integrada. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <button onClick={() => setModalContent('TERMOS')} className="hover:text-blue-400 transition underline">
              Termos de Uso
            </button>
            <button onClick={() => setModalContent('PRIVACIDADE')} className="hover:text-blue-400 transition underline">
              Política de Privacidade
            </button>
          </div>
        </div>
      </footer>

      {/* MODAL INTERATIVO */}
      {modalContent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto relative text-left shadow-2xl">
            <button onClick={() => setModalContent(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold">✕</button>
            
            {modalContent === 'TERMOS' ? (
              <div>
                <h3 className="text-xl font-bold text-white mb-4 border-b border-slate-800 pb-2">Termos de Uso</h3>
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p><strong>1. Aceitação dos Termos:</strong> Ao acessar o site da JL Tecnologia Integrada, você concorda em cumprir estes termos de serviço e todas as leis aplicáveis.</p>
                  <p><strong>2. Uso de Licença:</strong> O conteúdo deste site é de propriedade intelectual da JL Tecnologia Integrada. É proibida a reprodução para fins comerciais sem autorização.</p>
                  <p><strong>3. Prestação de Serviços:</strong> As informações têm caráter corporativo e institucional. Escopos técnicos de projetos são definidos estritamente em contratos formais.</p>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold text-white mb-4 border-b border-slate-800 pb-2">Política de Privacidade (LGPD)</h3>
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p><strong>1. Coleta de Dados:</strong> Coletamos apenas as informações preenchidas voluntariamente no formulário de contato (Nome e E-mail).</p>
                  <p><strong>2. Finalidade:</strong> Esses dados são usados exclusivamente para responder ao seu contato e enviar as propostas solicitadas.</p>
                  <p><strong>3. Compartilhamento:</strong> A JL Tecnologia Integrada assume o compromisso de nunca vender ou compartilhar seus dados pessoais com terceiros.</p>
                </div>
              </div>
            )}
            <button onClick={() => setModalContent(null)} className="mt-6 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded w-full text-center transition">Fechar</button>
          </div>
        </div>
      )}

      {/* AVISO DE COOKIES / LGPD (BANNER INFERIOR) */}
      {!cookiesAceitos && (
        <div className="fixed bottom-24 left-4 right-4 md:left-6 md:right-auto md:max-w-md bg-slate-950 border border-slate-800 p-4 rounded-xl shadow-2xl z-50 flex flex-col gap-3 text-left">
          <p className="text-xs text-slate-300 leading-relaxed">
            Utilizamos cookies para melhorar sua experiência em nosso site e analisar o tráfego. Ao continuar navegando, você concorda com nossa <button onClick={() => setModalContent('PRIVACIDADE')} className="text-blue-400 underline">Política de Privacidade</button>.
          </p>
          <div className="flex gap-2 justify-end">
            <button 
              onClick={() => setCookiesAceitos(true)} 
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs py-2 px-4 rounded transition w-full"
            >
              Aceitar e Fechar
            </button>
          </div>
        </div>
      )}

      {/* BOTÃO FLUTUANTE DO WHATSAPP COM LOGO SVG OFICIAL */}
      <a 
        href="https://wa.me/5581982066836?text=Olá equipe JL Tecnologia, gostaria de solicitar uma demonstração ou orçamento para minha empresa!" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition transform hover:scale-110 border-2 border-emerald-400"
        aria-label="Falar no WhatsApp"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
        </svg>
      </a>

    </div>
  );
}