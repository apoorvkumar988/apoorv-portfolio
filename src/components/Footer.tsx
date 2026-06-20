import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="font-semibold text-foreground mb-2">Apoorv Kumar</p>
            <p className="text-sm text-muted max-w-md">
              Senior Product Manager building consumer AI, personalisation, and recommendation systems at marketplace scale.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/work" className="text-muted hover:text-foreground transition-colors">
              Work
            </Link>
            <Link href="/systems" className="text-muted hover:text-foreground transition-colors">
              Systems
            </Link>
            <Link href="/about" className="text-muted hover:text-foreground transition-colors">
              About
            </Link>
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <a
              href="https://linkedin.com/in/apoorv-kumar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:apoorv.kumar.civ16@itbhu.ac.in"
              className="text-muted hover:text-foreground transition-colors"
            >
              Email
            </a>
            <a
              href="/Apoorv_Kumar_Resume.pdf"
              className="text-muted hover:text-foreground transition-colors"
            >
              Download Resume
            </a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-border text-xs text-muted-light">
          &copy; {new Date().getFullYear()} Apoorv Kumar
        </div>
      </div>
    </footer>
  )
}
