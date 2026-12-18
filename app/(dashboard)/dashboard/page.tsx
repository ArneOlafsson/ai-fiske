'use client';

import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { Button, Card } from "@/components/ui/primitives";
import Link from "next/link";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Camera, MapPin, MessageCircle, Users, Crown, Zap, Lightbulb, Anchor, Sparkles, ArrowRight, Cloud, ArrowUpRight, Wind, Droplets, Download } from "lucide-react";

export default function Dashboard() {
    const { profile, loading } = useAuth();
    const [showAnimalDeliAd, setShowAnimalDeliAd] = useState(false);

    useEffect(() => {
        if (!db) return;
        const unsub = onSnapshot(
            doc(db, "config", "app"),
            (snap) => {
                if (snap.exists()) {
                    setShowAnimalDeliAd(snap.data()?.showAnimalDeliAd === true);
                }
            },
            () => {}
        );
        return () => unsub();
    }, []);

    if (loading) return null;

    const isPremium = profile?.isPremium;
    const userName = profile?.displayName || 'Test';

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-10">
            <header className="space-y-2">
                <h2 className="text-primary font-bold text-xs tracking-widest uppercase">Välkommen tillbaka</h2>
                <h1 className="text-4xl md:text-5xl font-serif text-white">Hej, {userName}.</h1>
                <p className="text-muted-foreground text-lg">Vad vill du göra idag?</p>
            </header>

            {/* Nyhet: Ladda ner Bertlids Fiskeapp 2027 i App Store & Google Play */}
            <div className="bg-gradient-to-r from-[#0B1E2D] via-[#132738] to-[#1E3A54] border-2 border-amber-500/80 rounded-2xl p-5 shadow-xl space-y-4">
                <div className="flex items-start gap-3">
                    <div className="bg-amber-500/20 p-2.5 rounded-xl border border-amber-500/40 shrink-0">
                        <Crown className="w-6 h-6 text-amber-400" />
                    </div>
                    <div className="space-y-1">
                        <span className="inline-block bg-amber-500 text-[#0B1E2D] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                            NYHET – VERSION 2027 ÄR LIVE!
                        </span>
                        <h3 className="text-white font-bold text-lg md:text-xl">
                            Bertlids Fiskeapp finns nu i App Store & Google Play! 🎣
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Ladda ner vår nya riktiga mobilapp gratis och logga in med <strong>samma e-postadress och lösenord</strong> som du använder här – ditt konto och din PRO-status följer med automatiskt!
                        </p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                        href="https://apps.apple.com/se/app/bertlids-fiskeapp/id6825653909"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-white hover:bg-slate-100 text-[#0B1E2D] font-extrabold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow"
                    >
                        <span>🍎 Hämta i App Store (iPhone)</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                        href="https://play.google.com/store/apps/details?id=se.bertlids.fiskeapp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-[#5EC4A1] hover:bg-[#4eb390] text-[#0B1E2D] font-extrabold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow"
                    >
                        <span>🤖 Ladda ned på Google Play (Android)</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>
            </div>

            {!isPremium ? (
                <Link href="/profile" className="block">
                    <div className="bg-gradient-to-r from-[#3C8D71] to-[#5EC4A1] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between shadow-lg shadow-black/20 hover:scale-[1.02] transition-transform gap-4">
                        <div className="flex items-center gap-3">
                            <Sparkles className="w-6 h-6 text-[#0B1E2D]" />
                            <div>
                                <h3 className="text-[#0B1E2D] font-bold text-xs tracking-widest uppercase opacity-90">Uppgradera</h3>
                                <p className="text-white font-bold text-xl">Lås upp Premium</p>
                            </div>
                        </div>
                        <div className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm text-sm font-bold text-white w-fit">
                            299 kr
                        </div>
                    </div>
                </Link>
            ) : (
                <div className="bg-[#132738] rounded-2xl p-5 flex items-center justify-between border-l-4 border-primary shadow-lg shadow-black/20">
                    <div className="flex items-center gap-3">
                        <Sparkles className="w-6 h-6 text-primary" />
                        <div>
                            <h3 className="text-primary font-bold text-xs tracking-widest uppercase">Premium Aktivt</h3>
                            <p className="text-white font-bold text-xl">Njut av full tillgång</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                <h2 className="text-muted-foreground font-bold text-xs tracking-widest uppercase mb-4">Verktyg</h2>
                
                <FeatureCard 
                    href="/community"
                    title="Community & Fångst"
                    desc="Se andras fångster och dela dina egna."
                    badge="Dela & Utforska"
                    icon={<Users className="w-5 h-5 text-white/70" />}
                    accentColor="#E28743" 
                />

                <FeatureCard 
                    href="/tips"
                    title="Tips & Trix"
                    desc="Experttips från Johan Bertlid."
                    badge="Kunskapsbank"
                    icon={<Lightbulb className="w-5 h-5 text-white/70" />}
                    accentColor="#eab308" 
                />

                <FeatureCard 
                    href="/equipment"
                    title="Bertlids utrustning"
                    desc="Rekommendationer och tips från Johan Bertlid."
                    badge="Utrustning"
                    icon={<Anchor className="w-5 h-5 text-white/70" />}
                    accentColor="#06b6d4" 
                />

                <FeatureCard 
                    href="/fredningsomraden"
                    title="Fredningsområden"
                    desc="Se fiskeregler och var det råder fiskeförbud på Länsstyrelsens officiella karta."
                    badge="Regler & Karta"
                    icon={<MapPin className="w-5 h-5 text-white/70" />}
                    accentColor="#ef4444" 
                />

                <FeatureCard 
                    href="/weather"
                    title="Väder & Lufttryck"
                    desc="Lokala prognoser optimerade för fiske."
                    badge="Prognos"
                    icon={<Cloud className="w-5 h-5 text-white/70" />}
                    accentColor="#0ea5e9"
                />

                <FeatureCard 
                    href="/identify"
                    title="Identifiera Fångst"
                    desc="Ta en bild — få art, recept och tips direkt."
                    badge="AI-Identifiering"
                    icon={<Camera className="w-5 h-5 text-white/70" />}
                    accentColor="#5EC4A1" 
                />

                <FeatureCard 
                    href="/spots"
                    title="Hitta Vatten"
                    desc="Utforska hemliga smultronställen baserat på art."
                    badge="GPS & Karta"
                    icon={<MapPin className="w-5 h-5 text-white/70" />}
                    accentColor="#3b82f6" 
                />

                <FeatureCard 
                    href="/chat"
                    title="AI-Assistent"
                    desc="Ställ frågor om utrustning och metoder."
                    badge="Frågor & Svar"
                    icon={<MessageCircle className="w-5 h-5 text-white/70" />}
                    accentColor="#8b5cf6" 
                />
            </div>
            
             <div className="mt-8 pt-6 border-t border-[#1E3A54] space-y-4">
                <h2 className="text-muted-foreground font-bold text-xs tracking-widest uppercase mb-4">Erbjudanden</h2>
                {Date.now() <= new Date('2026-11-30T23:59:59+01:00').getTime() && (
                    <SponsorCard
                        title="🔥 Expertfiske – Black Friday (10% på alla presentkort)"
                        desc="Ge bort ett fiskeäventyr i julklapp – eller till dig själv! 10 % rabatt på presentkort med valfritt belopp för havsöringsguidning, flugkastkurser & guidade båtturer (köp senast 31 dec 2026)."
                        image="https://firebasestorage.googleapis.com/v0/b/ai-fiske-app-2026.firebasestorage.app/o/equipment%2Fexpertfiske_black_friday_2026.jpg?alt=media&token=58b753fc-bf9c-4a65-9425-66511eb8dad6"
                        cta="Besök www.expertfiske.com ➔"
                        href="https://www.expertfiske.com"
                    />
                )}
                <SponsorCard
                    title="Fiskedags.se"
                    desc="Allt för ditt fiske! Stort sortiment av spön, rullar, beten och tillbehör för alla fiskemetoder – både online och i butik. Kod Bertlid10 ger 10% rabatt."
                    image="/ads/fiskedags.png"
                    cta="Besök www.fiskedags.se ➔"
                    href="https://www.fiskedags.se/"
                />
                {showAnimalDeliAd && (
                    <SponsorCard
                        title="Animal Deli"
                        desc="Naturligt hundgodis för din bästa fiskekompis. Perfekt i båten! Kod BERTLID1 ger 50%."
                        image="/ads/animal-deli.png"
                        cta="Besök www.animaldeli.com ➔"
                        href="https://animaldeli.com/"
                        invertLogo
                    />
                )}
             </div>
        </div>
    );
}

function FeatureCard({ href, title, desc, icon, badge, accentColor }: any) {
    return (
        <Link href={href} className="block group">
            <div 
                className="bg-[#132738] rounded-2xl p-5 shadow-sm transition-all duration-300 hover:scale-[1.01] hover:bg-[#1a334a] flex items-center justify-between border-l-[6px]"
                style={{ borderLeftColor: accentColor }}
            >
                <div className="flex gap-4 items-start w-full">
                    <div className="bg-[#1E3A54] p-3 rounded-xl shrink-0 mt-1">
                        {icon}
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="text-white font-bold text-lg">{title}</h3>
                            <ArrowRight className="w-4 h-4 text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:text-white transition-all transform group-hover:translate-x-1" />
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-3 pr-4">{desc}</p>
                        <div 
                            className="text-[10px] uppercase tracking-wider font-bold inline-block px-2 py-1 rounded bg-[#1E3A54]/50"
                            style={{ color: accentColor }}
                        >
                            {badge}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

function SponsorCard({ title, desc, image, cta, href, invertLogo = false }: any) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block group">
            <div className="bg-[#132738] rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:bg-[#1a334a] border border-[#1E3A54]">
                <div className="absolute top-4 right-4 px-2 py-1 bg-[#1E3A54] rounded text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                    Sponsrat
                </div>

                <div className="flex flex-col h-full justify-between">
                    <div>
                        <div className="mb-5 h-11 flex items-center bg-white/10 rounded-xl px-3 py-1.5 w-fit">
                            <img
                                src={image}
                                alt={title}
                                className={`h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity ${invertLogo ? 'filter brightness-0 invert' : ''}`}
                                onError={(e: any) => {
                                    e.target.style.display = 'none';
                                    const fallback = document.createElement('div');
                                    fallback.className = "font-bold text-xl text-primary";
                                    fallback.innerText = title;
                                    e.target.parentElement.appendChild(fallback);
                                }}
                            />
                        </div>
                        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{desc}</p>
                    </div>

                    <Button variant="outline" size="sm" className="w-full mt-2 border-primary/50 text-white hover:bg-primary hover:border-primary hover:text-[#0B1E2D] bg-transparent transition-all">
                        {cta}
                    </Button>
                </div>
            </div>
        </a>
    );
}
