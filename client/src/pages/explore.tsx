import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProjectCard } from "@/components/project-card";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["projects", category, search],
    queryFn: () => api.getProjects({ category, search }),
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
                      <SelectItem value="تقنية">تقنية</SelectItem>
                      <SelectItem value="طاقة">طاقة</SelectItem>
                      <SelectItem value="صحة">صحة</SelectItem>
                      <SelectItem value="تعليم">تعليم</SelectItem>
                      <SelectItem value="تجارة">تجارة</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="outline" className="h-12 px-3" onClick={() => {setCategory("all"); setSearch("")}}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {isLoading ? (
              <div className="grid gap-8 md:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-96 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : (
              <>
                <div className="grid gap-8 md:grid-cols-2">
                  {projects.map((project) => (
                    <div key={project.id} className="transition-all hover:-translate-y-1">
                      <Link href={`/project/${project.id}`}>
                        <a className="block h-full" data-testid={`link-project-${project.id}`}>
                          <ProjectCard {...project} />
                        </a>
                      </Link>
                    </div>
                  ))}
                </div>
                
                {projects.length === 0 && (
                  <div className="text-center py-20">
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 mb-4 text-slate-400">
                      <Search className="h-10 w-10" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">لا توجد نتائج</h3>
                    <p className="text-slate-500 dark:text-slate-400">جرب البحث بكلمات مختلفة أو تغيير عوامل التصفية</p>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}