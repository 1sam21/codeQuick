import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@shared/schema";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  variant?: 'card' | 'compact' | 'list';
}

const languageIcons: Record<string, string> = {
  javascript: 'fab fa-js-square',
  typescript: 'fab fa-js-square',
  react: 'fab fa-react',
  nextjs: 'fas fa-arrow-right',
  nodejs: 'fab fa-node-js',
  python: 'fab fa-python',
  default: 'fas fa-code',
};

const statusColors = {
  draft: 'bg-gray-100 text-gray-800',
  active: 'bg-yellow-100 text-yellow-800',
  deployed: 'bg-green-100 text-green-800',
  archived: 'bg-red-100 text-red-800',
};

export default function ProjectCard({ project, variant = 'card' }: ProjectCardProps) {
  const icon = languageIcons[project.language] || languageIcons.default;
  const statusColor = statusColors[project.status as keyof typeof statusColors] || statusColors.draft;

  if (variant === 'compact') {
    return (
      <Link href={`/editor/${project.id}`}>
        <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all cursor-pointer group" data-testid={`project-card-${project.id}`}>
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-green-600 rounded-lg flex items-center justify-center">
            <i className={`${icon} text-white`}></i>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-800 truncate" data-testid={`project-name-${project.id}`}>
              {project.name}
            </h3>
            <p className="text-sm text-muted-gray truncate" data-testid={`project-description-${project.id}`}>
              {project.description}
            </p>
            <p className="text-xs text-muted-gray mt-1" data-testid={`project-updated-${project.id}`}>
              Updated {new Date(project.updatedAt!).toLocaleDateString()}
            </p>
          </div>
          <div className="w-16 h-2 bg-gray-200 rounded-full">
            <div className="w-3/4 h-2 bg-primary rounded-full"></div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'list') {
    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-green-600 rounded-xl flex items-center justify-center">
                <i className={`${icon} text-white text-xl`}></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800" data-testid={`project-name-${project.id}`}>
                  {project.name}
                </h3>
                <p className="text-sm text-muted-gray" data-testid={`project-description-${project.id}`}>
                  {project.description}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge variant="outline">
                    {project.language}
                  </Badge>
                  {project.framework && (
                    <Badge variant="outline">
                      {project.framework}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className={statusColor}>
                {project.status}
              </Badge>
              <div className="text-right">
                <p className="text-xs text-muted-gray" data-testid={`project-updated-${project.id}`}>
                  Updated {new Date(project.updatedAt!).toLocaleDateString()}
                </p>
                {project.deploymentUrl && (
                  <a 
                    href={project.deploymentUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:text-green-600"
                  >
                    View Live →
                  </a>
                )}
              </div>
              <Link href={`/editor/${project.id}`}>
                <Button variant="outline" size="sm" data-testid={`button-open-project-${project.id}`}>
                  Open
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group" data-testid={`project-card-${project.id}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-green-600 rounded-xl flex items-center justify-center">
            <i className={`${icon} text-white text-xl`}></i>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={statusColor}>
              {project.status}
            </Badge>
            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
              <i className="fas fa-ellipsis-h text-gray-400"></i>
            </Button>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-2" data-testid={`project-name-${project.id}`}>
          {project.name}
        </h3>
        <p className="text-sm text-muted-gray mb-4 line-clamp-2" data-testid={`project-description-${project.id}`}>
          {project.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Badge variant="outline">
              {project.language}
            </Badge>
            {project.framework && (
              <Badge variant="outline">
                {project.framework}
              </Badge>
            )}
          </div>
          <span className="text-xs text-muted-gray" data-testid={`project-updated-${project.id}`}>
            Updated {new Date(project.updatedAt!).toLocaleDateString()}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {project.isPublic && (
              <i className="fas fa-globe text-primary text-sm" title="Public project"></i>
            )}
            {project.deploymentUrl && (
              <a 
                href={project.deploymentUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-green-600 text-sm"
                onClick={(e) => e.stopPropagation()}
              >
                <i className="fas fa-external-link-alt"></i>
              </a>
            )}
          </div>
          <Link href={`/editor/${project.id}`}>
            <Button size="sm" className="text-primary hover:text-green-600" variant="ghost" data-testid={`button-open-project-${project.id}`}>
              Open →
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
