import './SocialLinks.css'

const profiles = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/periakedu/',
    platform: 'facebook'
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/periakedu/',
    platform: 'instagram'
  }
]

function SocialIcon({ platform }) {
  if (platform === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M14 21v-8h3l.5-3H14V8c0-1 .3-2 2-2h2V3.3C17.4 3.1 16.3 3 15 3c-3 0-5 1.8-5 5v2H7v3h3v8z"/>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  )
}

export default function SocialLinks({ compact = false }) {
  return (
    <section
      className={'pk-social' + (compact ? ' pk-social-compact' : '')}
      aria-label="Periak Education social media"
    >
      <div className="pk-social-copy">
        <strong>
          {compact ? 'Follow Periak Education' : 'Stay connected'}
        </strong>

        {!compact && (
          <p>
            Follow Periak Education for nursing revision
            tips, learning resources and updates.
          </p>
        )}
      </div>

      <div className="pk-social-links">
        {profiles.map(profile => (
          <a
            key={profile.platform}
            className={'pk-social-link pk-social-' + profile.platform}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={'Follow Periak Education on ' + profile.name + ' (opens in a new tab)'}
          >
            <SocialIcon platform={profile.platform}/>
            <span>{profile.name}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
