import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <script
        src="https://pub-c323502dc7a54105962f8b169ff52c60.r2.dev/embed.js"
        data-project-id="461af8b8-8236-4e17-913f-47c713203750"
        async
      ></script>
    </>
  )
}
