export default function GoogleTag() {
  return (
    <>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-T94BNYD8RB" />
      <script dangerouslySetInnerHTML={{ __html: `
        if (!['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) {
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { window.dataLayer.push(arguments); };
          window.gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          window.gtag('js', new Date());
          window.gtag('config', 'G-T94BNYD8RB', {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
          let adsConfigured = false;
          window.reportTyentConversion = function () {
            if (!adsConfigured) {
              window.gtag('set', 'ads_data_redaction', true);
              window.gtag('config', 'AW-802308772', {
                send_page_view: false,
                allow_ad_personalization_signals: false
              });
              adsConfigured = true;
            }
            window.gtag('event', 'conversion', {
              send_to: 'AW-802308772/gmjyCLODuIMYEKSFyf4C'
            });
          };
        }
      ` }} />
    </>
  );
}
