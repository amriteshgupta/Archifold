import Image from 'next/image';
import { about, getImage } from '@/lib/data';

export const metadata = {
  title: 'About | AstraCoder',
  description: `Learn more about ${about.name}, our principal architect.`,
};

export default function AboutPage() {
  const portrait = getImage(about.imageId);

  return (
    <div className="container py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">About The Architect</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto items-start">
        <div className="md:col-span-1">
          {portrait && (
            <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
              <Image
                src={portrait.imageUrl}
                alt={`Portrait of ${about.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                data-ai-hint={portrait.imageHint}
              />
            </div>
          )}
          <div className="mt-4 text-center md:text-left">
            <p className="font-headline text-2xl font-bold">{about.name}</p>
            <p className="text-primary font-semibold">{about.title}</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-8">
          <div>
            <h2 className="font-headline text-3xl font-bold border-b-2 border-primary pb-2">Biography</h2>
            <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
              {about.bio}
            </p>
          </div>
          <div>
            <h2 className="font-headline text-3xl font-bold border-b-2 border-primary pb-2">Our Philosophy</h2>
            <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
              {about.philosophy}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
