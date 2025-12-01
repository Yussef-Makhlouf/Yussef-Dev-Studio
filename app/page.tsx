import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { CtaBanner } from "@/components/cta-banner"
import { ServicesSection } from "@/components/services-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PortfolioShowcase } from "@/components/portfolio-showcase"
import { FeaturedProjects } from "@/components/featured-projects"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturedProjects />
        <ServicesSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <CtaBanner
          title="جاهز لبدء مشروعك القادم؟"
          description="تواصل معنا اليوم لمناقشة كيف يمكننا مساعدتك في تحقيق أهدافك"
          buttonText="احصل على استشارة مجانية"
          buttonLink="/contact"
          variant="blue"
        />
      </main>
      <Footer />
    </div>
  )
}
