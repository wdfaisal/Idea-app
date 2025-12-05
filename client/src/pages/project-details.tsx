import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Clock, Facebook, Heart, Linkedin, MapPin, Share2, Twitter, ShieldAlert, MessageCircle, Play } from "lucide-react";
import { useRoute } from "wouter";

// Import mocked images
import techThumb from "@assets/generated_images/tech_gadget_invention_thumbnail.png";
import ecoThumb from "@assets/generated_images/eco_friendly_invention_thumbnail.png";
import medThumb from "@assets/generated_images/medical_invention_thumbnail.png";
import droneThumb from "@assets/generated_images/drone_delivery_prototype_thumbnail.png";
import avatarMan from "@assets/generated_images/user_avatar_professional_man.png";
import avatarWoman from "@assets/generated_images/user_avatar_creative_woman.png";

// Mock Data (Ideally this would be fetched by ID)
const PROJECT_DATA = {
  id: 1,
  title: "الوعاء الذكي للري الذاتي",
  description: "نظام ذكي يعتني بنباتاتك تلقائيًا باستخدام مستشعرات الرطوبة والذكاء الاصطناعي لتوفير المياه.",
  longDescription: `
    <p>نعاني جميعاً من مشكلة نسيان ري النباتات أو ريها بشكل مفرط، مما يؤدي إلى موتها. الوعاء الذكي هو الحل الأمثل لهذه المشكلة.</p>
    <h3>كيف يعمل؟</h3>
    <p>يحتوي الوعاء على خزان مياه مدمج ونظام استشعار متطور يقيس رطوبة التربة ودرجة الحرارة ومستوى الضوء. يقوم المعالج الدقيق بتحليل هذه البيانات لتحديد الوقت والكمية المثالية للري.</p>
    <h3>المميزات الرئيسية:</h3>
    <ul>
      <li>توفير المياه بنسبة 40%</li>
      <li>تطبيق مرافق لمتابعة صحة النبات</li>
      <li>بطارية تدوم لمدة 6 أشهر</li>
      <li>تصميم عصري يناسب جميع الديكورات</li>
    </ul>
  `,
  category: "بيئة وطاقة",
  image: ecoThumb,
  author: {
    name: "سارة أحمد",
    role: "مهندسة زراعية",
    avatar: avatarWoman,
    bio: "شغوفة بالتقنية والزراعة المستدامة. أعمل على تطوير حلول ذكية للمنازل الخضراء."
  },
  raised: 15000,
  goal: 25000,
  daysLeft: 12,
  backers: 342,
  updates: [
    { date: "15 أكتوبر 2025", title: "تم الانتهاء من النموذج الأولي بنجاح!", content: "يسعدنا أن نعلن أن الاختبارات الأولية كانت ناجحة جداً." },
    { date: "1 أكتوبر 2025", title: "بدء حملة التمويل", content: "انطلقت حملتنا اليوم ونشكر الجميع على الدعم." }
  ],
  comments: [
    { user: "خالد علي", avatar: avatarMan, text: "فكرة رائعة جداً، هل يتوفر بأحجام مختلفة؟", date: "منذ يومين" },
    { user: "منى حسن", avatar: null, text: "أتمنى لكم التوفيق، سأقوم بدعم المشروع.", date: "منذ أسبوع" }
  ]
};

