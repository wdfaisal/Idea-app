import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Cpu, Globe, HeartPulse, Leaf, Lightbulb, Users, Wallet } from "lucide-react";
import { Link } from "wouter";

// Images
import heroBg from "@assets/generated_images/abstract_innovation_network_hero_background.png";
import ecoThumb from "@assets/generated_images/eco_friendly_invention_thumbnail.png";
import techThumb from "@assets/generated_images/tech_gadget_invention_thumbnail.png";
import medThumb from "@assets/generated_images/medical_invention_thumbnail.png";

export default function Home() {
  const categories = [
    { name: "تكنولوجيا", icon: Cpu, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" },
    { name: "بيئة وطاقة", icon: Leaf, color: "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400" },
    { name: "صحة وطب", icon: HeartPulse, color: "bg-rose-100 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400" },
    { name: "إنترنت الأشياء", icon: Globe, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400" },
  ];

  const stats = [
    { label: "مشروع نشط", value: "+1,200", icon: Lightbulb },
    { label: "مستثمر", value: "+450", icon: Wallet },
    { label: "تمويل مكتمل", value: "$12M", icon: Users },
  ];

  const projects = [
    {
      title: "الوعاء الذكي للري الذاتي",
      description: "نظام ذكي يعتني بنباتاتك تلقائيًا باستخدام مستشعرات الرطوبة والذكاء الاصطناعي لتوفير المياه.",
      category: "بيئة وطاقة",
      image: ecoThumb,
      author: "سارة أحمد",
      raised: 15000,
      goal: 25000,
      daysLeft: 12,
    },
    {
      title: "سوار الهوية الرقمي",
      description: "سوار يحل محل جميع بطاقاتك ومفاتيحك باستخدام تقنية التشفير الكمي الآمنة.",
      category: "تكنولوجيا",
      image: techThumb,
      author: "عمر خالد",
      raised: 45000,
      goal: 50000,
      daysLeft: 5,
    },
    {
      title: "جهاز التشخيص المنزلي",
      description: "جهاز محمول يكشف عن العلامات الحيوية والأمراض الشائعة في أقل من 30 ثانية.",
      category: "صحة وطب",
      image: medThumb,
      author: "د. ليلى مصطفى",
      raised: 8500,
      goal: 100000,
      daysLeft: 45,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32 lg:pt-32 lg:pb-40">
        {/* Background decorations */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 to-slate-50 dark:from-slate-950/90 dark:to-slate-950"></div>
          <img 
            src={heroBg} 
            alt="Background" 
            className="h-full w-full object-cover opacity-20 mix-blend-overlay blur-sm"
          />
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white/50 px-3 py-1 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/50">
              <span className="flex h-2 w-2 rounded-full bg-secondary mr-2 animate-pulse"></span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">المنصة الأولى للمبتكرين العرب</span>
            </div>
            
            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl text-slate-900 dark:text-white">
              حول أفكارك إلى <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary relative">
                واقع ملموس
                <svg className="absolute w-full h-3 -bottom-1 right-0 text-secondary opacity-30" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00024 6.99999C18.5002 2.49999 49.0002 0.500049 198.003 1.99999" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
              </span>
            </h1>
            
            <p className="mb-10 text-lg leading-8 text-slate-600 dark:text-slate-300">
              منصة تجمع بين أصحاب الرؤى والمستثمرين. اعرض ابتكارك للعالم، واحصل على التمويل والدعم اللازم لبناء المستقبل.
            </p>
            
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/start">
                <Button size="lg" className="h-12 min-w-[160px] rounded-full bg-primary text-lg font-bold shadow-lg shadow-primary/25 hover:bg-primary/90 hover:scale-105 transition-all">
                  ابدأ مشروعك
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline" className="h-12 min-w-[160px] rounded-full border-slate-200 bg-white/50 text-lg font-medium backdrop-blur-sm hover:bg-white hover:text-primary dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900">
                  تصفح الأفكار
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3 border-y border-slate-200 bg-white/30 backdrop-blur-sm py-8 dark:border-slate-800 dark:bg-slate-900/30">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center justify-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">استكشف حسب التصنيف</h2>
            <Button variant="link" className="text-primary">عرض الكل</Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((cat, index) => (
              <a key={index} href="#" className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-primary/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${cat.color} transition-transform group-hover:scale-110`}>
                  <cat.icon className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary">{cat.name}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-slate-100/50 py-24 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">مشاريع مميزة تبحث عن تمويل</h2>
            <p className="text-slate-600 dark:text-slate-400">اكتشف أحدث الابتكارات التي تستحق دعمك وتساهم في تغيير المستقبل.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button variant="outline" size="lg" className="h-12 min-w-[200px] rounded-full border-primary text-primary hover:bg-primary hover:text-white">
              عرض جميع المشاريع
              <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-square lg:aspect-auto lg:h-[600px]">
               <img 
                src={heroBg} 
                alt="How it works" 
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
              <div className="absolute inset-0 flex flex-col justify-center p-12 text-white">
                <h3 className="text-4xl font-bold mb-6">كيف تعمل المنصة؟</h3>
                <p className="text-lg text-blue-100 mb-8">نسهل عليك رحلة الابتكار من الفكرة وحتى المنتج النهائي في السوق.</p>
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-primary font-bold">1</div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">سجل فكرتك</h4>
                      <p className="text-blue-100 text-sm">قم بإنشاء حساب واشرح فكرتك بوضوح مع الصور والفيديو.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-primary font-bold">2</div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">احصل على الدعم</h4>
                      <p className="text-blue-100 text-sm">تفاعل مع المستثمرين والخبراء لتطوير نموذجك الأولي.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-primary font-bold">3</div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">اطلق مشروعك</h4>
                      <p className="text-blue-100 text-sm">حول النموذج إلى منتج حقيقي وابدأ في البيع والنمو.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:pl-12">
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">لماذا تختار منصتنا؟</h2>
                <p className="text-slate-600 dark:text-slate-400">نحن نوفر بيئة آمنة ومتكاملة لنمو الأفكار وحمايتها.</p>
              </div>

              <div className="grid gap-6">
                {[
                  { title: "حماية الملكية الفكرية", desc: "نوفر أدوات لتوثيق وحماية أفكارك قبل عرضها." },
                  { title: "شبكة مستثمرين موثوقة", desc: "جميع المستثمرين في منصتنا تم التحقق من هوياتهم." },
                  { title: "دعم فني وقانوني", desc: "فريق من الخبراء جاهز لمساعدتك في أي وقت." },
                  { title: "عمولة تنافسية", desc: "نأخذ نسبة بسيطة فقط عند نجاح تمويل مشروعك." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all dark:bg-slate-900 dark:border-slate-800">
                    <div className="mt-1">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                <Lightbulb className="h-5 w-5" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight">أفكار تك</span>
            </div>
            <div className="flex gap-8 text-sm text-slate-500">
              <a href="#" className="hover:text-primary">عن المنصة</a>
              <a href="#" className="hover:text-primary">شروط الاستخدام</a>
              <a href="#" className="hover:text-primary">سياسة الخصوصية</a>
              <a href="#" className="hover:text-primary">تواصل معنا</a>
            </div>
            <div className="text-sm text-slate-400">
              © 2024 جميع الحقوق محفوظة
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}