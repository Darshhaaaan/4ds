import Link from 'next/link'

export default function ForumsSection() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Community Forums</h2>
        
        <div style={{textAlign: 'center', maxWidth: '600px', margin: '0 auto'}}>
          <p style={{fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '2rem'}}>
            Share experiences, ask questions, and support each other anonymously. Our community is built on trust, respect, and mutual support.
          </p>
          <Link href="/forums" className="btn-primary">
            Explore Forums
          </Link>
        </div>
      </div>
    </section>
  )
}
