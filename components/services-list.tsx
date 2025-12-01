"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Globe, Search, Server, RefreshCw } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    id: 1,
    title: "تصميم وتطوير المواقع الإلكترونية وتطبيقات الويب",
    description: "نقوم بتصميم وتطوير مواقع احترافية سريعة وآمنة، مبنية على أحدث التقنيات، مع واجهات مستخدم عصرية وتجربة استخدام محسّنة. نحوّل أفكار العملاء إلى منتجات رقمية ذات قيمة حقيقية وقابلة للتطوير.",
    icon: Globe,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
  {
    id: 2,
    title: "تحسين ظهور محركات البحث (SEO)",
    description: "نقدّم حلول SEO شاملة تساعد المواقع على الظهور في الصفحات الأولى في جوجل، عبر تحسين البنية، المحتوى، السرعة، والروابط. هدفنا رفع الزيارات وزيادة العملاء المحتملين وتحسين سمعة العلامة التجارية.",
    icon: Search,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
  {
    id: 3,
    title: "حلول الاستضافة وشراء وإدارة النطاقات",
    description: "نوفر حلول استضافة مستقرة وآمنة وسريعة، مع إدارة كاملة للخوادم والدومينات، وضمان حماية البيانات واستمرارية التشغيل. نساعد العملاء في اختيار البنية المناسبة لأعمالهم.",
    icon: Server,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
  {
    id: 4,
    title: "إعادة تطوير وتحديث المواقع الإلكترونية والمتاجر",
    description: "نقوم بتحسين وتحديث المواقع القديمة لتصبح أسرع وأجمل وأكثر تناسقًا مع أحدث معايير الويب. نعيد تصميم الواجهة ونرفع الأداء ونطوّر المتاجر الإلكترونية لزيادة التحويلات والمبيعات.",
    icon: RefreshCw,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
  },
]

export function ServicesList() {
  const [activeService, setActiveService] = useState<number | null>(null)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service) => (
        <motion.div
          key={service.id}
          className={cn(
            "relative overflow-hidden rounded-xl p-6 transition-all duration-300",
            "hover:shadow-lg cursor-pointer group",
          )}
          onMouseEnter={() => setActiveService(service.id)}
          onMouseLeave={() => setActiveService(null)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: service.id * 0.1 }}
          viewport={{ once: true }}
        >
          <div
            className={cn(
              "absolute inset-0 opacity-0 transition-opacity duration-300",
              activeService === service.id ? "opacity-100" : "group-hover:opacity-100",
              "bg-gradient-to-br from-orange-100 to-orange-50 dark:from-orange-950/30 dark:to-orange-900/20"
            )}
          />

          <div className="relative z-10">
            <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mb-4", service.bgColor)}>
              <service.icon className={cn("h-6 w-6", service.color)} />
            </div>

            <h3 className="text-lg font-bold mb-2">{service.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{service.description}</p>
          </div>

          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-[#E86302]"
            initial={{ width: "0%" }}
            animate={{
              width: activeService === service.id ? "100%" : "0%",
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      ))}
    </div>
  )
}
