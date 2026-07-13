import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";

export function PageNotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="text-slate-500 dark:text-slate-400">هذه الصفحة غير موجودة.</p>
      <Button onClick={() => navigate("/")}>الرجوع للرئيسية</Button>
    </div>
  );
}
