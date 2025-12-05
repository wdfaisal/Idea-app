import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Calendar, Mail, Link as LinkIcon, Twitter, Linkedin, Award, Lightbulb, TrendingUp } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import avatarWoman from "@assets/generated_images/user_avatar_creative_woman.png";
import ecoThumb from "@assets/generated_images/eco_friendly_invention_thumbnail.png";

export default function InventorProfile() {
  const projects = [
    {
      id: 1,
      title: "الوعاء الذكي للري الذاتي",
      description: "نظام ذكي يعتني بنباتاتك تلقائيًا باستخدام مستشعرات الرطوبة والذكاء الاصطناعي.",
      category: "بيئة وطاقة",
      image: ecoThumb,
      author: "سارة أحمد",
      raised: 15000,
      goal: 25000,
      daysLeft: 12,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Cover Image */}
        <div className="h-48 md:h-64 w-full rounded-2xl bg-gradient-to-r from-primary/80 to-secondary/80 mb-12 relative overflow-hidden">
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 -mt-20">
          {/* Sidebar Profile Info */}
          <div className="lg:col-span-1">
            <Card className="border-slate-200 shadow-lg dark:border-slate-800">
              <CardContent className="pt-0 pb-6 flex flex-col items-center text-center relative">
                <div className="relative -mt-16 mb-4">
                   <Avatar className="h-32 w-32 border-4 border-white shadow-md">
                    <AvatarImage src={avatarWoman} />
                    <AvatarFallback>SA</AvatarFallback>
                  </Avatar>
                  <Badge className="absolute bottom-0 right-0 bg-green-500 hover:bg-green-600 border-2 border-white h-6 w-6 p-0 rounded-full flex items-center justify-center">
                    <Award className="h-3 w-3 text-white" />
                  </Badge>
                </div>
                
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">سارة أحمد</h2>
                <p className="text-sm text-primary font-medium mb-4">مخترعة ومهندسة زراعية</p>
                
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
                  <MapPin className="h-4 w-4" />
                  الرياض، السعودية
                </div>

                <div className="flex gap-2 w-full mb-6">
                  <Button className="flex-1">تواصل</Button>
                  <Button variant="outline" size="icon"><Twitter className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon"><Linkedin className="h-4 w-4" /></Button>
                </div>

                <div className="w-full space-y-4 text-right border-t border-slate-100 pt-6 dark:border-slate-800">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">عضو منذ</span>
                    <span className="font-medium">يناير 2023</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">المشاريع</span>
                    <span className="font-medium">3</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">التقييم</span>
                    <span className="font-medium text-yellow-500">★★★★★ (4.9)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>نبذة عني</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 leading-relaxed dark:text-slate-300">
                  أعمل كمهندسة زراعية ولدي شغف كبير بدمج التكنولوجيا في الزراعة المستدامة. 
                  هدفي هو ابتكار حلول ذكية تساعد في توفير المياه وتحسين جودة المحاصيل الزراعية في المناطق الجافة.
                  حاصلة على براءة اختراع في أنظمة الري الذكية وفزت بجائزة المبتكر العربي الشاب لعام 2024.
                </p>

                <div className="mt-6">
                  <h4 className="font-bold mb-3">المهارات</h4>
                  <div className="flex flex-wrap gap-2">
                    {["إنترنت الأشياء", "الزراعة الذكية", "الذكاء الاصطناعي", "تصميم المنتجات", "الاستدامة"].map(skill => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="projects">
              <TabsList className="w-full justify-start h-12 bg-transparent border-b border-slate-200 rounded-none p-0 dark:border-slate-800">
                <TabsTrigger value="projects" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">مشاريعي (3)</TabsTrigger>
                <TabsTrigger value="backed" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">مشاريع دعمتها</TabsTrigger>
              </TabsList>
              
              <TabsContent value="projects" className="mt-6">
                <div className="grid gap-6 md:grid-cols-2">
                  {projects.map((project) => (
                    <ProjectCard key={project.id} {...project} />
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="backed" className="mt-6">
                 <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200 dark:bg-slate-900 dark:border-slate-800">
                   لا توجد مشاريع مدعومة للعرض
                 </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}