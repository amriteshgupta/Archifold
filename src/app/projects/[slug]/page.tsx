import { notFound } from 'next/navigation';
import Image from 'next/image';
import { projects, getImage } from '@/lib/data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | AstraCoder`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const allImages = [project.featuredImage, ...project.images];

  return (
    <div className="container py-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">{project.title}</h1>
          <div className="mt-4 flex justify-center items-center gap-4">
            <Badge variant="secondary">{project.category}</Badge>
            <span className="text-muted-foreground">{project.year}</span>
            <span className="text-muted-foreground">{project.location}</span>
          </div>
        </div>

        <Carousel className="w-full mb-12">
          <CarouselContent>
            {allImages.map((imageId, index) => {
              const image = getImage(imageId);
              return (
                <CarouselItem key={index}>
                  <div className="aspect-w-16 aspect-h-9 bg-muted rounded-lg overflow-hidden">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={`${project.title} - Image ${index + 1}`}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                        priority={index === 0}
                      />
                    )}
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="ml-16"/>
          <CarouselNext className="mr-16" />
        </Carousel>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h2 className="font-headline text-2xl font-bold border-b pb-2">About the Project</h2>
            <p className="mt-4 text-muted-foreground">{project.description}</p>
          </div>
          <div className="md:col-span-2">
            <h2 className="font-headline text-2xl font-bold border-b pb-2">Design Details</h2>
            <p className="mt-4 text-foreground/80 leading-relaxed whitespace-pre-wrap">{project.details}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
