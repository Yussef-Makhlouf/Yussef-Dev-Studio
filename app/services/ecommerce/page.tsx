"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {
  ShoppingCart,
  CreditCard,
  Truck,
  Store,
  Smartphone,
  Settings,
  ArrowRight,
  CheckCircle,
  ExternalLink,
  TrendingUp,
  Globe,
  ShoppingBag
} from "lucide-react"
import Link from "next/link"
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

interface ProjectProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
}

// E-commerce Services Data
const ecommerceServices: Service[] = [
  {
    id: 1,
    title: "تصميم وتطوير المتاجر الإلكترونية",
    description: "بناء متاجر إلكترونية احترافية متكاملة تجذب العملاء وتحقق المبيعات",
    icon: Store,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
    features: [
      "تصميم واجهة مستخدم مخصصة (UI/UX)",
      "تطوير على منصات عالمية (Shopify, WooCommerce)",
      "تطوير على منصات محلية (Salla, Zid)",
      "تصميم متجاوب مع جميع الأجهزة",
      "لوحة تحكم سهلة الإدارة"
    ]
  },
  {
    id: 2,
    title: "ربط بوابات الدفع الإلكتروني",
    description: "تكامل سلس مع أشهر بوابات الدفع في الخليج ومصر لضمان سهولة الدفع",
    icon: CreditCard,
    color: "text-[#34a853]",
    bgColor: "bg-[#34a853]/10",
    features: [
      "ربط مدى (Mada) و Apple Pay",
      "ربط فوري (Fawry) و Paymob",
      "ربط Tabby و Tamara للتقسيط",
      "تأمين عمليات الدفع (SSL)",
      "دعم العملات المتعددة"
    ]
  },
  {
    id: 3,
    title: "حلول الشحن واللوجستيات",
    description: "ربط متجرك مع أفضل شركات الشحن لضمان توصيل سريع وموثوق",
    icon: Truck,
    color: "text-[#eb4438]",
    bgColor: "bg-[#eb4438]/10",
    features: [
      "ربط مع Aramex, SMSA, DHL",
      "حساب تكلفة الشحن تلقائياً",
      "تتبع الشحنات المباشر",
      "إدارة المخزون والمستودعات",
      "طباعة بوالص الشحن تلقائياً"
    ]
  },
  {
    id: 4,
    title: "تطبيقات الجوال للمتاجر",
    description: "تحويل متجرك الإلكتروني إلى تطبيق جوال احترافي (iOS & Android)",
    icon: Smartphone,
    color: "text-[#fabc05]",
    bgColor: "bg-[#fabc05]/10",
    features: [
      "تطبيقات Native عالية الأداء",
      "إشعارات فورية للعروض",
      "تجربة مستخدم سلسة",
      "تزامن كامل مع المتجر",
      "نشر على App Store و Google Play"
    ]
  },
  {
    id: 5,
    title: "المتاجر متعددة البائعين",
    description: "إنشاء منصات تجارة إلكترونية تسمح لعدة بائعين بعرض منتجاتهم (Marketplace)",
    icon: Globe,
    color: "text-[#4285f4]",
    bgColor: "bg-[#4285f4]/10",
    features: [
      "لوحة تحكم خاصة لكل بائع",
      "نظام عمولات متطور",
      "إدارة المنتجات والطلبات",
      "نظام تقييم ومراجعات",
      "تقارير مبيعات منفصلة"
    ]
  },
  {
    id: 6,
    title: "الصيانة والدعم الفني",
    description: "خدمات صيانة دورية ودعم فني لضمان استقرار وأداء متجرك",
    icon: Settings,
    color: "text-[#ea4235]",
    bgColor: "bg-[#ea4235]/10",
    features: [
      "تحديثات أمنية دورية",
      "نسخ احتياطي يومي",
      "تحسين سرعة المتجر",
      "حل المشاكل التقنية",
      "دعم فني 24/7"
    ]
  }
];

