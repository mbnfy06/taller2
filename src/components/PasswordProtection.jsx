import { useState } from 'react'
import { motion } from 'framer-motion'
import { Wrench, Lock, ArrowRight, Loader2 } from 'lucide-react'

export default function PasswordProtection({ onUnlock }) {
    const [password, setPassword] = useState('')
    const [error, setError] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [shake, setShake] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!password.trim()) return
        setIsLoading(true)
        setError(false)

        // Simulación de verificación
        setTimeout(() => {
            if (password === 'cvodemo123') {
                setIsLoading(false)
                onUnlock()
            } else {
                setIsLoading(false)
                setError(true)
                setShake(true)
                setTimeout(() => setShake(false), 600)
            }
        }, 800)
    }

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#121212] overflow-hidden font-heading">

            {/* ─── Background Elements ─── */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Diagonal Industrial Stripes Pattern */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 0, transparent 50%)',
                        backgroundSize: '20px 20px'
                    }}
                />

                {/* Red Glow Spotlights */}
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px]" />
            </div>

            {/* ─── Main Content Card ─── */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-sm mx-4"
            >
                {/* Industrial Border Card */}
                <div className="bg-[#1A1A1A] border border-white/10 rounded-sm p-1 shadow-2xl">
                    <div className="relative bg-[#121212] border border-white/5 p-8 md:p-10 overflow-hidden">

                        {/* Decorative Corner Accents */}
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-accent/50" />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-brand-accent/50" />

                        {/* Logo Section */}
                        <div className="flex flex-col items-center mb-10 text-center space-y-4">
                            <div className="w-16 h-16 bg-brand-accent/10 rounded-sm flex items-center justify-center border border-brand-accent/20 mb-2">
                                <Wrench className="w-8 h-8 text-brand-accent" strokeWidth={1.5} />
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold tracking-tight text-white uppercase">TALLER MECÁNICO <span className="text-brand-accent">CVO</span></h1>
                                <p className="text-xs text-white/40 tracking-[0.2em] uppercase mt-2 font-medium">Acceso Restringido</p>
                            </div>
                        </div>

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <motion.div
                                animate={shake ? { x: [-4, 4, -4, 4, 0] } : {}}
                                transition={{ duration: 0.4 }}
                            >
                                <div className="space-y-2">
                                    <label htmlFor="password" class="sr-only">Contraseña</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-brand-accent transition-colors duration-300" />
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => {
                                                setPassword(e.target.value)
                                                if (error) setError(false)
                                            }}
                                            placeholder="CONTRASEÑA"
                                            className={`w-full bg-[#1A1A1A] text-white placeholder:text-white/20 text-center tracking-[0.2em] text-sm font-medium py-4 px-10 border-b-2 transition-all duration-300 outline-none
                                                ${error
                                                    ? 'border-brand-accent text-brand-accent'
                                                    : 'border-white/10 focus:border-brand-accent focus:bg-[#202020]'
                                                }
                                            `}
                                        />
                                    </div>
                                    {error && (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-[10px] text-brand-accent text-center font-mono uppercase tracking-widest pt-2"
                                        >
                                            Invalido: Intente de nuevo
                                        </motion.p>
                                    )}
                                </div>
                            </motion.div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full group bg-white hover:bg-brand-accent text-brand-black hover:text-white font-bold uppercase text-xs tracking-[0.15em] py-4 px-6 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        <span>Entrar</span>
                                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Brand Footer */}
                <div className="mt-8 text-center opacity-30 hover:opacity-100 transition-opacity duration-500">
                    <p className="text-[9px] text-white tracking-[0.2em] font-mono">
                        POWERED BY MBN!FY STUDIO
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
