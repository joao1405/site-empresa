'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [modalContent, setModalContent] = useState<'TERMOS' | 'PRIVACIDADE' | null>(null);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "LOADING") return;
    setStatus("LOADING");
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
  const [cookiesAceitos, setCookiesAceitos] = useState(false);

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen font-sans scroll-smooth relative selection:bg-blue-600 selection:text-white">
      
      {/* CABEÇALHO */}
      <header className="bg-slate-950/90 backdrop-blur-md text-white sticky top-0 z-50 shadow-lg border-b border-blue-900/30">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex justify-between items-center">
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
              <li><a href="#contato" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md transition font-semibold shadow-md">Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* HERO BANNER CORPORATIVO */}
      <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 py-24 md:py-32 text-center px-4 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] bg-[size:16px_16px]"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          
          {/* BADGES DE CONFIANÇA E COMPLIANCE */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-6">
            <span className="inline-flex items-center gap-1.5 text-blue-400 font-medium text-xs bg-blue-950/80 px-3.5 py-1.5 rounded-full border border-blue-900/60 shadow-inner">
              🛡️ Conforme LGPD
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium text-xs bg-emerald-950/80 px-3.5 py-1.5 rounded-full border border-emerald-900/60 shadow-inner">
              🔒 SSL Seguro & Criptografado
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-medium text-xs bg-amber-950/80 px-3.5 py-1.5 rounded-full border border-amber-900/60 shadow-inner">
              ⚡ Alta Disponibilidade 24/7
            </span>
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
              A <strong>JL Tecnologia Integrada</strong> é sediada em Paulista - PE e especializada no desenvolvimento de softwares de alta performance e gestão de infraestrutura corporativa de TI. Unimos mais de uma década de experiência prática a arquiteturas de sistemas modernos.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-slate-400">
              Atendemos empresas e operações logísticas que exigem máxima estabilidade, segurança de pátio com CFTV, automação de processos críticos e eliminação absoluta de gargalos tecnológicos.
            </p>
          </div>

        </div>
      </section>

      {/* SEÇÃO DE SERVIÇOS */}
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
                  src="/trans-system.png" 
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

      {/* SEÇÃO DE CONTATO SEGURO E ADEQUADA À LGPD */}
      <section id="contato" className="bg-slate-950 py-24 px-4 relative overflow-hidden border-t border-slate-900">
        <div className="max-w-2xl mx-auto relative z-10 text-center">
          <span className="text-blue-500 font-bold uppercase tracking-widest text-xs bg-blue-950/60 px-3 py-1 rounded-full border border-blue-900/40">
            Canal Seguro & Direto
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-2">
            Solicite uma Análise Técnica
          </h2>
          <p className="text-slate-400 text-sm md:text-base mb-10 max-w-lg mx-auto">
            Preencha o formulário abaixo ou acione nossos canais oficiais para falar diretamente com nossa equipe técnica.
          </p>

          {/* CARTÕES DE ATENDIMENTO DIRETO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-left">
            <a
              href="https://wa.me/5581982066836?text=Olá equipe JL Tecnologia, gostaria de solicitar um atendimento comercial!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-emerald-500/50 p-4 rounded-xl transition flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-950 border border-emerald-800/60 flex items-center justify-center text-emerald-400">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">WhatsApp Comercial</p>
                <p className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
                  (81) 98206-6836
                </p>
              </div>
            </a>

            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-blue-950 border border-blue-800/60 flex items-center justify-center text-blue-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Horário de Atendimento</p>
                <p className="text-sm font-bold text-white">
                  Seg a Sex • 08h às 18h
                </p>
              </div>
            </div>
          </div>
          
          {/* FORMULÁRIO CORPORATIVO */}
          <div className="bg-slate-900/85 backdrop-blur-md p-6 md:p-8 rounded-xl border border-slate-800 shadow-2xl text-left">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Campo Honeypot anti-spam (invisível para usuários reais) */}
              <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nome" className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    Seu Nome *
                  </label>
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
                  <label htmlFor="email" className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    E-mail Corporativo *
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    name="_replyto" 
                    placeholder="seu@empresa.com.br" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition" 
                    required 
                    maxLength={150}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="telefone" className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    Telefone / WhatsApp *
                  </label>
                  <input 
                    type="tel" 
                    id="telefone" 
                    name="telefone" 
                    placeholder="(81) 90000-0000" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition" 
                    required 
                    maxLength={25}
                  />
                </div>
                <div>
                  <label htmlFor="empresa" className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    Nome da Empresa
                  </label>
                  <input 
                    type="text" 
                    id="empresa" 
                    name="empresa" 
                    placeholder="Sua Empresa Ltda" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm transition" 
                    maxLength={100}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="assunto" className="block text-xs font-bold text-slate-400 uppercase mb-1">
                  Solução de Interesse *
                </label>
                <select
                  id="assunto"
                  name="assunto"
                  defaultValue=""
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-white focus:outline-none focus:border-blue-500 text-sm transition"
                >
                  <option value="" disabled className="text-slate-600">Selecione o assunto...</option>
                  <option value="Infraestrutura e Redes">Infraestrutura & Redes Corporativas</option>
                  <option value="Suporte Técnico">Suporte Técnico Especializado</option>
                  <option value="Desenvolvimento Sob Medida">Automação / Software Sob Medida</option>
                </select>
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-xs font-bold text-slate-400 uppercase mb-1">
                  Como podemos ajudar a sua empresa? *
                </label>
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

              {/* CHECKBOX OBRIGATÓRIO DE CONSENTIMENTO LGPD */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="lgpd_consent"
                  name="consentimento_lgpd"
                  value="Aceito"
                  required
                  className="mt-1 w-4 h-4 rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="lgpd_consent" className="text-xs text-slate-400 leading-relaxed cursor-pointer">
                  Concordo com o tratamento dos meus dados pessoais para fins de atendimento comercial, conforme descrito na{' '}
                  <button
                    type="button"
                    onClick={() => setModalContent('PRIVACIDADE')}
                    className="text-blue-400 hover:text-blue-300 underline font-medium"
                  >
                    Política de Privacidade (LGPD)
                  </button>
                  . *
                </label>
              </div>
              
              <button 
                type="submit" 
                disabled={status === 'SUCCESS' || status === 'LOADING'}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-md transition shadow-lg shadow-blue-950 text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === 'LOADING'
                  ? 'Enviando Solicitação...'
                  : status === 'SUCCESS'
                  ? 'Mensagem Enviada com Sucesso!'
                  : 'Enviar Mensagem Segura'}
              </button>

              {status === 'SUCCESS' && (
                <div className="p-4 bg-emerald-950/80 border border-emerald-800 text-emerald-400 rounded-md text-sm text-center">
                  <strong>✅ Mensagem Enviada!</strong> Sua solicitação foi encaminhada com segurança. Entraremos em contato em breve.
                </div>
              )}
              {status === 'ERROR' && (
                <div className="p-4 bg-rose-950/80 border border-rose-800 text-rose-400 rounded-md text-sm text-center">
                  <strong>❌ Erro ao enviar.</strong> Ocorreu uma falha no processamento. Se preferir, nos acione diretamente pelo WhatsApp!
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* RODAPÉ CORPORATIVO */}
      <footer className="bg-slate-950 text-slate-500 py-8 text-center text-xs border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center justify-center gap-2">
          <p className="text-slate-400 leading-relaxed">
            &copy; 2026 JL Tecnologia Integrada • Paulista - PE. Todos os direitos reservados.
          </p>
          <p className="text-slate-500 text-[11px]">
            Soluções em Infraestrutura de TI, Suporte Avançado e Automação de Sistemas Logísticos.
          </p>
          <div className="flex gap-4 mt-2">
            <button onClick={() => setModalContent('TERMOS')} className="hover:text-blue-400 transition underline">
              Termos de Uso
            </button>
            <button onClick={() => setModalContent('PRIVACIDADE')} className="hover:text-blue-400 transition underline">
              Política de Privacidade (LGPD)
            </button>
          </div>
        </div>
      </footer>

      {/* MODAL INTERATIVO (TERMOS E LGPD) */}
      {modalContent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg max-w-3xl w-full max-h-[85vh] overflow-y-auto relative text-left shadow-2xl">
            <button 
              onClick={() => setModalContent(null)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full bg-slate-800/60"
            >
              ✕
            </button>
            
            {modalContent === 'TERMOS' ? (
              <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                <h3 className="text-2xl font-bold text-white mb-2 border-b border-slate-800 pb-3">Termos de Uso e Condições Gerais</h3>
                
                <p className="text-xs text-slate-400">
                  <strong>JL TECNOLOGIA INTEGRADA</strong> | Sede Operacional: Paulista - PE
                </p>

                <h4 className="text-white font-semibold pt-2">1. Objeto e Aceitação</h4>
                <p>
                  Estes Termos de Uso regem o acesso e a utilização do site institucional da JL Tecnologia Integrada. Ao acessar ou navegar pelo site, o usuário expressa sua concordância integral com estes termos. Caso não concorde, recomenda-se a interrupção imediata do uso.
                </p>

                <h4 className="text-white font-semibold pt-2">2. Propriedade Intelectual</h4>
                <p>
                  Todo o conteúdo disponibilizado neste portal — incluindo textos, logotipos, marcas, imagens dos sistemas (REVERTA, TRANSP), códigos-fonte e identidade visual — é de propriedade exclusiva da JL Tecnologia Integrada ou licenciado legalmente, sendo protegido pelas leis de direitos autorais e propriedade industrial. É expressamente proibida a reprodução, modificação ou uso comercial sem autorização prévia por escrito.
                </p>

                <h4 className="text-white font-semibold pt-2">3. Limitação de Responsabilidade</h4>
                <p>
                  As informações disponibilizadas neste site possuem caráter institucional e comercial. A contratação de serviços de infraestrutura, suporte ou licenciamento de softwares é formalizada estritamente por meio de contratos comerciais específicos firmados entre as partes.
                </p>

                <h4 className="text-white font-semibold pt-2">4. Legislação e Foro</h4>
                <p>
                  Estes termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de Paulista, Estado de Pernambuco, para dirimir quaisquer litígios oriundos deste instrumento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                <h3 className="text-2xl font-bold text-white mb-2 border-b border-slate-800 pb-3">Política de Privacidade e LGPD</h3>
                
                <p className="text-xs text-slate-400">
                  Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD), a <strong>JL Tecnologia Integrada</strong>, sediada em Paulista - PE, apresenta seu compromisso com a segurança e a transparência no tratamento dos dados pessoais.
                </p>

                <h4 className="text-white font-semibold pt-2">1. Dados Coletados e Finalidade</h4>
                <p>
                  Coletamos apenas os dados estritamente necessários fornecidos voluntariamente por meio do formulário de contato (Nome, E-mail corporativo, Nome da Empresa e Mensagem). Esses dados são utilizados unicamente para:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-400">
                  <li>Responder a solicitações de suporte, orçamentos ou análises técnicas;</li>
                  <li>Estabelecer comunicação comercial pertinente entre a empresa e o cliente.</li>
                </ul>

                <h4 className="text-white font-semibold pt-2">2. Compartilhamento de Dados</h4>
                <p>
                  Os dados enviados no formulário de contato são processados com segurança por meio da infraestrutura do Formspree, operando sob rígidos padrões de confidencialidade. A JL Tecnologia Integrada não comercializa, aluga ou cede dados pessoais a terceiros.
                </p>

                <h4 className="text-white font-semibold pt-2">3. Direitos do Titular (Art. 18 da LGPD)</h4>
                <p>
                  O usuário, na qualidade de titular dos dados, pode a qualquer momento solicitar:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-400">
                  <li>Confirmação da existência de tratamento de dados;</li>
                  <li>Acesso aos dados coletados;</li>
                  <li>Correção de dados incompletos ou desatualizados;</li>
                  <li>Eliminação dos dados tratados com seu consentimento.</li>
                </ul>

                <h4 className="text-white font-semibold pt-2">4. Canal de Contato com o Encarregado (DPO)</h4>
                <p>
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato com nossa equipe através do formulário oficial deste portal ou pelo WhatsApp comercial disponível no canto inferior da tela.
                </p>
              </div>
            )}
            
            <button 
              onClick={() => setModalContent(null)} 
              className="mt-6 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 px-4 rounded-md w-full text-center transition text-sm uppercase tracking-wider"
            >
              Fechar e Retornar ao Site
            </button>
          </div>
        </div>
      )}
      {/* AVISO DE COOKIES / LGPD (BANNER INFERIOR) */}
      {!cookiesAceitos && (
        <div className="fixed bottom-24 left-4 right-4 md:left-6 md:right-auto md:max-w-md bg-slate-950 border border-slate-800 p-4 rounded-xl shadow-2xl z-50 flex flex-col gap-3 text-left">
          <p className="text-xs text-slate-300 leading-relaxed">
            Utilizamos cookies essenciais para garantir o funcionamento seguro do site. Consulte nossa{' '}
            <button onClick={() => setModalContent('PRIVACIDADE')} className="text-blue-400 hover:text-blue-300 underline font-medium">
              Política de Privacidade (LGPD)
            </button>
            .
          </p>
          <div className="flex gap-2 justify-end">
            <button 
              onClick={() => setCookiesAceitos(true)} 
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs py-2 px-4 rounded transition w-full cursor-pointer"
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