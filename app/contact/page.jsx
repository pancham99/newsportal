import { pageMetadata } from "../../lib/seo";
import AddContactFrom from '../../components/AddContactFrom'
import Addcontacthero from '../../components/Addcontacthero'
import React from 'react'
export const metadata = pageMetadata({
  title: "संपर्क करें",
  description:
    "Top Briefing टीम से संपर्क करें। अपनी राय, खबर से जुड़ी जानकारी या विज्ञापन संबंधी पूछताछ हमें भेजें।",
  path: "/contact",
});

const page = () => {
  return (
    <main className="bg-white min-h-screen">
      <Addcontacthero />
      <section className="px-4 py-12 max-w-5xl mx-auto">
        <AddContactFrom />
      </section>
    </main>
  )
}

export default page
