import Hero from '../components/home/Hero'
import Collections from '../components/home/Collections'
import BestSellers from '../components/home/BestSellers'
import EditorialBanner from '../components/home/EditorialBanner'
import NewArrivals from '../components/home/NewArrivals'
import BrandStory from '../components/home/BrandStory'
import Advantages from '../components/home/Advantages'
import Newsletter from '../components/home/Newsletter'
import Seo from '../components/ui/Seo'

export default function Home() {
  return (<>
    <Seo title="Sabda Atelier" description="Perawatan kulit dan tubuh premium dari botani Nusantara. Pesan mudah via WhatsApp." />
    <Hero /><Collections /><BestSellers /><EditorialBanner /><NewArrivals /><BrandStory /><Advantages /><Newsletter />
  </>)
}
