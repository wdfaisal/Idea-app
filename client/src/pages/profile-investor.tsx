import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Building2, Briefcase, Globe, TrendingUp, CheckCircle2 } from "lucide-react";
import avatarMan from "@assets/generated_images/user_avatar_professional_man.png";
import techThumb from "@assets/generated_images/tech_gadget_invention_thumbnail.png";
import medThumb from "@assets/generated_images/medical_invention_thumbnail.png";

export default function InvestorProfile() {
  const portfolio = [
    {
      name: "TechVibe",
      category: "تكنولوجيا",
      image: techThumb,
      roi: "+120%",
      status: "ناجح"
    },
    {
      name: "MedScan",
      category: "صحة وطب",
      image: medThumb,
      roi: "قيد النمو",
      status: "نشط"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Cover Image */}
        <div className="h-48 md:h-64 w-full rounded-2xl bg-slate-900 mb-12 relative overflow-hidden flex items-center justify-center">
           <div className="text-white/10 text-9xl font-bold select-none">INVEST</div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 -mt-20">
          {/* Sidebar Profile Info */}
          <div className="lg:col-span-1">
            <Card className="border-slate-200 shadow-lg dark:border-slate-800">
              <CardContent className="pt-0 pb-6 flex flex-col items-center text-center relative">
                <div className="relative -mt-16 mb-4">
                   <Avatar className="h-32 w-32 border-4 border-white shadow-md">
                    <AvatarImage src={avatarMan} />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Badge className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 border-2 border-white h-6 w-6 p-0 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="h-3 w-3 text-white" />
                  </Badge>
                </div>
                
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">سلطان العمري</h2>
                <p className="text-sm text-slate-500 font-medium mb-4">مستثمر ملائكي & رائد أعمال</p>
                
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
                  <MapPin className="h-4 w-4" />
                  دبي، الإمارات
                </div>

                <div className="flex gap-2 w-full mb-6">
                  <Button className="flex-1 bg-slate-900 hover:bg-slate-800">تقديم عرض</Button>
                  <Button variant="outline" size="icon"><Globe className="h-4 w-4" /></Button>
                </div>

                <div className="w-full space-y-4 text-right border-t border-slate-100 pt-6 dark:border-slate-800">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">نطاق الاستثمار</span>
                    <span className="font-medium">$10k - $50k</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">الاستثمارات</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">الاهتمامات</span>
                    <span className="font-medium text-xs bg-slate-100 px-2 py-1 rounded">Tech, AI, Health</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>استراتيجية الاستثمار</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 leading-relaxed dark:text-slate-300">
                  أركز في استثماراتي على الشركات الناشئة في مرحلة ما قبل التأسيس (Pre-seed) ومرحلة التأسيس (Seed) في منطقة الشرق الأوسط وشمال أفريقيا. 
                  أبحث عن فرق عمل قوية لديها حلول مبتكرة لمشاكل حقيقية، خاصة في قطاعات التكنولوجيا المالية، الصحة الرقمية، والذكاء الاصطناعي.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                    <Building2 className="h-6 w-6 text-primary mb-2" />
                    <h4 className="font-bold text-sm">مراحل الاستثمار</h4>
                    <p className="text-xs text-slate-500 mt-1">Pre-seed, Seed</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                    <Briefcase className="h-6 w-6 text-primary mb-2" />
                    <h4 className="font-bold text-sm">القطاعات</h4>
                    <p className="text-xs text-slate-500 mt-1">Fintech, HealthTech, AI</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                    <TrendingUp className="h-6 w-6 text-primary mb-2" />
                    <h4 className="font-bold text-sm">متوسط الاستثمار</h4>
                    <p className="text-xs text-slate-500 mt-1">$25,000</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">محفظة الاستثمار</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {portfolio.map((item, idx) => (
                  <div key={idx} className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 hover:border-primary/50 hover:shadow-md transition-all dark:border-slate-800 dark:bg-slate-900">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-lg">{item.name}</h4>
                        <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200">{item.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-500 mb-2">{item.category}</p>
                      <div className="text-xs font-medium text-slate-900 dark:text-slate-300">
                        العائد المتوقع: <span className="text-green-600">{item.roi}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}