export default function ProjectDetailsPage() {
  // In a real app, we would use params.id to fetch data
  const [, params] = useRoute("/project/:id");
  const project = PROJECT_DATA; // Mocked for now

  const progress = Math.min((project.raised / project.goal) * 100, 100);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center md:text-right">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-4">
             <Badge variant="secondary" className="text-base py-1 px-3">{project.category}</Badge>
             <div className="flex items-center text-slate-500 text-sm">
               <MapPin className="h-4 w-4 ml-1" />
               الرياض، السعودية
             </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{project.title}</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl">{project.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content (Left/Right depending on RTL) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Media */}
            <div className="aspect-video rounded-2xl overflow-hidden relative group bg-black">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-90" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button size="icon" className="h-16 w-16 rounded-full bg-white/20 backdrop-blur-md border border-white/50 hover:bg-white/30 hover:scale-110 transition-all">
                  <Play className="h-8 w-8 text-white ml-1" fill="white" />
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="w-full justify-start h-12 bg-white p-1 border border-slate-200 rounded-xl dark:bg-slate-900 dark:border-slate-800">
                <TabsTrigger value="about" className="flex-1 md:flex-none">عن المشروع</TabsTrigger>
                <TabsTrigger value="risks" className="flex-1 md:flex-none">المخاطر والتحديات</TabsTrigger>
                <TabsTrigger value="updates" className="flex-1 md:flex-none">التحديثات <Badge className="mr-2 bg-slate-100 text-slate-900 hover:bg-slate-200">2</Badge></TabsTrigger>
                <TabsTrigger value="comments" className="flex-1 md:flex-none">التعليقات</TabsTrigger>
              </TabsList>

              <div className="mt-6 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 dark:bg-slate-900 dark:border-slate-800 min-h-[400px]">
                <TabsContent value="about" className="mt-0 prose prose-slate max-w-none dark:prose-invert">
                  <div dangerouslySetInnerHTML={{ __html: project.longDescription }} />
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <img src={droneThumb} className="rounded-xl" alt="Gallery 1" />
                    <img src={techThumb} className="rounded-xl" alt="Gallery 2" />
                  </div>
                </TabsContent>

                <TabsContent value="risks" className="mt-0">
                  <div className="flex gap-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-200">
                    <ShieldAlert className="h-6 w-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold mb-1">الشفافية والمصداقية</h4>
                      <p className="text-sm">كما هو الحال في أي مشروع ابتكاري، قد تواجهنا تحديات في سلسلة التوريد أو التصنيع. نحن ملتزمون بالشفافية الكاملة مع داعمينا في حال حدوث أي تأخير.</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="updates" className="mt-0 space-y-6">
                  {project.updates.map((update, i) => (
                    <div key={i} className="border-l-2 border-slate-200 pl-4 mr-2 md:mr-0 md:pl-0 md:border-l-0 md:border-r-2 md:pr-4 relative pb-8 last:pb-0 dark:border-slate-800">
                       <div className="absolute -right-[21px] top-0 h-4 w-4 rounded-full bg-primary ring-4 ring-white dark:ring-slate-900"></div>
                       <span className="text-xs font-medium text-slate-500">{update.date}</span>
                       <h3 className="text-lg font-bold mt-1 mb-2">{update.title}</h3>
                       <p className="text-slate-600 dark:text-slate-300">{update.content}</p>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="comments" className="mt-0 space-y-6">
                  {project.comments.map((comment, i) => (
                    <div key={i} className="flex gap-4">
                      <Avatar>
                        <AvatarImage src={comment.avatar || ""} />
                        <AvatarFallback>{comment.user[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 bg-slate-50 p-4 rounded-xl rounded-tr-none dark:bg-slate-800/50">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-sm">{comment.user}</span>
                          <span className="text-xs text-slate-400">{comment.date}</span>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                  <Button className="w-full mt-4" variant="outline">
                    <MessageCircle className="ml-2 h-4 w-4" />
                    أضف تعليقاً
                  </Button>
                </TabsContent>
              </div>
            </Tabs>
          </div>

          {/* Sidebar (Left/Right) */}
          <div className="space-y-6">
            {/* Funding Card */}
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl border border-primary/20 shadow-lg shadow-primary/5 p-6 dark:bg-slate-900 dark:border-slate-800 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
                
                <div className="mb-6">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                    ${project.raised.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-500">
                    تم جمعها من هدف ${project.goal.toLocaleString()}
                  </div>
                </div>

                <Progress value={progress} className="h-3 mb-6" />

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{project.backers}</div>
                    <div className="text-xs text-slate-500">داعم للمشروع</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{project.daysLeft}</div>
                    <div className="text-xs text-slate-500">أيام متبقية</div>
                  </div>
                </div>

                <Button className="w-full h-12 text-lg font-bold mb-3 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                  ادعم هذا المشروع
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Heart className="h-4 w-4 ml-2" />
                    حفظ
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Share2 className="h-4 w-4 ml-2" />
                    مشاركة
                  </Button>
                </div>
              </div>

              {/* Creator Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 dark:bg-slate-900 dark:border-slate-800">
                <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-slate-400">عن المبتكر</h3>
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-12 w-12 border-2 border-white shadow-md">
                    <AvatarImage src={project.author.avatar} />
                    <AvatarFallback>SA</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-bold text-lg leading-none">{project.author.name}</div>
                    <div className="text-xs text-slate-500 mt-1">{project.author.role}</div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mb-4 dark:text-slate-400">
                  {project.author.bio}
                </p>
                <Button variant="secondary" className="w-full text-xs">
                  تواصل مع المبتكر
                </Button>
              </div>

              {/* Social Share */}
              <div className="flex justify-center gap-4">
                <Button size="icon" variant="ghost" className="text-slate-400 hover:text-[#1877F2] hover:bg-blue-50">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-slate-400 hover:text-[#1DA1F2] hover:bg-blue-50">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-slate-400 hover:text-[#0A66C2] hover:bg-blue-50">
                  <Linkedin className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}