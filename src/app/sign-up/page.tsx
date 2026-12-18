import type { Metadata } from 'next'

const description =
  'Be first to hear about new music, tour dates and merch drops from Love Is Noise.'

export const metadata: Metadata = {
  title: 'Join the mailing list',
  description,
  alternates: { canonical: '/sign-up' },
  openGraph: {
    url: '/sign-up',
    title: 'Join the mailing list | Love Is Noise',
    description,
    images: '/img/LIN2.webp'
  }
}

const SignUp = () => {
  return (
    <div className="grid h-screen w-full place-items-center">
      <iframe
        width="100%"
        height="450px"
        src="https://7a004a0b.sibforms.com/serve/MUIFAEiy5XpnHOU5d--3wzK-BfDy98Mi5MzwBryV5h2EBLOIt2aQrwjqZVdSWEGWPMICDl_33kha57vS6VAtvtbnYk_3jQW5aSTaMBUTZetcJJ1A1KfJjUwpASkDD_WHZ-abHIKg0Rr-DYvium64EXrUYaAv4pK3tp5eGk7m-r1iw515Q9fVZbts0TtOoVEBGxhp8CCyMexNdV8w"
        frameBorder="0"
        scrolling="auto"
        allowFullScreen
        style={{
          display: 'block',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}
      ></iframe>
    </div>
  )
}

export default SignUp