// Featured Projects (E-commerce)
const featuredProjects: ProjectProps[] = [
  {
    title: "متجر أزياء فاخر",
    description: "تصميم وتطوير متجر أزياء متكامل مع ربط بوابات الدفع والشحن للسوق السعودي",
    image: "/portfolio/ecommerce-project-1.jpg",
    tags: ["Shopify", "أزياء", "مدى"]
  },
  {
    title: "سوق إلكتروني للمواد الغذائية",
    description: "منصة متعددة البائعين لتوصيل المواد الغذائية في مصر مع تطبيق جوال",
    image: "/portfolio/ecommerce-project-2.jpg",
    tags: ["Marketplace", "تطبيق", "فوري"]
  },
  {
    title: "متجر إلكترونيات",
    description: "متجر متخصص في بيع الإلكترونيات مع نظام تقسيط (Tabby) وربط مخزون متقدم",
    image: "/portfolio/ecommerce-project-3.jpg",
    tags: ["WooCommerce", "تقسيط", "إلكترونيات"]
  }
];

// Extended Portfolio Projects
const allPortfolioProjects: ProjectProps[] = [
  ...featuredProjects,
  {
    title: "متجر عطور ومستحضرات تجميل",
    description: "تجربة تسوق فاخرة مع تصميم مخصص ونظام ولاء العملاء",
    image: "/portfolio/ecommerce-project-4.jpg",
    tags: ["Salla", "عطور", "تصميم مخصص"]
  },
  {
    title: "تطبيق توصيل طلبات",
    description: "تطبيق متكامل لتوصيل الطلبات من المتاجر المحلية مع تتبع مباشر",
    image: "/portfolio/ecommerce-project-5.jpg",
    tags: ["React Native", "توصيل", "خرائط"]
  },
  {
    title: "متجر قطع غيار سيارات",
    description: "نظام بحث متقدم عن قطع الغيار حسب نوع السيارة والموديل",
    image: "/portfolio/ecommerce-project-6.jpg",
    tags: ["Magento", "بحث متقدم", "سيارات"]
  }
];

