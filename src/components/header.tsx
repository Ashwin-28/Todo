'use client';

import { ListTodo, Plus, User, LogOut } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { TaskDialog } from './task-dialog';
import { useState } from 'react';

export function Header() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-card">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex gap-4 items-center">
            <ListTodo className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold text-primary font-headline">TaskMaster Pro</h1>
          </div>

          <div className="flex flex-1 items-center justify-end space-x-4">
            <Button onClick={() => setDialogOpen(true)} className="hidden sm:flex">
              <Plus className="mr-2 h-4 w-4" /> New Task
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint={userAvatar.imageHint} />}
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">John Doe</p>
                    <p className="text-xs leading-none text-muted-foreground">john.doe@example.com</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <TaskDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      <Button onClick={() => setDialogOpen(true)} className="sm:hidden fixed bottom-4 right-4 h-14 w-14 rounded-full shadow-lg">
        <Plus className="h-6 w-6" />
        <span className="sr-only">New Task</span>
      </Button>
    </>
  );
}
