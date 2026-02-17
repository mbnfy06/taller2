import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards'
import NumberTicker from '@/components/ui/number-ticker'

// Configuración de Logos
const BRANDS = [
    {
        name: 'BMW',
        src: 'https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg',
    },
    {
        name: 'Mercedes-Benz',
        src: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg',
    },
    {
        name: 'Audi',
        src: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Audi-Logo_2016.svg',
    },
    {
        name: 'Volkswagen',
        src: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Volkswagen_logo_2019.svg',
    },
    {
        name: 'Porsche',
        src: 'https://upload.wikimedia.org/wikipedia/de/2/2d/Porsche_Wappen.svg',
    },
    {
        name: 'Land Rover',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Land_Rover_Logo.svg/1024px-Land_Rover_Logo.svg.png',
    },
    {
        name: 'Mini',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Mini_logo.svg/1024px-Mini_logo.svg.png',
    },
    {
        name: 'Volvo',
        src: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Volvo-Iron-Mark-Black.svg',
    },
    {
        name: 'Seat',
        src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Seat_logo.svg/1024px-Seat_logo.svg.png',
    },
]

export default function TrustBar() {
    return (
        <section className="relative bg-brand-black border-y border-brand-border/30 py-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
                <div className="text-center">
                    <p className="text-brand-muted text-xs font-semibold tracking-[0.3em] uppercase opacity-70 mb-8">
                        Expertos en Ingeniería Alemana y Multimarca
                    </p>
                </div>
            </div>

            <InfiniteMovingCards
                items={BRANDS}
                direction="right"
                speed="normal"
            />
        </section>
    )
}
