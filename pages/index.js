import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import Stepper from '@components/Stepper'
import Summary from '@components/Summary'
import LandingStep from '@components/steps/LandingStep'
import ConsultoriaStep from '@components/steps/ConsultoriaStep'
import EstruturacaoStep from '@components/steps/EstruturacaoStep'
import EstrategiaStep from '@components/steps/EstrategiaStep'
import SuporteStep from '@components/steps/SuporteStep'
import ResumoStep from '@components/steps/ResumoStep'

import { config, calculateTotal, parseShareableUrl } from '../lib/config'

export default function Home() {
  const router = useRouter()
  const [started, setStarted] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [estruturacao, setEstruturacao] = useState([])
  const [estrategia, setEstrategia] = useState(null)
  const [suporte, setSuporte] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState('')
  const [estrategiaError, setEstrategiaError] = useState('')
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (router.isReady && Object.keys(router.query).length > 0) {
      const parsed = parseShareableUrl(new URLSearchParams(router.asPath.split('?')[1] || ''))
      if (parsed.estruturacao.length > 0 || parsed.estrategia || parsed.suporte) {
        setEstruturacao(parsed.estruturacao)
        setEstrategia(parsed.estrategia)
        setSuporte(parsed.suporte)
        setCouponApplied(parsed.couponApplied)
        if (parsed.couponApplied) {
          setCouponCode(config.coupon.code)
        }
        setStarted(true)
        setCurrentStep(4)
      }
    }
  }, [router.isReady, router.asPath])

  const originalTotal = calculateTotal({ estruturacao, estrategia, suporte })
  const total = couponApplied ? config.coupon.fixedPrice : originalTotal

  const handleToggleEstruturacao = (serviceId) => {
    setEstruturacao(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    )
  }

  const handleApplyCoupon = () => {
    setCouponError('')
    if (couponCode === config.coupon.code) {
      setCouponApplied(true)
    } else {
      setCouponError('Cupom inválido')
      setCouponApplied(false)
    }
  }

  const handleNext = () => {
    if (currentStep === 2 && !estrategia) {
      setEstrategiaError('Selecione uma estratégia para continuar')
      return
    }
    setEstrategiaError('')
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleStart = () => {
    setStarted(true)
    setCurrentStep(0)
  }

  if (!started) {
    return (
      <>
        <Head>
          <title>Monte seu Plano de E-commerce</title>
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50">
          <LandingStep onStart={handleStart} />
        </div>
      </>
    )
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <ConsultoriaStep />
      case 1:
        return (
          <EstruturacaoStep
            selected={estruturacao}
            onToggle={handleToggleEstruturacao}
          />
        )
      case 2:
        return (
          <EstrategiaStep
            selected={estrategia}
            onSelect={setEstrategia}
            error={estrategiaError}
          />
        )
      case 3:
        return (
          <SuporteStep
            enabled={suporte}
            onToggle={() => setSuporte(prev => !prev)}
          />
        )
      case 4:
        return (
          <ResumoStep
            estruturacao={estruturacao}
            estrategia={estrategia}
            suporte={suporte}
            total={total}
            originalTotal={originalTotal}
            couponApplied={couponApplied}
          />
        )
      default:
        return null
    }
  }

  return (
    <>
      <Head>
        <title>Monte seu Plano de E-commerce</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50">
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="123 VENDER"
                  width={100}
                  height={50}
                  className="object-contain"
                />
              </div>
            </div>
            <Stepper currentStep={currentStep} />
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className={`flex-1 ${isMobile ? 'pb-32' : ''}`}>
              <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
                {renderStep()}

                {currentStep < 4 && (
                  <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                    <button
                      onClick={handleBack}
                      disabled={currentStep === 0}
                      className={`
                        flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium
                        transition-colors
                        ${currentStep === 0
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-gray-600 hover:bg-gray-100'
                        }
                      `}
                    >
                      <ArrowLeft size={18} />
                      <span>Voltar</span>
                    </button>

                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-2.5 bg-accent-500 text-white rounded-lg font-medium hover:bg-accent-600 transition-colors"
                    >
                      <span>Próximo</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {!isMobile && currentStep < 4 && (
              <div className="w-80 flex-shrink-0">
                <Summary
                  estruturacao={estruturacao}
                  estrategia={estrategia}
                  suporte={suporte}
                  total={total}
                  originalTotal={originalTotal}
                  couponApplied={couponApplied}
                  couponCode={couponCode}
                  onCouponChange={setCouponCode}
                  onApplyCoupon={handleApplyCoupon}
                  couponError={couponError}
                  isMobile={false}
                />
              </div>
            )}
          </div>
        </main>

        {isMobile && currentStep < 4 && (
          <Summary
            estruturacao={estruturacao}
            estrategia={estrategia}
            suporte={suporte}
            total={total}
            originalTotal={originalTotal}
            couponApplied={couponApplied}
            couponCode={couponCode}
            onCouponChange={setCouponCode}
            onApplyCoupon={handleApplyCoupon}
            couponError={couponError}
            isMobile={true}
          />
        )}
      </div>
    </>
  )
}
