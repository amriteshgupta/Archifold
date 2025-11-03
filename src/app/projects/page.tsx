import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { projects, getImage } from '@/lib/data';

export const metadata = {
  title: 'Projects | AstraCoder',
  description: 'Explore a portfolio of visionary architectural projects.',
};

export default function ProjectsPage() {
  return (
    <div className="container py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Portfolio</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A curated collection of our work, showcasing a commitment to design excellence, innovation, and sustainability across various scales and typologies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => {
          const projectImage = getImage(project.featuredImage);
          return (
            <Card key={project.slug} className="overflow-hidden group transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <CardContent className="p-0">
                <Link href={`/projects/${project.slug}`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {projectImage && (
                       <Image
                        src={projectImage.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={projectImage.imageHint}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-primary font-semibold">{project.category}</p>
                    <h2 className="font-headline text-2xl font-bold mt-1">{project.title}</h2>
                    <p className="text-muted-foreground mt-2 text-sm">{project.description}</p>
                  </div>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
