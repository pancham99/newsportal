import { pageMetadata } from "../../lib/seo";
import AboutUs from '../../components/AboutUs'
import React from 'react'

export const metadata = pageMetadata({
  title: "हमारे बारे में",
  description:
    "Top Briefing के बारे में जानें — भारत का भरोसेमंद हिंदी न्यूज़ पोर्टल, जो ब्रेकिंग न्यूज़, राजनीति, खेल, मनोरंजन और टेक की खबरें आप तक पहुंचाता है।",
  path: "/about",
});

const Page = () => {
  return (
    <div>
      <AboutUs />
    </div>
  )
}

export default Page
