import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Badge } from "@/components/ui/badge";

export default function Editor() {
  const params = useParams();
  const projectId = params.id;
  const [activeFile, setActiveFile] = useState('App.js');

  const { data: project, isLoading } = useQuery({
    queryKey: ["/api/projects", projectId],
    enabled: !!projectId,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!project && projectId) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <i className="fas fa-exclamation-triangle text-4xl text-gray-400 mb-4"></i>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Project Not Found</h2>
          <p className="text-muted-gray">The project you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const mockFiles = [
    { name: 'App.js', type: 'javascript', icon: 'fab fa-js-square', active: true },
    { name: 'index.html', type: 'html', icon: 'fab fa-html5', active: false },
    { name: 'styles.css', type: 'css', icon: 'fab fa-css3-alt', active: false },
    { name: 'package.json', type: 'json', icon: 'fas fa-file-code', active: false },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Projects
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <div>
            <h1 className="text-lg font-semibold text-gray-800" data-testid="text-project-name">
              {project?.name || 'Untitled Project'}
            </h1>
            <p className="text-sm text-muted-gray">
              {activeFile} • Last saved 2 minutes ago
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button className="bg-primary hover:bg-green-600" data-testid="button-run-code">
            <i className="fas fa-play mr-2"></i>
            Run
          </Button>
          <Button variant="outline" data-testid="button-share-project">
            <i className="fas fa-share mr-2"></i>
            Share
          </Button>
        </div>
      </div>

      {/* Editor Layout */}
      <div className="flex-1">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {/* File Explorer */}
          <ResizablePanel defaultSize={20} minSize={15}>
            <div className="h-full bg-white border-r border-gray-200">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800">Files</h3>
              </div>
              <div className="p-2 space-y-1">
                {mockFiles.map((file) => (
                  <Button
                    key={file.name}
                    variant={file.name === activeFile ? "default" : "ghost"}
                    size="sm"
                    className="w-full justify-start space-x-2"
                    onClick={() => setActiveFile(file.name)}
                    data-testid={`file-${file.name.toLowerCase().replace('.', '-')}`}
                  >
                    <i className={`${file.icon} text-sm`}></i>
                    <span className="text-sm">{file.name}</span>
                  </Button>
                ))}
              </div>
            </div>
          </ResizablePanel>

          <ResizableHandle />

          {/* Code Editor */}
          <ResizablePanel defaultSize={50}>
            <div className="h-full flex flex-col">
              {/* Editor Tabs */}
              <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <i className="fab fa-js-square text-primary"></i>
                  <span className="font-medium text-sm">{activeFile}</span>
                  <Badge variant="outline" size="sm">
                    <i className="fas fa-magic mr-1"></i>
                    Fix with AI
                  </Badge>
                </div>
                <Button variant="ghost" size="sm">
                  <i className="fas fa-expand-alt"></i>
                </Button>
              </div>

              {/* Monaco Editor Area */}
              <div className="flex-1 bg-gray-900 text-gray-100 font-mono text-sm p-4 overflow-auto">
                <div className="space-y-1">
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">1</span>
                    <span>
                      <span className="text-blue-400">import</span>{' '}
                      <span className="text-yellow-300">React</span>{' '}
                      <span className="text-blue-400">from</span>{' '}
                      <span className="text-green-400">'react'</span>
                      <span className="text-gray-300">;</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">2</span>
                    <span>
                      <span className="text-blue-400">import</span>{' '}
                      <span className="text-green-400">'./App.css'</span>
                      <span className="text-gray-300">;</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">3</span>
                    <span></span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">4</span>
                    <span>
                      <span className="text-blue-400">function</span>{' '}
                      <span className="text-yellow-300">App</span>
                      <span className="text-gray-300">() {'{'}</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">5</span>
                    <span className="ml-4">
                      <span className="text-blue-400">return</span>{' '}
                      <span className="text-gray-300">(</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">6</span>
                    <span className="ml-8">
                      <span className="text-red-400">&lt;div</span>{' '}
                      <span className="text-yellow-300">className</span>
                      <span className="text-blue-400">=</span>
                      <span className="text-green-400">"app"</span>
                      <span className="text-red-400">&gt;</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">7</span>
                    <span className="ml-12">
                      <span className="text-red-400">&lt;h1&gt;</span>
                      <span className="text-gray-300">Welcome to My Project</span>
                      <span className="text-red-400">&lt;/h1&gt;</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">8</span>
                    <span className="ml-12">
                      <span className="text-red-400">&lt;p&gt;</span>
                      <span className="text-gray-300">Building amazing things!</span>
                      <span className="text-red-400">&lt;/p&gt;</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">9</span>
                    <span className="ml-8">
                      <span className="text-red-400">&lt;/div&gt;</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">10</span>
                    <span className="ml-4">
                      <span className="text-gray-300">);</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">11</span>
                    <span>
                      <span className="text-gray-300">{'}'}</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">12</span>
                    <span></span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 w-8 text-right pr-2">13</span>
                    <span>
                      <span className="text-blue-400">export default</span>{' '}
                      <span className="text-yellow-300">App</span>
                      <span className="text-gray-300">;</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ResizablePanel>

          <ResizableHandle />

          {/* Preview & Console */}
          <ResizablePanel defaultSize={30}>
            <ResizablePanelGroup direction="vertical">
              {/* Live Preview */}
              <ResizablePanel defaultSize={60}>
                <Card className="h-full rounded-none border-0 border-l border-gray-200">
                  <div className="p-3 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800">Live Preview</h3>
                    <Button variant="ghost" size="sm">
                      <i className="fas fa-external-link-alt"></i>
                    </Button>
                  </div>
                  <CardContent className="p-6 h-full bg-white">
                    <div className="text-center h-full flex flex-col items-center justify-center">
                      <h1 className="text-2xl font-bold mb-4 text-gray-800">Welcome to My Project</h1>
                      <p className="text-muted-gray mb-6">Building amazing things!</p>
                      <div className="flex items-center space-x-2 text-green-500">
                        <i className="fas fa-check-circle"></i>
                        <span className="text-sm">Live preview running</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ResizablePanel>

              <ResizableHandle />

              {/* Terminal */}
              <ResizablePanel defaultSize={40}>
                <Card className="h-full rounded-none border-0 border-l border-gray-200">
                  <div className="p-3 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-800">Terminal</h3>
                  </div>
                  <CardContent className="p-4 h-full bg-gray-900 text-green-400 font-mono text-sm overflow-auto">
                    <div className="space-y-1">
                      <div className="text-blue-400">$ npm start</div>
                      <div className="text-gray-400">Starting development server...</div>
                      <div className="text-green-400">✓ Compiled successfully!</div>
                      <div className="text-gray-400">Local: http://localhost:3000</div>
                      <div className="text-gray-400">Network: http://192.168.1.100:3000</div>
                      <div className="flex items-center">
                        <span className="text-blue-400">$ </span>
                        <span className="animate-pulse">_</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
