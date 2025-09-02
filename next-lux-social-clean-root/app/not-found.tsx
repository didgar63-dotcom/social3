export default function NotFound() {
  return (
    <div style={{maxWidth:760, margin:'80px auto', padding:24, textAlign:'center', fontFamily:'Inter, system-ui'}}>
      <h1 style={{fontSize:32, marginBottom:12}}>404 — صفحه پیدا نشد</h1>
      <p style={{color:'#666', marginBottom:8}}>
        به نظر مسیر موردنظر شما وجود ندارد. اگر این سایت را تازه روی Vercel دیپلوی کرده‌اید، احتمال دارد که
        ساخت (build) پروژه با خطا مواجه شده باشد یا تنظیمات پروژه در Vercel نیاز به بررسی دارد.
      </p>
      <div style={{marginTop:18, padding:16, borderRadius:12, background:'#fff', boxShadow:'0 8px 20px rgba(0,0,0,0.06)'}}>
        <strong>برای رفع مشکل:</strong>
        <ol style={{textAlign:'left'}}>
          <li>در داشبورد Vercel، لاگ‌های Build را باز کنید و دنبال خطاهای نصب یا کامپایل بگردید.</li>
          <li>اطمینان حاصل کنید که متغیر `DATABASE_URL` به درستی تنظیم شده (مخصوصاً اگر migrations در build اجرا می‌شوند).</li>
          <li>در لوکال: `npm ci` و سپس `npm run build` را اجرا کنید و هر خطا را رفع کنید.</li>
          <li>اگر همه‌چیز درست است، لاگ‌های runtime را هم بررسی کنید (در Deployment → View Logs).</li>
        </ol>
      </div>
      <p style={{marginTop:16}}>اگر می‌خواهی، لاگ‌ها را اینجا paste کن تا من دقیقاً خطاها را برایت رفع کنم.</p>
    </div>
  )
}
