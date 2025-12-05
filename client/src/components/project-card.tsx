import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Heart, Share2, TrendingUp } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectCardProps extends Partial<Project> {
  author?: string;
}

export function ProjectCard({
  title,
  description,
  image,
  category,
  author,
  goal,
  raised,
  daysLeft,
}: ProjectCardProps) {
  const progress = Math.min(((raised || 0) / (goal || 1)) * 100, 100);

  return (
    <Card className="glass-card group overflow-hidden border-0 bg-white/50 dark:bg-slate-900/50">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"}
          alt={title || "Project"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge className="bg-white/90 text-slate-900 backdrop-blur-sm hover:bg-white shadow-sm">
            {category}
          </Badge>
        </div>
        <div className="absolute bottom-4 left-4 right-4 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Button className="w-full bg-white/90 text-slate-900 backdrop-blur-sm hover:bg-white">
            عرض التفاصيل
          </Button>
        </div>
      </div>
      
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">بواسطة {author}</span>
          <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full dark:bg-emerald-900/20 dark:text-emerald-400">
            <TrendingUp className="h-3 w-3" />
            <span>نشط الآن</span>
          </div>
        </div>
        
        <h3 className="mb-2 text-lg font-bold leading-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="mb-4 text-sm text-slate-600 line-clamp-2 dark:text-slate-300">
          {description}
        </p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-semibold text-slate-900 dark:text-white">{(raised || 0).toLocaleString()} ر.س</span>
            <span className="text-slate-500">من {(goal || 0).toLocaleString()} ر.س</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>{Math.round(progress)}% مكتمل</span>
            <span>باقي {daysLeft || 0} يوم</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="border-t border-slate-100 p-4 dark:border-slate-800/50 flex justify-between items-center">
         <Button variant="ghost" size="sm" className="text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10">
           <Heart className="h-4 w-4 mr-1" />
           <span>حفظ</span>
         </Button>
         <Button variant="ghost" size="sm" className="text-slate-500 hover:text-primary hover:bg-primary/10">
           <Share2 className="h-4 w-4 mr-1" />
           <span>مشاركة</span>
         </Button>
      </CardFooter>
    </Card>
  );
}