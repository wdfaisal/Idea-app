import { Link } from "wouter";
import { Lightbulb, Search, Menu, User, Rocket, Briefcase, Menu as MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-lg transition-all dark:bg-slate-900/80 dark:border-slate-800/50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white shadow-lg shadow-primary/20">
              <Lightbulb className="h-5 w-5" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              أفكار <span className="text-primary">تك</span>
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/explore">
            <a className="text-sm font-medium text-slate-600 transition-colors hover:text-primary dark:text-slate-300">تصفح المشاريع</a>
          </Link>
          {/*
          <Link href="/investors">
            <a className="text-sm font-medium text-slate-600 transition-colors hover:text-primary dark:text-slate-300">للمستثمرين</a>
          </Link>
          <Link href="/inventors">
            <a className="text-sm font-medium text-slate-600 transition-colors hover:text-primary dark:text-slate-300">للمخترعين</a>
          </Link>
          */}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="ابحث عن فكرة..." 
              className="h-9 w-64 rounded-full border border-slate-200 bg-slate-50 pr-9 pl-4 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>
          <Link href="/profile/inventor/1">
             <Button variant="ghost" size="icon" className="text-slate-600 hover:text-primary" title="ملف المخترع">
              <User className="h-5 w-5" />
            </Button>
          </Link>
          {/* Demo link for investor profile */}
          <Link href="/profile/investor/1">
             <Button variant="ghost" size="icon" className="text-slate-600 hover:text-primary" title="ملف المستثمر">
              <Briefcase className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/start">
            <Button className="rounded-full bg-primary px-6 font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90">
              أضف مشروعك
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <MenuIcon className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px]">
            <div className="flex flex-col gap-8 mt-8">
              <div className="flex flex-col gap-4">
                <Link href="/explore" onClick={() => setIsOpen(false)}>
                  <a className="text-lg font-medium">تصفح المشاريع</a>
                </Link>
                <Link href="/auth" onClick={() => setIsOpen(false)}>
                  <a className="text-lg font-medium">تسجيل الدخول</a>
                </Link>
              </div>
              <div className="h-px w-full bg-slate-200 dark:bg-slate-800" />
              <Link href="/start" onClick={() => setIsOpen(false)}>
                <Button className="w-full rounded-full bg-primary font-bold text-white">
                  أضف مشروعك
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}