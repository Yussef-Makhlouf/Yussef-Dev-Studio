"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {
  Server,
  Shield,
  Globe,
  Database,
  Zap,
  Settings,
  LifeBuoy,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Cloud,
  Lock,
  Cpu
} from "lucide-react"
import { CtaBanner } from "@/components/cta-banner"

// Interface definitions
interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  features: string[];
}

interface Provider {
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

// Hosting Services Data
const hostingServices: Service[] = [
  {
    id: 1,
    title: "إعداد وإدارة الاستضافة",
    description: "خدمات شاملة لإعداد وإدارة حسابات الاستضافة على مختلف المنصات العالمية",
    icon: Server,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
    features: [
      "إعداد استضافة Hostinger و GoDaddy",
      "تهيئة Namecheap و Bluehost",
      "نقل المواقع بين الاستضافات",
      "إدارة لوحات التحكم cPanel",
      "نسخ احتياطي دوري للبيانات"
    ]
  },
  {
    id: 2,
    title: "إدارة خوادم VPS",
    description: "حلول متقدمة لإدارة الخوادم الافتراضية الخاصة لضمان أقصى درجات الأداء",
    icon: Cpu,
    color: "text-[#fabc05]",
    bgColor: "bg-[#fabc05]/10",
    features: [
      "تثبيت وإعداد نظام التشغيل",
      "تحسين أداء الخادم (Optimization)",
      "تأمين الخادم (Security Hardening)",
      "مراقبة الأداء والموارد",
      "حل مشاكل الاستهلاك العالي"
    ]
  },
  {
    id: 3,
    title: "خدمات Cloudflare",
    description: "ربط وإعداد خدمات Cloudflare لتحسين السرعة والحماية",
    icon: Cloud,
    color: "text-[#fabc05]",
    bgColor: "bg-[#fabc05]/10",
    features: [
      "ربط الموقع بشبكة CDN",
      "حماية من هجمات DDoS",
      "إعداد قواعد جدار الحماية (WAF)",
      "تحسين سرعة تحميل الصفحات",
      "إدارة سجلات DNS"
    ]
  },
  {
    id: 4,
    title: "حجز وإدارة النطاقات",
    description: "مساعدة كاملة في اختيار وحجز وإدارة أسماء النطاقات (Domains)",
    icon: Globe,
    color: "text-[#fabc05]",
    bgColor: "bg-[#fabc05]/10",
    features: [
      "ربط النطاق بالاستضافة",
      "حل مشاكل DNS Propagation",
      "نقل النطاقات بين المسجلين",
      "حماية خصوصية النطاق",
      "إعداد النطاقات الفرعية"
    ]
  },
  {
    id: 5,
    title: "شهادات الأمان SSL",
    description: "تأمين موقعك وتشفير البيانات لزيادة ثقة العملاء وتحسين الترتيب",
    icon: Lock,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
    features: [
      "تثبيت شهادات SSL مجانية ومدفوعة",
      "حل مشاكل Mixed Content",
      "تجديد الشهادات تلقائياً",
      "تحويل الروابط إلى HTTPS",
      "تأمين بوابات الدفع"
    ]
  },
  {
    id: 6,
    title: "حل مشاكل الاستضافة",
    description: "تشخيص وإصلاح كافة المشاكل التقنية المتعلقة بالاستضافة والمواقع",
    icon: LifeBuoy,
    color: "text-[#fabc05]",
    bgColor: "bg-[#fabc05]/10",
    features: [
      "حل أخطاء 500 و 502 و 503",
      "إزالة البرمجيات الخبيثة (Malware)",
      "حل مشاكل بطء الموقع",
      "إصلاح مشاكل قواعد البيانات",
      "استعادة المواقع المخترقة"
    ]
  }
];

// Providers Data
const providers: Provider[] = [
  { name: "Hostinger", description: "استضافة سريعة واقتصادية", icon: Server, color: "text-[#673DE6]" },
  { name: "Cloudflare", description: "أمان وتسريع المحتوى", icon: Cloud, color: "text-[#F38020]" },
  { name: "GoDaddy", description: "نطاقات واستضافة موثوقة", icon: Globe, color: "text-[#1BDBDB]" },
  { name: "Namecheap", description: "نطاقات بأسعار مميزة", icon: Settings, color: "text-[#DE3723]" },
  { name: "VPS Host", description: "خوادم خاصة قوية", icon: Database, color: "text-[#2C3E50]" },
];

// Service Card Component
function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="p-6">
        <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 ${service.bgColor}`}>
          <service.icon className={`h-7 w-7 ${service.color}`} />
        </div>
        <h3 className="text-xl font-bold mb-3">{service.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>
        <div className="space-y-2">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Provider Card Component
function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <motion.div
      className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-[#fabc05]/50 transition-colors"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
    >
      <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mb-4 shadow-inner">
        <provider.icon className={`h-8 w-8 ${provider.color}`} />
      </div>
      <h4 className="font-bold text-lg mb-1">{provider.name}</h4>
      <p className="text-sm text-muted-foreground text-center">{provider.description}</p>
    </motion.div>
  );
}

export default function HostingSolutionsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        {/* Glowing elements */}
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-[#fabc05]/20 blur-3xl opacity-30"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 rounded-full bg-[#fabc05]/20 blur-3xl opacity-30"></div>

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-[#fabc05] text-white rounded-full px-6 py-2 mb-6 shadow-md hover:shadow-lg transition-all">
              <span className="font-medium">خــدمــات الاســتــضــافــة</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-foreground">
              حــلــول <span className="text-[#fabc05] pulse-glow">اســتــضــافــة</span>
              <br className="hidden md:block" />مــتــكــامــلــة ومــوثــوقــة
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              نــقــدم خــدمــات إعــداد وإدارة الاســتــضــافــة وحــل جــمــيــع المــشــاكــل التــقــنــيــة لــضــمــان عــمــل مــوقــعــك بــكــفــاءة وســرعــة عــالــيــة
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-[#fabc05] hover:bg-[#fabc05]/90">
                احــصــل عــلــى دعــم فــوري
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-[#fabc05] text-[#fabc05] hover:bg-[#fabc05]/10">
                بــاقــات الاســتــضــافــة
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Providers Section */}
      <section className="py-12 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-2">نــدعــم كــبــرى شــركــات الاســتــضــافــة</h2>
            <p className="text-muted-foreground">خــبــرة واســعــة فــي التــعــامــل مــع أشــهــر مــزودي الخــدمــة العــالــمــيــيــن</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {providers.map((provider, index) => (
              <ProviderCard key={index} provider={provider} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-foreground">خــدمــاتــنــا فــي <span className="text-[#fabc05]">الاســتــضــافــة</span></h2>
            <p className="text-muted-foreground">
              حــلــول شــامــلــة تــغــطــي كــافــة جــوانــب إدارة وحــمــايــة مــوقــعــك الإلــكــتــرونــي
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hostingServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Troubleshooting Focus Section */}
      <section className="py-16 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-[#fabc05]/20 rounded-full blur-3xl opacity-20"></div>
                <div className="relative bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-xl">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-100 dark:border-red-900/30">
                      <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center text-red-600 dark:text-red-400">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-red-700 dark:text-red-400">موقعك بطيء؟</h4>
                        <p className="text-sm text-red-600/80 dark:text-red-400/70">نقوم بتحليل الأداء وتسريع زمن التحميل</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-100 dark:border-orange-900/30">
                      <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center text-orange-600 dark:text-orange-400">
                        <Shield className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-orange-700 dark:text-orange-400">تعرضت للاختراق؟</h4>
                        <p className="text-sm text-orange-600/80 dark:text-orange-400/70">تنظيف الموقع من الفيروسات وتأمينه بالكامل</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
                      <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <LifeBuoy className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-blue-700 dark:text-blue-400">أخطاء في الخادم؟</h4>
                        <p className="text-sm text-blue-600/80 dark:text-blue-400/70">حل مشاكل 500 Internal Server Error وغيرها</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold mb-6">
                نــحــل <span className="text-[#fabc05]">أعــقــد مــشــاكــل</span> الاســتــضــافــة
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                لا تــدع المــشــاكــل التــقــنــيــة تــوقــف عــمــلــك. فــريــقــنــا المــتــخــصــص جــاهــز لــلــتــدخــل الــفــوري وحــل أي مــشــكــلــة تــواجــه مــوقــعــك، ســواء كــانــت مــتــعــلــقــة بــالأداء، الأمــان، أو الإعــدادات.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-[#fabc05]" />
                  <span>فــحــص شــامــل لــلــمــوقــع والاســتــضــافــة</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-[#fabc05]" />
                  <span>تــقــاريــر مــفــصــلــة عــن المــشــاكــل والحــلــول</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-[#fabc05]" />
                  <span>ضــمــان عــدم تــكــرار المــشــكــلــة مــســتــقــبــلاً</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-[#fabc05]" />
                  <span>دعــم فــنــي مــســتــمــر بــعــد الإصــلاح</span>
                </li>
              </ul>
              <Button className="bg-[#fabc05] hover:bg-[#fabc05]/90 text-white">
                أصــلــح مــوقــعــي الآن
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CtaBanner
        title="تــحــتــاج مــســاعــدة فــي اخــتــيــار الاســتــضــافــة؟"
        description="تــواصــل مــعــنــا الآن لــلــحــصــول عــلــى اســتــشــارة مــجــانــيــة وتــحــديــد أنــســب خــطــة اســتــضــافــة لــمــشــروعــك"
        buttonText="تــواصــل مــع الخــبــراء"
        buttonLink="/contact"
      />

      <Footer />
    </div>
  )
} 
