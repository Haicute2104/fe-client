"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

function PaymentResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  const resultCode = searchParams.get("resultCode");
  const message = searchParams.get("message") || "";
  const extraDataRaw = searchParams.get("extraData") || "";

  const isSuccess = resultCode === "0";

  let tableSlug = "";
  try {
    const decoded = JSON.parse(atob(extraDataRaw));
    tableSlug = decoded.slug || "";
  } catch {
    tableSlug = "";
  }

  const returnUrl = tableSlug ? `/menu/${tableSlug}` : "/";

  useEffect(() => {
    if (countdown <= 0) {
      router.push(returnUrl);
      return;
    }
    const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, router, returnUrl]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-lg">
        {isSuccess ? (
          <>
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-10 w-10 text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Thanh toán thành công!
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Cảm ơn bạn đã sử dụng dịch vụ
            </p>
          </>
        ) : (
          <>
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-rose-100">
              <XCircle className="h-10 w-10 text-rose-500" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Thanh toán thất bại
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {message || "Đã có lỗi xảy ra, vui lòng thử lại"}
            </p>
          </>
        )}

        <div className="mt-6 text-sm text-slate-400">
          Tự động quay lại sau{" "}
          <span className="font-bold text-slate-600">{countdown}s</span>
        </div>

        <button
          onClick={() => router.push(returnUrl)}
          className="mt-4 w-full rounded-xl bg-[#ACCAE1] px-4 py-3 text-sm font-semibold text-white active:scale-[0.98] transition-transform"
        >
          Quay lại đặt hàng
        </button>
      </div>
    </div>
  );
}

export default function PaymentResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
        </div>
      }
    >
      <PaymentResultContent />
    </Suspense>
  );
}
