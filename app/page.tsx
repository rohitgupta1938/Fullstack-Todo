import Link from 'next/link';
import { Button } from '@/components/ui/button';
import HomeActions from '@/components/home/HomeActions';
export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center px-6">
      <div className="max-w-2xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground">
            Todo App
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg mx-auto">
            A full-stack todo application built with Next.js, Express, MongoDB, and Redux. Manage your tasks efficiently with a modern, responsive interface.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <HomeActions />
        </div>

        <div className="pt-8 border-t">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Secure Authentication</h3>
              <p className="text-sm text-muted-foreground">JWT-based authentication with secure password hashing</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Full CRUD Operations</h3>
              <p className="text-sm text-muted-foreground">Create, read, update, and delete todos with ease</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">State Management</h3>
              <p className="text-sm text-muted-foreground">Redux Toolkit for efficient state management</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Responsive Design</h3>
              <p className="text-sm text-muted-foreground">Beautiful UI with Tailwind CSS for all devices</p>
            </div>
          </div>
        </div>

        <div className="pt-8 text-xs text-muted-foreground">
          <p>Full-stack application • JWT Authentication • MongoDB • TypeScript</p>
        </div>
      </div>
    </main>
  );
}
