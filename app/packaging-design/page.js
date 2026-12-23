// import CTA from "@/components/CTA";
// import { GalleryGrid } from "@/components/GalleryGrid";
// import PageBanner from "@/components/PageBanner";
// import { Services2 } from "@/components/Services";
// import { WorkingProcess2 } from "@/components/WorkingProcess";
// import RiddaLayout from "@/layout/RiddaLayout";
// import Link from "next/link";
// const page = () => {
//   return (
//     <RiddaLayout>
//       <PageBanner pageTitle="Packaging Design" pageName="Packaging Design" />


//       <section className="why-choose-area rel z-1">
//         <div className="container px-sm-0   py-130 rpy-100">
//           <div className="row justify-content-between">
//             <div
//               className="col-xl-5 col-lg-6 mt-50 rmt-0 rmb-55"
//               data-aos="fade-left"
//               data-aos-duration={1500}
//               data-aos-offset={50}
//             >
//               <div className="section-title mb-30">
//                 <span className="subtitle mt-10 mb-15">Why Choose Us</span>
//                 <h2>Discover the advantages of our services</h2>
//               </div>
//               <p>
//                 We offer website redesign services. Whether you're looking to
//                 refresh your existing site with new look or need a complete
//                 overhaul, our team can help. We will assess your current
//                 website, identify areas
//               </p>
//               <br />
//               <img
//                 src="assets/images/about/why-choose-us.jpg"
//                 alt="Why Choose Us"
//               />
//             </div>
//             <div
//               className="col-lg-6"
//               data-aos="fade-right"
//               data-aos-duration={1500}
//               data-aos-offset={50}
//             >
//               <div className="why-choose-services">
//                 <div className="service-item style-three">
//                   <div className="icon">
//                     <i className="flaticon-curve" />
//                   </div>
//                   <div className="content">
//                     <h5>
//                       <Link href="service-details">
//                         Modern &amp; Creative Design
//                       </Link>
//                     </h5>
//                     <p>
//                       We design are mobile-friendly fully responsive means they
//                       and function perfectly on all devices.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="service-item style-three">
//                   <div className="icon">
//                     <i className="flaticon-leadership" />
//                   </div>
//                   <div className="content">
//                     <h5>
//                       <Link href="service-details">Dedicated Team Member</Link>
//                     </h5>
//                     <p>
//                       We design are mobile-friendly fully responsive means they
//                       and function perfectly on all devices.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="service-item style-three">
//                   <div className="icon">
//                     <i className="flaticon-satisfaction" />
//                   </div>
//                   <div className="content">
//                     <h5>
//                       <Link href="service-details">
//                         Satisfaction guaranteed
//                       </Link>
//                     </h5>
//                     <p>
//                       We design are mobile-friendly fully responsive means they
//                       and function perfectly on all devices.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="service-item style-three">
//                   <div className="icon">
//                     <i className="flaticon-networking" />
//                   </div>
//                   <div className="content">
//                     <h5>
//                       <Link href="service-details">
//                         Multi-Channel Expertise
//                       </Link>
//                     </h5>
//                     <p>
//                       We design are mobile-friendly fully responsive means they
//                       and function perfectly on all devices.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       <WorkingProcess2 extraClass="bgc-lighter" />
//       <Services2 extraClass="pt-130 rpt-100" />
//       <GalleryGrid/>
//       <CTA />
//     </RiddaLayout>
//   );
// };
// export default page;

import PackagingBeforeAfterSection from "@/components/Packaging-design/PackagingBeforeAfterSection";
import PackagingBrandingSection from "@/components/Packaging-design/PackagingBrandingSection";
import PackagingHero from "@/components/Packaging-design/PackagingHero";
import PackagingShowcaseSection from "@/components/Packaging-design/PackagingShowcaseSection";
import Packaging3DVisualsSection from "@/components/Packaging-design/Packaging3DVisualsSection";
import PackagingSocialFeedSection from "@/components/Packaging-design/PackagingSocialFeedSection";
import PackagingFilmsSection from "@/components/Packaging-design/PackagingFilmsSection";
import PackagingWebAppCtaSection from "@/components/Packaging-design/PackagingWebAppCtaSection";
import PackagingInquirySection from "@/components/Packaging-design/PackagingInquirySection";
import PackagingHowItWorksSection from "@/components/Packaging-design/PackagingHowItWorksSection";
import PackagingTestimonialsSection from "@/components/Packaging-design/PackagingTestimonialsSection";
import PackagingFaqSection from "@/components/Packaging-design/PackagingFaqSection";
import PackagingEnquirySection from "@/components/Packaging-design/PackagingEnquirySection";
import PackagingFooter from "@/components/Packaging-design/PackagingFooter";
import MobileStickyActionBar from "@/components/Packaging-design/MobileStickyActionBar";

