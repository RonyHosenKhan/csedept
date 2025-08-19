import { Header } from "@/components/header"
import { ImageBanner } from "@/components/image-banner"
import { WelcomeMessage } from "@/components/welcome-message"
import { DepartmentHighlights } from "@/components/department-highlights"
import { NoticeBoard } from "@/components/notice-board"
import { Programs } from "@/components/programs"
import { Faculty } from "@/components/faculty"
import { Events } from "@/components/events"
import { AlumniStories } from "@/components/alumni-stories"
import { Footer } from "@/components/footer"
import AcademicPrograms from "@/components/academic-programs"
import { SocialMediaGroups } from "@/components/social-media-groups"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <ImageBanner />
        <WelcomeMessage />
        <DepartmentHighlights />
        <AcademicPrograms />
        <NoticeBoard />
        <Programs />
        <Faculty />
        <Events />
        <AlumniStories />
        <SocialMediaGroups />
      </main>
      <Footer />
    </div>
  )
}
