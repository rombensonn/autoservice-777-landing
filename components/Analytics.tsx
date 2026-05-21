import Script from "next/script";

export function Analytics() {
  const yandexId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      ) : null}

      {yandexId ? (
        <Script id="ym-init" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
            (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
            ym(${yandexId}, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true });
          `}
        </Script>
      ) : null}

      <Script id="analytics-goals" strategy="afterInteractive">
        {`
          (function () {
            var yandexId = ${JSON.stringify(yandexId || "")};
            var gaId = ${JSON.stringify(gaId || "")};
            function sendGoal(goal) {
              if (!goal) return;
              if (yandexId && window.ym) window.ym(Number(yandexId), "reachGoal", goal);
              if (gaId && window.gtag) window.gtag("event", goal);
            }
            window.dispatchAutoserviceGoal = sendGoal;
            document.addEventListener("click", function (event) {
              var target = event.target && event.target.closest ? event.target.closest("[data-goal]") : null;
              if (target) sendGoal(target.getAttribute("data-goal"));
            });
          })();
        `}
      </Script>
    </>
  );
}
