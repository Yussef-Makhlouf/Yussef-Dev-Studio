"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Headphones, Zap, Award, Users, Clock, Shield } from "lucide-react"
import Link from "next/link"

const advantages = [
  {
    id: 1,
    title: "دعم فني وتقني متواصل",
    description: "نوفر دعم فني مستمر طوال مراحل المشروع وبعد الاستلام، مع إمكانية الاستعلام والمتابعة في أي وقت",
    icon: Headphones,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
  {
    id: 2,
    title: "سرعة في التواصل والمتابعة",
    description: "نلتزم بالرد السريع والمتابعة المستمرة لضمان سير العمل بسلاسة وتحقيق أفضل النتائج",
    icon: Zap,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
  {
    id: 3,
    title: "تنفيذ احترافي في المواعيد",
    description: "نحرص على الالتزام بالمواعيد المحددة مع تقديم جودة عالية في كل مرحلة من مراحل التنفيذ",
    icon: Clock,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
  {
    id: 4,
    title: "جودة عالية وتجربة استخدام مثالية",
    description: "نركز على تقديم حلول رقمية بأعلى معايير الجودة مع تجربة استخدام سلسة ومريحة",
    icon: Award,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
  {
    id: 5,
    title: "حلول مخصصة حسب احتياجاتك",
    description: "نقدم خدمات مخصصة تناسب احتياجات كل عميل سواء كان مؤسسة أو شركة صغيرة أو وكالة تسويق",
    icon: Users,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
  {
    id: 6,
    title: "خبرة في العمل مع مختلف القطاعات",
    description: "لدينا خبرة واسعة في العمل مع شركات الدعاية والإعلان والتسويق والمؤسسات المختلفة",
    icon: Shield,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">لماذا <span className="text-[#E86302]">تختارنا؟</span></h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            نتميز بمجموعة من المزايا التي تجعلنا الخيار الأمثل لمشروعك الرقمي
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.id}
              className="bg-card p-6 rounded-xl shadow-md border border-border hover:border-[#E86302]/50 transition-all hover:shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className={`${advantage.bgColor} p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#E86302]/20`}>
                <advantage.icon className={`h-8 w-8 ${advantage.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{advantage.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{advantage.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild className="bg-[#E86302] hover:bg-[#c75502] text-white">
            <Link href="/about">
              تعرف علينا أكثر
              <ChevronLeft className="mr-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
