import Image, { type StaticImageData } from 'next/image';

/** Another organization's logo, unmodified. The background is white in both themes, which is what these files are made for. */
export function LogoPlaque({ image, name, large = false }: { image: StaticImageData; name: string; large?: boolean }) {
  return (
    <span className={`plaque ${large ? 'h-24 w-60' : 'h-16 w-44'}`}>
      <Image src={image} alt={`${name} logo`} sizes={large ? '210px' : '150px'} className={`h-auto w-auto max-w-full ${large ? 'max-h-16' : 'max-h-9'}`} />
    </span>
  );
}
