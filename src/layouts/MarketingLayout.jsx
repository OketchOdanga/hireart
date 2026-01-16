import Navbar from '../components/Navbar'
import AnnouncementBar from '../components/AnnouncementBar'
import Footer from '../components/Footer'


export default function MarketingLayout({ children }) {
  return (
    <>
      <Navbar />
      <AnnouncementBar />
      {children}
      <Footer />
    </>
  )
}
