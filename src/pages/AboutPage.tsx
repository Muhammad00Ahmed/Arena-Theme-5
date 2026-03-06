import { useInView } from '../hooks/useInView';

const values = [
  {
    title: 'Design Philosophy',
    text: 'Every ARENA piece begins with a question: how can this garment serve you better? We design for real life — not runways alone. Our collections balance architectural precision with the softness of everyday wear, creating silhouettes that move with you from morning meetings to evening gatherings.',
    image: 'https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Sustainable Practice',
    text: 'Sustainability is not a marketing claim at ARENA — it is a founding principle. We partner exclusively with mills and factories that share our commitment to environmental stewardship. From organic cotton grown without synthetic pesticides to vegetable-tanned leathers that reduce chemical waste, every material choice is intentional.',
    image: 'https://images.pexels.com/photos/6764040/pexels-photo-6764040.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Craftsmanship',
    text: 'We work with a network of family-owned ateliers across Italy, Portugal, and Japan — artisans who have perfected their craft over generations. Each garment passes through dozens of hands, from pattern cutting to final pressing. This is not fast fashion. This is fashion that lasts.',
    image: 'https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20 lg:pt-24">
      <HeroBlock />
      <StorySection />
      {values.map((v, i) => (
        <ValueBlock key={v.title} {...v} reversed={i % 2 !== 0} />
      ))}
      <StatsSection />
    </div>
  );
}

function HeroBlock() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="relative h-[60vh] min-h-[400px] max-h-[600px] overflow-hidden">
      <img
        src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt="ARENA brand"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-arena-dark/50" />
      <div className={`absolute inset-0 flex items-center justify-center text-center transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div>
          <p className="arena-label text-arena-gold mb-4">Our Story</p>
          <h1 className="font-display text-display-md sm:text-display-lg text-arena-white font-medium">
            Built on Belief
          </h1>
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="arena-section">
      <div className={`arena-container max-w-3xl text-center transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <p className="arena-label mb-4">Founded 2022</p>
        <h2 className="arena-heading text-display-sm mb-8">
          Modern Silhouettes.<br />Everyday Elegance.
        </h2>
        <p className="text-body-lg text-arena-charcoal leading-relaxed">
          ARENA was born from a simple conviction: that thoughtful design and ethical production
          are not compromises but advantages. We create clothing for people who value quality over
          quantity, intention over impulse, and lasting style over fleeting trends.
        </p>
        <p className="text-body-lg text-arena-charcoal leading-relaxed mt-6">
          What started as a small collection of essential pieces has grown into a complete wardrobe
          system — each garment designed to complement the others, creating a personal uniform that
          is distinctly yours.
        </p>
      </div>
    </section>
  );
}

function ValueBlock({ title, text, image, reversed }: { title: string; text: string; image: string; reversed: boolean }) {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="arena-section bg-arena-cream/30">
      <div className="arena-container">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${reversed ? 'lg:direction-rtl' : ''}`}>
          <div className={`${reversed ? 'lg:order-2' : ''} transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img src={image} alt={title} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className={`${reversed ? 'lg:order-1' : ''} transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="arena-label mb-3">Our Values</p>
            <h2 className="arena-heading text-heading-lg mb-6">{title}</h2>
            <p className="text-body-lg text-arena-charcoal leading-relaxed">{text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const { ref, isInView } = useInView();
  const stats = [
    { number: '12', label: 'Countries Served' },
    { number: '40+', label: 'Artisan Partners' },
    { number: '92%', label: 'Sustainable Materials' },
    { number: '0', label: 'Single-Use Plastics' },
  ];

  return (
    <section ref={ref} className="arena-section bg-arena-dark text-arena-cream">
      <div className="arena-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <p className="font-display text-display-md text-arena-gold">{stat.number}</p>
              <p className="text-body-sm text-arena-cream/60 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
