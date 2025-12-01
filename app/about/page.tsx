import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Award, Users, Target, Lightbulb, TrendingUp, CheckCircle } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        {/* Glowing elements */}
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-[#E86302]/20 blur-3xl opacity-30"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 rounded-full bg-[#ea4235]/20 blur-3xl opacity-30"></div>

        <div className="container px-4 mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1 text-center md:text-right">
              <div className="inline-block bg-[#E86302] text-white rounded-full px-6 py-2 mb-6 shadow-md hover:shadow-lg transition-all">
                <span className="font-medium">مــن نــحــن</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-foreground">
                نــحــن <span className="text-[#E86302] pulse-glow">Yussef Dev Studio</span>
                <br className="hidden md:block" />نـحـن نُطوّر الـتـجـارب الرقـمـيـة
              </h1>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl md:mr-0 mx-auto">
                نقدم حلول برمجية متكاملة — تصميم وتطوير مواقع وتطبيقات ويب، تحسين الظهور في محركات البحث، استضافة ودعم فني، وإعادة تطوير المتاجر والمواقع. نعمل مع المؤسسات، والشركات الصغيرة والمتوسطة، ووكالات الدعاية والتسويق لتسريع نمو أعمالهم رقمياً.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-end">
                <Button asChild size="lg" variant="default">
                  <Link href="/contact" className="flex items-center">
                    تــواصــل مــعــنــا
                    <ChevronLeft className="mr-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="relative z-10 rounded-xl overflow-hidden shadow-lg card-hover">
                <Image
                  src="/placeholder.svg?height=600&width=600"
                  alt="فريق Yussef Dev Studio"
                  width={600}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full bg-[#E86302]/10 rounded-xl transform rotate-3 border border-[#E86302]/20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="rounded-lg overflow-hidden shadow-lg">
                      <Image
                        src="/placeholder.svg?height=300&width=300"
                        alt="صورة من تاريخ الشركة"
                        width={300}
                        height={300}
                        className="w-full h-auto"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-lg">
                      <Image
                        src="/placeholder.svg?height=300&width=300"
                        alt="لحظات من رحلتنا"
                        width={300}
                        height={300}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="rounded-lg overflow-hidden shadow-lg">
                      <Image
                        src="/placeholder.svg?height=300&width=300"
                        alt="فريق العمل"
                        width={300}
                        height={300}
                        className="w-full h-auto"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-lg">
                      <Image
                        src="/placeholder.svg?height=300&width=300"
                        alt="مكتب الشركة"
                        width={300}
                        height={300}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </div>
                <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full bg-[#E86302]/10 rounded-xl transform rotate-3 border border-[#E86302]/20"></div>
              </div>
            </div>
            <div className="lg:w-1/2 text-right">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                <span className="text-[#E86302]">قــصــتــنــا</span> ورحــلــتــنــا
              </h2>
              <p className="text-muted-foreground mb-6">
                تأسست Yussef Dev Studio برؤية واضحة: تقديم حلول رقمية عملية وقابلة للنمو تُمكّن المؤسسات والشركات من الوصول إلى عملائها بكفاءة أكبر. بدأنا بفريق صغير متخصّص ثم تطورنا على مدار السنوات لنقدّم خدمات متكاملة تشمل التطوير، التصميم، والـSEO.
              </p>
              <p className="text-muted-foreground mb-6">
                نعمل بشراكات طويلة الأمد مع عملائنا ونفهم تحديات كل عمل على حدة، لذلك نصمم حلول مخصّصة تضمن نتائج قابلة للقياس وتحسين مستمر للأداء وتجربة المستخدم.
              </p>
              <p className="text-muted-foreground">
                فريقنا يجمع بين مهارات التصميم، التطوير، والتسويق الرقمي لتقديم نهج متوازن يضمن تحويل الأفكار إلى منتجات رقمية عملية تحقق أهداف العمل.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-foreground">قــيــمــنــا <span className="text-[#E86302]">ومــبــادئــنــا</span></h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              نؤمن بأن نجاح عملائنا هو مقياس نجاحنا، لذلك نلتزم بمجموعة قيم توجه كل أعمالنا وقراراتنا.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg shadow-md border border-border hover:border-[#E86302]/50 transition-all">
              <div className="bg-[#E86302]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#E86302]/20">
                <Award className="h-8 w-8 text-[#E86302]" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">الــتــمــيــز والإبــداع</h3>
              <p className="text-muted-foreground">
                نقدم حلول برمجية وتصميمية مبتكرة تركز على قابلية التوسعة وسهولة الاستخدام مع نتائج مرئية وأداء عالي.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-md border border-border hover:border-[#ea4235]/50 transition-all">
              <div className="bg-[#ea4235]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#ea4235]/20">
                <Users className="h-8 w-8 text-[#ea4235]" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">الشــراكــة والتــعــاون</h3>
              <p className="text-muted-foreground">
                نتعامل مع عملائنا كشركاء حقيقيين ونقدّم استشارات تقنية وتسويقية تستهدف نمو عملهم وتحسين العائد على الاستثمار.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-md border border-border hover:border-[#fabc05]/50 transition-all">
              <div className="bg-[#fabc05]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 border border-[#fabc05]/20">
                <Target className="h-8 w-8 text-[#fabc05]" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">الالــتــزام بالنــتــائــج</h3>
              <p className="text-muted-foreground">
                نلتزم بنتائج قابلة للقياس: زيادات في الزيارات، تحسينات في التحويل، وسرعة تحميل أفضل وتجربة مستخدم محسّنة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 text-right">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                <span className="text-[#E86302]">لــمــاذا</span> تــخــتــارنــا؟
              </h2>
              <p className="text-muted-foreground mb-8">
                لأننا نجمع بين خبرة تقنية وسلوك تجاري يهدف لتعظيم قيمة مشروعك الرقمي — من التصميم إلى التسليم والدعم المستمر.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#E86302]/10 p-2 rounded-full border border-[#E86302]/20 mt-1">
                    <Lightbulb className="h-5 w-5 text-[#E86302]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">رؤيــة تقنية واستراتيجية</h3>
                    <p className="text-muted-foreground">
                      نقدم حلولاً تستند إلى فهم عميق للأهداف التجارية لضمان أن تكون التكنولوجيا محركاً للنمو وليس مجرد أداة.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#ea4235]/10 p-2 rounded-full border border-[#ea4235]/20 mt-1">
                    <TrendingUp className="h-5 w-5 text-[#ea4235]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">نــتــائــج مــلــمــوســة</h3>
                    <p className="text-muted-foreground">
                      نركز على مؤشرات الأداء الفعلية: سرعة الموقع، ترتيب البحث، ومعدل التحويل، ونقدّم تقارير دورية واضحة.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#fabc05]/10 p-2 rounded-full border border-[#fabc05]/20 mt-1">
                    <CheckCircle className="h-5 w-5 text-[#fabc05]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">دعم فني وتقني مستمر</h3>
                    <p className="text-muted-foreground">
                      نقدم دعمًا سريع الاستجابة على مدار تنفيذ المشروع وبعد التسليم لضمان استقرار التشغيل وسرعة حل أي مشكلة.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="relative">
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/placeholder.svg?height=600&width=600"
                    alt="لماذا تختارنا"
                    width={600}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full bg-[#E86302]/10 rounded-xl transform rotate-3 border border-[#E86302]/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-muted/20">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4 text-foreground">خــدمــاتــنــا</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              حلولنا مصمّمة لتناسب احتياجات المؤسسات، والشركات الصغيرة والمتوسطة، ووكالات التسويق والدعاية، والأعمال الفردية.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card p-6 rounded-lg shadow-md border border-border hover:border-[#E86302]/50 transition-all text-right">
              <div className="flex items-center justify-between mb-4">
                <div className="text-[#E86302]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground">تصميم وتطوير مواقع وتطبيقات الويب</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                تصميم واجهات مستخدم عصرية، تطوير نظم قوية وقابلة للتوسع، وتحويل أفكارك إلى منتجات رقمية تعمل بكفاءة عبر الأجهزة.
              </p>
              <Link href="/services/web-development" className="text-[#E86302] font-medium">اعرف المزيد →</Link>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-md border border-border hover:border-[#ea4235]/50 transition-all text-right">
              <div className="flex items-center justify-between mb-4">
                <div className="text-[#ea4235]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10c0 6-9 11-9 11s-9-5-9-11a9 9 0 1118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></circle>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground">تحسين ظهور محركات البحث (SEO)</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                استراتيجيات محتوى وبنية تقنية لرفع ترتيبك في محركات البحث وزيادة الزيارات العضوية وجودة العملاء المحتملين.
              </p>
              <Link href="/services/seo" className="text-[#E86302] font-medium">اعرف المزيد →</Link>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-md border border-border hover:border-[#fabc05]/50 transition-all text-right">
              <div className="flex items-center justify-between mb-4">
                <div className="text-[#fabc05]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"></rect>
                    <path d="M7 21h10" stroke="currentColor" strokeWidth="1.5"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground">حلول الاستضافة والدومينات</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                اختيار خوادم مناسبة، إعداد استضافة آمنة وسريعة، وإدارة الدومينات لتضمن استمرارية التشغيل وحماية بياناتك.
              </p>
              <Link href="/services/hosting" className="text-[#E86302] font-medium">اعرف المزيد →</Link>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-md border border-border hover:border-[#C26510]/50 transition-all text-right">
              <div className="flex items-center justify-between mb-4">
                <div className="text-[#C26510]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 20v-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                    <path d="M8 12l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                    <path d="M21 12v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground">إعادة تطوير المواقع والمتاجر الإلكترونية</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                تحديث الواجهات ورفع الأداء الأمني وتجربة المستخدم لزيادة معدل التحويل وتحسين تجربة العملاء.
              </p>
              <Link href="/services/revamp" className="text-[#E86302] font-medium">اعرف المزيد →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#E86302]/95 via-[#E86302]/90 to-[#E86302]/80">
          <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
        </div>

        <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/30 blur-3xl opacity-70 animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-white/30 blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-white/30 bg-white/10 shadow-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight text-white">
              هــل أنــت جاهــز لــتــحــويــل مشروعــك إلــى تجــربــة رقمــيــة مــؤثــرة؟
            </h2>
            <p className="mb-8 max-w-2xl mx-auto text-base md:text-lg text-white/90">
              اطلب استشارة مجانية الآن، واحصل على خطة عمل مخصصة لاحتياجات مؤسستك مع دعم فني وتقني قوي طوال دورة المشروع وبعد التسليم.
            </p>

            <Button
              asChild
              className="bg-white text-[#E86302] hover:bg-blue-50 font-medium shadow-lg hover:shadow-xl transition-all border-0 px-6 py-5 text-base"
            >
              <Link href="/contact" className="flex items-center gap-2">
                <span>تــواصــل مــعــنــا الآن</span>
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