export const metadata = {
  title: "Packaging Design Company India | Recreators",
  description:
    "Packaging design and branding agency in India building high-performing FMCG, food, and cosmetic brands.",
};

export default function PackagingDesignPage() {
  return (
    <main className="!relative !min-h-screen !overflow-x-clip">
      {/* ==================== FIXED BACKGROUND IMAGE ==================== */}
      <div
        aria-hidden="true"
        className="!pointer-events-none !fixed !inset-0 !-z-10"
      >
        <img
          src="/assets/images/landing-page/TEXTURES.png"
          alt=""
          className="!h-full !w-full !object-cover"
        />

        {/* Optional brand gradient overlay — remove this block for the raw image */}
        {/* <div
          className="!absolute !inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(255,154,46,0.55) 0%, rgba(240,68,35,0.55) 48%, rgba(230,28,109,0.55) 100%)",
          }}
        /> */}
      </div>

      {/* ==================== PAGE CONTENT ==================== */}
      <div className="!relative !z-10">
        <PackagingHero />
        <PackagingShowcaseSection />
        <PackagingBeforeAfterSection />
        <PackagingBrandingSection />
        <Packaging3DVisualsSection />
        <PackagingSocialFeedSection />
        <PackagingFilmsSection />
        <PackagingWebAppCtaSection />
        <PackagingInquirySection />
        <PackagingHowItWorksSection />
        <PackagingTestimonialsSection />
        <PackagingFaqSection />
        <PackagingEnquirySection />
        <PackagingFooter />
        <MobileStickyActionBar />
      </div>
    </main>
  );
}

// import PackagingBeforeAfterSection from "@/components/Packaging-design/PackagingBeforeAfterSection";
// import PackagingBrandingSection from "@/components/Packaging-design/PackagingBrandingSection";
// import PackagingHero from "@/components/Packaging-design/PackagingHero";
// import PackagingShowcaseSection from "@/components/Packaging-design/PackagingShowcaseSection";
// import Packaging3DVisualsSection from "@/components/Packaging-design/Packaging3DVisualsSection";
// import PackagingSocialFeedSection from "@/components/Packaging-design/PackagingSocialFeedSection";
// import PackagingFilmsSection from "@/components/Packaging-design/PackagingFilmsSection";
// import PackagingWebAppCtaSection from "@/components/Packaging-design/PackagingWebAppCtaSection";
// import PackagingInquirySection from "@/components/Packaging-design/PackagingInquirySection";
// import PackagingHowItWorksSection from "@/components/Packaging-design/PackagingHowItWorksSection";
// import PackagingTestimonialsSection from "@/components/Packaging-design/PackagingTestimonialsSection";
// import PackagingFaqSection from "@/components/Packaging-design/PackagingFaqSection";
// import PackagingEnquirySection from "@/components/Packaging-design/PackagingEnquirySection";
// import PackagingFooter from "@/components/Packaging-design/PackagingFooter";
// import MobileStickyActionBar from "@/components/Packaging-design/MobileStickyActionBar";




// export const metadata = {
//   title: "Packaging Design Company India | Recreators",
//   description:
//     "Packaging design and branding agency in India building high-performing FMCG, food, and cosmetic brands.",
// };

// export default function PackagingDesignPage() {
//   return (
//     <main
//       className="!min-h-screen"
//       style={{
//         backgroundImage:
//           "linear-gradient(90deg, #FF9A2E 0%, #F04423 48%, #E61C6D 100%)",
//       }}
//     >
//       <PackagingHero />
//       <PackagingShowcaseSection />
//       <PackagingBeforeAfterSection />
//       <PackagingBrandingSection />
//       <Packaging3DVisualsSection />
//       <PackagingSocialFeedSection />
//       <PackagingFilmsSection />
//       <PackagingWebAppCtaSection />
//       <PackagingInquirySection />
//       <PackagingHowItWorksSection />
//       <PackagingTestimonialsSection />
//       <PackagingFaqSection />
//       <PackagingEnquirySection />
//       <PackagingFooter />
//       <MobileStickyActionBar />
//     </main>
//   );
// }
