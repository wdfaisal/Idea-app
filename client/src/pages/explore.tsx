import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ProjectCard } from "@/components/project-card";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

// Import mocked images (reusing existing ones for now, will update with new ones)
import techThumb from "@assets/generated_images/tech_gadget_invention_thumbnail.png";
import ecoThumb from "@assets/generated_images/eco_friendly_invention_thumbnail.png";
import medThumb from "@assets/generated_images/medical_invention_thumbnail.png";

// Mock data
const ALL_PROJECTS = [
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
  {
    id: 2,
    title: "سوار الهوية الرقمي",
    description: "سوار يحل محل جميع بطاقاتك ومفاتيحك باستخدام تقنية التشفير الكمي.",
    category: "تكنولوجيا",
    image: techThumb,
    author: "عمر خالد",
    raised: 45000,
    goal: 50000,
    daysLeft: 5,
  },
  {
    id: 3,
    title: "جهاز التشخيص المنزلي",
    description: "جهاز محمول يكشف عن العلامات الحيوية والأمراض الشائعة في أقل من 30 ثانية.",
    category: "صحة وطب",
    image: medThumb,
    author: "د. ليلى مصطفى",
    raised: 8500,
    goal: 100000,
    daysLeft: 45,
  },
  {
    id: 4,
    title: "طائرة توصيل ذاتية القيادة",
    description: "طائرة درون خفيفة الوزن للتوصيل السريع داخل المدن المزدحمة.",
    category: "تكنولوجيا",
    image: techThumb, // Placeholder until new image is ready
    author: "فريق المستقبل",
    raised: 2000,
    goal: 15000,
    daysLeft: 28,
  },
  {
    id: 5,
    title: "حقيبة الطاقة الشمسية",
    description: "حقيبة ظهر عصرية تشحن أجهزتك أثناء المشي باستخدام ألواح شمسية مرنة.",
    category: "بيئة وطاقة",
    image: ecoThumb, // Placeholder
    author: "سامي الجابر",
    raised: 12000,
    goal: 12000,
    daysLeft: 0,
  },
  {
    id: 6,
    title: "مساعد آلي للمكفوفين",
    description: "نظارة ذكية تصف المحيط للمكفوفين باستخدام الذكاء الاصطناعي.",
    category: "صحة وطب",
    image: medThumb, // Placeholder
    author: "نور الهدى",
    raised: 55000,
    goal: 50000,
    daysLeft: 3,
  },
];

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  
  const filteredProjects = ALL_PROJECTS.filter(p => {
    const matchesSearch = p.title.includes(search) || p.description.includes(search);
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-8 space-y-4">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">استكشف المشاريع</h1>
              
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <Input 
                    placeholder="ابحث عن مشروع، فكرة، أو مخترع..." 
                    className="h-12 pr-12 text-lg shadow-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                
                {/* Filters as Dropdowns */}
                <div className="flex gap-2">
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="h-12 w-[180px]">
                      <SlidersHorizontal className="ml-2 h-4 w-4" />
                      <SelectValue placeholder="التصنيف" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع التصنيفات</SelectItem>
                      <SelectItem value="تكنولوجيا">تكنولوجيا</SelectItem>
                      <SelectItem value="بيئة وطاقة">بيئة وطاقة</SelectItem>
                      <SelectItem value="صحة وطب">صحة وطب</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="outline" className="h-12 px-3" onClick={() => {setCategory("all"); setSearch("")}}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <div key={project.id} className="transition-all hover:-translate-y-1">
                   <Link href={`/project/${project.id}`}>
                     <a className="block h-full">
                       <ProjectCard {...project} />
                     </a>
                   </Link>
                </div>
              ))}
            </div>
            
            {filteredProjects.length === 0 && (
              <div className="text-center py-20">
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 mb-4 text-slate-400">
                  <Search className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">لا توجد نتائج</h3>
                <p className="text-slate-500">جرب البحث بكلمات مختلفة أو تغيير عوامل التصفية</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
        </div>
      </div>
    </div>
  );
}