// E-commerce Platforms Component
function EcommercePlatforms() {
  const platforms = [
    { name: "Shopify", icon: "/platforms/shopify.svg" },
    { name: "WooCommerce", icon: "/platforms/woocommerce.svg" },
    { name: "Magento", icon: "/platforms/magento.svg" },
    { name: "Salla", icon: "/platforms/salla.svg" },
    { name: "Zid", icon: "/platforms/zid.svg" },
    { name: "OpenCart", icon: "/platforms/opencart.svg" },
    { name: "BigCommerce", icon: "/platforms/bigcommerce.svg" },
    { name: "React", icon: "/platforms/react.svg" }
  ];

  return (
    <div className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">المنصات التي نتقنها</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {platforms.map((platform, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full p-3 shadow-md flex items-center justify-center mb-3">
                {/* Placeholder for platform icons */}
                <div className="text-xs text-center font-bold">{platform.name}</div>
              </div>
              <span className="text-sm font-medium text-center">{platform.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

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

// Project Card Component
function ProjectCard({ project }: { project: ProjectProps }) {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="h-48 overflow-hidden relative group">
        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
          {/* Placeholder for project images */}
          <ShoppingBag className="h-16 w-16 text-gray-400" />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="h-12 w-12 text-white" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, index) => (
            <span
              key={index}
              className="text-xs py-1 px-2 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700 p-0 h-auto">
          عرض المشروع
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}

// Portfolio Gallery with Pagination Component
function PortfolioGallery() {
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  // Calculate total pages
  const totalPages = Math.ceil(allPortfolioProjects.length / projectsPerPage);

  // Get current projects
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = allPortfolioProjects.slice(indexOfFirstProject, indexOfLastProject);

  // Change page
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  // Generate page numbers array
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <section className="py-16">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">أحدث <span className="text-[#E86302]">المتاجر</span></h2>
          <p className="text-muted-foreground">
            نماذج من المتاجر الإلكترونية التي قمنا بتنفيذها لعملائنا في مختلف القطاعات
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentProjects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center">
          <nav className="flex items-center gap-1">
            <button
              onClick={() => currentPage > 1 && paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className={`p-2 rounded-md flex items-center justify-center ${currentPage === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-[#E86302] hover:bg-[#E86302]/10'
                }`}
              aria-label="Previous page"
            >
              <ArrowRight className="h-5 w-5" />
            </button>

            {pageNumbers.map(number => (
              <button
                key={number}
                onClick={() => paginate(number)}
                className={`w-10 h-10 rounded-md flex items-center justify-center ${currentPage === number
                    ? 'bg-[#E86302] text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-[#E86302]/10'
                  }`}
              >
                {number}
              </button>
            ))}

            <button
              onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-md flex items-center justify-center ${currentPage === totalPages
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-[#E86302] hover:bg-[#E86302]/10'
                }`}
              aria-label="Next page"
            >
              <ArrowRight className="h-5 w-5 transform rotate-180" />
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}

// Stats Component
function EcommerceStats() {
  const stats = [
    { value: "+50", label: "متجر إلكتروني" },
    { value: "100%", label: "رضا العملاء" },
    { value: "+1M", label: "مبيعات محققة" },
    { value: "24/7", label: "دعم فني" }
  ];

  return (
    <div className="py-16 bg-[#E86302]/5">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">أرقام <span className="text-[#E86302]">نفتخر بها</span></h2>
          <p className="text-muted-foreground">
            نساعد شركاءنا على تحقيق النمو والنجاح في عالم التجارة الإلكترونية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-[#E86302] mb-2">{stat.value}</div>
              <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EcommercePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        {/* Glowing elements */}
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-[#E86302]/20 blur-3xl opacity-30"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 rounded-full bg-[#34a853]/20 blur-3xl opacity-30"></div>

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-[#E86302] text-white rounded-full px-6 py-2 mb-6 shadow-md hover:shadow-lg transition-all">
              <span className="font-medium">حلول التجارة الإلكترونية</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-foreground">
              أطلق <span className="text-[#E86302] pulse-glow">متجرك الإلكتروني</span>
              <br className="hidden md:block" />وابدأ البيع في الخليج ومصر
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              نقدم حلول تجارة إلكترونية متكاملة تشمل التصميم، التطوير، وربط بوابات الدفع والشحن، مصممة خصيصاً لتلبية احتياجات السوق السعودي والمصري
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-[#E86302] hover:bg-[#E86302]/90">
                ابدأ مشروعك الآن
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-[#E86302] text-[#E86302] hover:bg-[#E86302]/10">
                شاهد أعمالنا
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-foreground">خدمات <span className="text-[#E86302]">التجارة الإلكترونية</span></h2>
            <p className="text-muted-foreground">
              كل ما تحتاجه لبناء وإدارة متجر إلكتروني ناجح في مكان واحد
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecommerceServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <EcommercePlatforms />

      {/* Stats Section */}
      <EcommerceStats />

      {/* Portfolio Gallery Section with Pagination */}
      <PortfolioGallery />

      {/* Process Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-foreground">رحلة <span className="text-[#E86302]">بناء المتجر</span></h2>
            <p className="text-muted-foreground">
              خطوات مدروسة لضمان إطلاق متجر إلكتروني ناجح ومربح
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-[#E86302]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#E86302]/20">
                <span className="text-xl font-bold text-[#E86302]">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">التخطيط والتصميم</h3>
              <p className="text-gray-600 dark:text-gray-300">
                دراسة المشروع وتصميم واجهة مستخدم جذابة وسهلة الاستخدام
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-[#34a853]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#34a853]/20">
                <span className="text-xl font-bold text-[#34a853]">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">التطوير والربط</h3>
              <p className="text-gray-600 dark:text-gray-300">
                بناء المتجر وربط بوابات الدفع وشركات الشحن والأنظمة المحاسبية
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-[#eb4438]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#eb4438]/20">
                <span className="text-xl font-bold text-[#eb4438]">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">إدخال المحتوى</h3>
              <p className="text-gray-600 dark:text-gray-300">
                إضافة المنتجات والصور والوصف وضبط إعدادات المتجر
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-[#fabc05]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#fabc05]/20">
                <span className="text-xl font-bold text-[#fabc05]">4</span>
              </div>
              <h3 className="text-xl font-bold mb-3">الإطلاق والتسويق</h3>
              <p className="text-gray-600 dark:text-gray-300">
                إطلاق المتجر وبدء الحملات التسويقية لجذب العملاء وزيادة المبيعات
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CtaBanner
        title="هل أنت مستعد للبيع أونلاين؟"
        description="دعنا نساعدك في بناء متجرك الإلكتروني المتكامل والبدء في تحقيق الأرباح اليوم"
        buttonText="اطلب عرض سعر"
        buttonLink="/contact"
      />

      <Footer />
    </div>
  )
}
