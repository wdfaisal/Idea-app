import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Check, ChevronRight, ChevronLeft, Upload, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

export default function AddProjectPage() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2 dark:text-white">أطلق فكرتك للعالم</h1>
          <p className="text-slate-500">أنت على بعد خطوات قليلة من تحويل حلمك إلى واقع</p>
        </div>

        {/* Stepper */}
        <div className="mb-8 flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-10 dark:bg-slate-800"></div>
          <div className={`absolute top-1/2 left-0 h-1 bg-primary transition-all duration-500 -z-10`} style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
          
          {[1, 2, 3].map((s) => (
            <div key={s} className={`flex flex-col items-center gap-2 bg-slate-50 dark:bg-slate-950 px-2`}>
              <div className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
                s <= step ? "border-primary bg-primary text-white" : "border-slate-300 bg-white text-slate-300 dark:bg-slate-900 dark:border-slate-700"
              }`}>
                {s < step ? <Check className="h-5 w-5" /> : s}
              </div>
              <span className={`text-xs font-medium ${s <= step ? "text-primary" : "text-slate-400"}`}>
                {s === 1 ? "الأساسيات" : s === 2 ? "التفاصيل والوسائط" : "التمويل"}
              </span>
            </div>
          ))}
        </div>

        <Card className="border-slate-200 shadow-lg dark:border-slate-800">
          <CardContent className="pt-6">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                  <Label>عنوان المشروع</Label>
                  <Input placeholder="مثال: القفاز الذكي للمكفوفين" className="text-lg" />
                  <p className="text-xs text-slate-500">اكتب عنواناً واضحاً ومختصراً يصف فكرتك.</p>
                </div>
                
                <div className="space-y-2">
                  <Label>التصنيف</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر تصنيفاً" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tech">تكنولوجيا</SelectItem>
                      <SelectItem value="art">فنون وتصميم</SelectItem>
                      <SelectItem value="eco">بيئة وطاقة</SelectItem>
                      <SelectItem value="health">صحة وطب</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>نبذة مختصرة</Label>
                  <Textarea placeholder="اشرح فكرتك في جملتين أو ثلاثة..." className="h-24 resize-none" />
                  <p className="text-xs text-slate-500">هذا النص سيظهر في بطاقة المشروع في صفحة الاستكشاف.</p>
                </div>

                <div className="space-y-2">
                  <Label>الموقع</Label>
                  <div className="flex gap-2">
                     <Input placeholder="المدينة" />
                     <Input placeholder="الدولة" defaultValue="المملكة العربية السعودية" />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 hover:border-primary/50 transition-colors cursor-pointer dark:border-slate-700 dark:hover:bg-slate-900">
                  <div className="mx-auto h-12 w-12 text-slate-400 mb-4">
                    <ImageIcon className="h-full w-full" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white">صورة الغلاف</h3>
                  <p className="text-sm text-slate-500 mb-4">اسحب وأفلت الصورة هنا، أو اضغط للاستعراض</p>
                  <Button variant="outline" size="sm">
                    <Upload className="ml-2 h-4 w-4" />
                    رفع صورة
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label>رابط فيديو (اختياري)</Label>
                  <Input placeholder="https://youtube.com/..." />
                  <p className="text-xs text-slate-500">الفيديو يزيد من فرص نجاح مشروعك بنسبة 50%.</p>
                </div>

                <div className="space-y-2">
                  <Label>القصة الكاملة</Label>
                  <Textarea placeholder="احكِ قصة مشروعك، التحديات، والحلول..." className="h-48" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>هدف التمويل ($)</Label>
                    <Input type="number" placeholder="50000" className="text-lg font-bold" />
                  </div>
                  <div className="space-y-2">
                    <Label>مدة الحملة (أيام)</Label>
                    <Input type="number" placeholder="30" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>مكافآت الداعمين</Label>
                    <Button variant="outline" size="sm">+ إضافة مستوى</Button>
                  </div>
                  
                  <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold">مستوى الدعم المبكر</h4>
                      <Badge variant="secondary">$50</Badge>
                    </div>
                    <p className="text-sm text-slate-600 mb-2 dark:text-slate-400">احصل على المنتج بسعر مخفض وحصري للداعمين الأوائل.</p>
                    <div className="text-xs text-slate-400">تاريخ التسليم المتوقع: ديسمبر 2025</div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-200">
                  <Check className="h-5 w-5 flex-shrink-0" />
                  <div className="text-sm">
                    بإرسال هذا المشروع، أنت توافق على شروط الاستخدام وسياسة المنصة الخاصة بالملكية الفكرية.
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          
          <CardFooter className="flex justify-between border-t border-slate-100 pt-6 dark:border-slate-800">
            <Button variant="outline" onClick={prevStep} disabled={step === 1}>
              <ChevronRight className="ml-2 h-4 w-4" />
              السابق
            </Button>
            
            {step < 3 ? (
              <Button onClick={nextStep} className="bg-primary hover:bg-primary/90">
                التالي
                <ChevronLeft className="mr-2 h-4 w-4" />
              </Button>
            ) : (
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                إطلاق المشروع 🚀
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}