import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { getImage, projects } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProjects = projects.slice(0, 3);
  const heroImage = getImage('hero-background');

  return (
    <div className="flex flex-col items-center">
      <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4 max-w-4xl">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Designing Spaces, Shaping Futures
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            Innovative architectural solutions that blend functionality with timeless aesthetics. Explore a portfolio of visionary projects.
          </p>
          <Button asChild size="lg" className="mt-8 font-bold">
            <Link href="/projects">
              View Projects <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto py-16 px-4 md:py-24 md:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Work</h2>
          <p className="mt-2 text-muted-foreground md:text-lg">A selection of our finest projects</p>
        </div>
        <div className="mt-12">
           <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {featuredProjects.map((project, index) => {
                const projectImage = getImage(project.featuredImage);
                return (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="overflow-hidden group">
                        <CardContent className="p-0">
                          <Link href={`/projects/${project.slug}`}>
                            <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                              {projectImage && (
                                <Image
                                  src={projectImage.imageUrl}
                                  alt={project.title}
                                  width={600}
                                  height={450}
                                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                                  data-ai-hint={projectImage.imageHint}
                                />
                              )}
                            </div>
                            <div className="p-6">
                              <h3 className="font-headline text-xl font-bold">{project.title}</h3>
                              <p className="text-muted-foreground mt-1">{project.category}</p>
                            </div>
                          </Link>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                )
              })}
            </CarouselContent>
            <CarouselPrevious className="ml-14" />
            <CarouselNext className="mr-14" />
          </Carousel>
        </div>
        <div className="text-center mt-12">
            <Button asChild variant="outline">
                <Link href="/projects">See All Projects</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
