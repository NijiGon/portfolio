// Technology logos from Simple Icons (CC0 artwork; the marks belong to their owners).
import {
  siAngular, siCamunda, siGo, siLaravel, siNestjs, siOpenjdk, siPhp, siPrisma, siRabbitmq, siTypescript,
} from 'simple-icons'

const logos = {
  Angular: siAngular, PHP: siPhp, TypeScript: siTypescript, Java: siOpenjdk, Go: siGo,
  Laravel: siLaravel, NestJS: siNestjs, RabbitMQ: siRabbitmq, Camunda: siCamunda, Prisma: siPrisma,
}

export default function TechLogo({ name }) {
  const logo = logos[name]
  if (!logo) return null
  return (
    <svg className="logo" viewBox="0 0 24 24" aria-hidden="true">
      <path d={logo.path} />
    </svg>
  )
}
