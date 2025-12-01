"use client"

import { ArrowRight, BarChart, CheckCircle, ExternalLink, Globe, LinkIcon, MapPin, Search, Settings, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { useState } from "react";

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

// SEO Services Data
const seoServices: Service[] = [
  {
    id: 1,
    title: "تحسين محركات البحث الشامل",
    description: "استراتيجيات متكاملة لتحسين ظهور موقعك في النتائج الأولى لمحركات البحث",
    icon: Search,
    color: "text-[#eb4438]",
    bgColor: "bg-[#eb4438]/10",
    features: [
      "تحليل شامل للموقع",
      "دراسة المنافسين",
      "تحسين هيكلية الموقع",
      "تحسين تجربة المستخدم",
      "زيادة معدل التحويل"
    ]
  },
  {
    id: 2,
    title: "الكلمات المفتاحية",
    description: "دراسة واختيار الكلمات المفتاحية الأكثر فعالية لنشاطك التجاري",
    icon: Target,
    color: "text-[#eb4236]",
    bgColor: "bg-[#eb4236]/10",
    features: [
      "تحليل حجم البحث",
      "تحديد الكلمات المربحة",
      "تحليل فجوة المحتوى",
      "استهداف الكلمات الطويلة",
      "تتبع ترتيب الكلمات"
    ]
  },
  {
    id: 3,
    title: "التحسين الداخلي (On-Page)",
    description: "تحسين محتوى وهيكلية صفحات موقعك لتتوافق مع معايير محركات البحث",
    icon: Globe,
    color: "text-[#E86302]",
    bgColor: "bg-[#E86302]/10",
    features: [
      "تحسين العناوين والوصف",
      "تحسين الصور والوسائط",
      "تحسين الروابط الداخلية",
      "تنسيق المحتوى",
      "تحسين سرعة التحميل"
    ]
  },
  {
    id: 4,
    title: "التحسين التقني (Technical)",
    description: "حل المشاكل التقنية التي تعيق أرشفة موقعك وظهوره في البحث",
    icon: Settings,
    color: "text-[#34a853]",
    bgColor: "bg-[#34a853]/10",
    features: [
      "تحسين ملف Robots.txt",
      "إصلاح أخطاء الزحف",
      "تحسين خريطة الموقع XML",
      "توافق مع الجوال",
      "تأمين الموقع (HTTPS)"
    ]
  },
  {
    id: 5,
    title: "بناء الروابط (Backlinks)",
    description: "بناء شبكة روابط خارجية قوية وموثوقة لرفع تصنيف موقعك",
    icon: LinkIcon,
    color: "text-[#eb4438]",
    bgColor: "bg-[#eb4438]/10",
    features: [
      "نشر مقالات استضافية",
      "بناء روابط طبيعية",
      "تحليل روابط المنافسين",
      "تنظيف الروابط الضارة",
      "زيادة الدومين أثورتي"
    ]
  },
  {
    id: 6,
    title: "SEO المحلي",
    description: "تحسين ظهور نشاطك التجاري في نتائج البحث المحلية وخرائط جوجل",
    icon: MapPin,
    color: "text-[#eb4236]",
    bgColor: "bg-[#eb4236]/10",
    features: [
      "تحسين Google My Business",
      "إدارة التقييمات",
      "تحسين الدليل المحلي",
      "استهداف المنطقة الجغرافية",
      "ظهور في الخرائط"
    ]
  }
];

// Featured Projects (SEO Case Studies)
const featuredProjects: ProjectProps[] = [
  {
    title: "زيادة الزيارات العضوية 300%",
    description: "دراسة حالة لمتجر إلكتروني تمكنا من مضاعفة زياراته ومبيعاته خلال 6 أشهر",
    image: "/portfolio/seo-project-1.jpg",
    tags: ["تجارة إلكترونية", "زيادة مبيعات", "تصدر نتائج"]
  },
  {
    title: "تصدر الصفحة الأولى",
    description: "مساعدة شركة خدمات في الوصول للصفحة الأولى لأكثر من 50 كلمة مفتاحية",
    image: "/portfolio/seo-project-2.jpg",
    tags: ["خدمات", "كلمات مفتاحية", "انتشار"]
  },
  {
    title: "تحسين محلي لعيادة طبية",
    description: "زيادة الحجوزات والاتصالات لعيادة طبية من خلال تحسين الظهور المحلي",
    image: "/portfolio/seo-project-3.jpg",
    tags: ["SEO محلي", "خرائط جوجل", "قطاع طبي"]
  }
];

// Extended Portfolio Projects
const allPortfolioProjects: ProjectProps[] = [
  ...featuredProjects,
  {
    title: "إصلاح مشاكل تقنية لموقع إخباري",
    description: "تحسين سرعة وأرشفة موقع إخباري كبير مما أدى لزيادة الزيارات اليومية",
    image: "/portfolio/seo-project-4.jpg",
    tags: ["SEO تقني", "أخبار", "سرعة موقع"]
  },
  {
    title: "استراتيجية محتوى لمدونة تقنية",
    description: "بناء خطة محتوى متكاملة استهدفت كلمات مفتاحية ذات منافسة منخفضة وعائد عالي",
    image: "/portfolio/seo-project-5.jpg",
    tags: ["محتوى", "مدونة", "استراتيجية"]
  },
  {
    title: "حملة بناء روابط لشركة عقارية",
    description: "تنفيذ حملة بناء روابط عالية الجودة رفعت من ثقة الموقع وتصنيفه",
    image: "/portfolio/seo-project-6.jpg",
    tags: ["باك لينك", "عقارات", "سلطة موقع"]
  }
];

// SEO Tools Component
function SEOTools() {
  const tools = [
    { name: "Google Analytics", icon: "/tools/analytics.svg" },
    { name: "Search Console", icon: "/tools/search-console.svg" },
    { name: "Ahrefs", icon: "/tools/ahrefs.svg" },
    { name: "Semrush", icon: "/tools/semrush.svg" },
    { name: "Moz", icon: "/tools/moz.svg" },
    { name: "Screaming Frog", icon: "/tools/screaming-frog.svg" },
    { name: "Yoast SEO", icon: "/tools/yoast.svg" },
    { name: "PageSpeed", icon: "/tools/pagespeed.svg" }
  ];

  return (
    <div className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">أدوات نستخدمها للتحليل والتحسين</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full p-3 shadow-md flex items-center justify-center mb-3">
                {/* Placeholder for tool icons - using generic chart icon if image fails */}
                <div className="text-xs text-center">{tool.name}</div>
              </div>
              <span className="text-sm font-medium text-center">{tool.name}</span>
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
          <BarChart  className="h-16 w-16 text-gray-400" />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <TrendingUp className="h-12 w-12 text-white" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, index) => (
            <span
              key={index}
              className="text-xs py-1 px-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 p-0 h-auto">
          عرض التفاصيل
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
          <h2 className="text-3xl font-bold mb-4 text-foreground">قصص <span className="text-[#eb4438]">نجاح</span></h2>
          <p className="text-muted-foreground">
            نتائج حقيقية حققناها لعملائنا من خلال استراتيجيات SEO مدروسة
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
                : 'text-[#eb4438] hover:bg-[#eb4438]/10'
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
                  ? 'bg-[#eb4438] text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-[#eb4438]/10'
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
                : 'text-[#eb4438] hover:bg-[#eb4438]/10'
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

export default function SEOPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        {/* Glowing elements */}
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-[#eb4438]/20 blur-3xl opacity-30"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 rounded-full bg-[#eb4236]/20 blur-3xl opacity-30"></div>

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-[#eb4438] text-white rounded-full px-6 py-2 mb-6 shadow-md hover:shadow-lg transition-all">
              <span className="font-medium">خدمات تحسين محركات البحث</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-foreground">
              تصدر <span className="text-[#eb4438] pulse-glow">نتائج البحث</span>
              <br className="hidden md:block" />وضاعف زيارات موقعك
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              نساعدك في الوصول إلى عملائك المحتملين من خلال استراتيجيات SEO متطورة تضمن لك الظهور في الصفحات الأولى لمحركات البحث
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-[#eb4438] hover:bg-[#eb4438]/90">
                تحليل مجاني لموقعك
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-[#eb4438] text-[#eb4438] hover:bg-[#eb4438]/10">
                استكشف خدماتنا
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
            <h2 className="text-3xl font-bold mb-4 text-foreground">حلول <span className="text-[#eb4438]">SEO</span> المتكاملة</h2>
            <p className="text-muted-foreground">
              نقدم مجموعة شاملة من خدمات تحسين محركات البحث لضمان تفوقك على المنافسين
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seoServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <SEOTools />

      {/* Portfolio Gallery Section with Pagination */}
      <PortfolioGallery />

      {/* Process Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-foreground">منهجية <span className="text-[#eb4438]">العمل</span></h2>
            <p className="text-muted-foreground">
              خطوات مدروسة نتبعها لتحقيق أفضل النتائج لموقعك
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-[#eb4438]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#eb4438]/20">
                <span className="text-xl font-bold text-[#eb4438]">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">التحليل والتدقيق</h3>
              <p className="text-gray-600 dark:text-gray-300">
                فحص شامل للموقع وتحديد نقاط القوة والضعف وتحليل المنافسين
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-[#fabc05]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#fabc05]/20">
                <span className="text-xl font-bold text-[#fabc05]">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">بناء الاستراتيجية</h3>
              <p className="text-gray-600 dark:text-gray-300">
                وضع خطة عمل مخصصة تشمل الكلمات المفتاحية والمحتوى والتحسينات التقنية
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-[#E86302]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#E86302]/20">
                <span className="text-xl font-bold text-[#E86302]">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">التنفيذ والتحسين</h3>
              <p className="text-gray-600 dark:text-gray-300">
                تطبيق التحسينات الداخلية والخارجية وإنشاء المحتوى وبناء الروابط
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
              <div className="bg-[#34a853]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#34a853]/20">
                <span className="text-xl font-bold text-[#34a853]">4</span>
              </div>
              <h3 className="text-xl font-bold mb-3">المتابعة والتقارير</h3>
              <p className="text-gray-600 dark:text-gray-300">
                مراقبة النتائج بشكل مستمر وتقديم تقارير دورية بالأداء والنمو
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CtaBanner
        title="هل تريد تصدر نتائج البحث؟"
        description="دعنا نساعدك في الوصول إلى القمة وزيادة مبيعاتك من خلال استراتيجيات SEO فعالة"
        buttonText="احصل على استشارة مجانية"
        buttonLink="/contact"
      />

      <Footer />
    </div>
  )
}
