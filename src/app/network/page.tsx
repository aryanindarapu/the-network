"use client";

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { NetworkContact, PendingInvitation } from '@/lib/types';
import { Check, Star, UserPlus, X, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


const initialConnections: NetworkContact[] = [
  { id: '1', name: 'Alice Johnson', howYouKnow: 'Lead Engineer at Data Solutions', avatarUrl: 'https://placehold.co/100x100.png', isFavorite: true, phone: '123-456-7890' },
  { id: '2', name: 'Bob Williams', howYouKnow: 'Designer at Creative Minds', avatarUrl: 'https://placehold.co/100x100.png', isFavorite: false, phone: '123-456-7890' },
  { id: '3', name: 'Charlie Brown', howYouKnow: 'CTO at CloudBase', avatarUrl: 'https://placehold.co/100x100.png', isFavorite: false, phone: '123-456-7890' },
];

const mockInitialInvitations: PendingInvitation[] = [
  { id: '4', name: 'Diana Prince', howYouKnow: 'HR Manager at Innovate Inc.', avatarUrl: 'https://placehold.co/100x100.png', isFavorite: false, phone: '123-456-7890' },
  { id: '5', name: 'Ethan Hunt', howYouKnow: 'Security Analyst at SecureNet', avatarUrl: 'https://placehold.co/100x100.png', isFavorite: false, phone: '123-456-7890' },
];

const AddConnectionDialog = ({ onAddConnection }: { onAddConnection: (phone: string, howYouKnow: string) => void }) => {
  const [phone, setPhone] = useState('');
  const [howYouKnow, setHowYouKnow] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = () => {
    if (phone && howYouKnow) {
      onAddConnection(phone, howYouKnow);
      setPhone('');
      setHowYouKnow('');
      setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button><UserPlus className="mr-2 h-4 w-4"/> Add Connection</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a new connection</DialogTitle>
          <DialogDescription>
            Enter the details of your new connection below.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">
              Phone
            </Label>
            <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="col-span-3" placeholder="555-123-4567" type="tel" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="howYouKnow" className="text-right">
              How do you know them?
            </Label>
            <Input id="howYouKnow" value={howYouKnow} onChange={(e) => setHowYouKnow(e.target.value)} className="col-span-3" placeholder="We worked together at..." />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSubmit}>Add Connection</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};


const ContactCard = ({ contact, children }: { contact: NetworkContact, children?: React.ReactNode }) => (
    <div className="flex items-center justify-between p-4 border-b last:border-b-0">
      <div className="flex items-center gap-4">
        <Avatar>
          <AvatarImage src={contact.avatarUrl} alt={contact.name} data-ai-hint="person portrait" />
          <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold">{contact.name}</p>
          <p className="text-sm text-muted-foreground">{contact.howYouKnow}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {children}
      </div>
    </div>
);

export default function NetworkPage() {
    const [connections, setConnections] = useState<NetworkContact[]>(initialConnections);
    const [invitations, setInvitations] = useState<PendingInvitation[]>(mockInitialInvitations);

    const handleToggleFavorite = (contactId: string) => {
        setConnections(prevConnections =>
            prevConnections.map(contact =>
                contact.id === contactId
                    ? { ...contact, isFavorite: !contact.isFavorite }
                    : contact
            )
        );
    };

    const handleRemoveConnection = (contactId: string) => {
        setConnections(prevConnections => prevConnections.filter(contact => contact.id !== contactId));
    };
    
    const handleAcceptInvitation = (invitation: PendingInvitation) => {
        setInvitations(prev => prev.filter(i => i.id !== invitation.id));
        setConnections(prev => [...prev, { ...invitation, isFavorite: false }]);
    };

    const handleDeclineInvitation = (invitationId: string) => {
        setInvitations(prev => prev.filter(i => i.id !== invitationId));
    };

    const handleAddConnection = (phone: string, howYouKnow: string) => {
      const newConnection: NetworkContact = {
        id: new Date().toISOString(), // simple unique id
        name: `New Connection`, // We don't have a name field anymore from the dialog
        phone,
        howYouKnow,
        avatarUrl: 'https://placehold.co/100x100.png',
        isFavorite: false,
      };
      setConnections(prev => [newConnection, ...prev]);
    };

    const favoriteConnections = connections.filter(c => c.isFavorite);

  return (
    <div className="flex flex-col h-full">
      <PageHeader title="My Network" actions={<AddConnectionDialog onAddConnection={handleAddConnection} />} />
      <main className="flex-1 p-4 sm:p-6">
        <Tabs defaultValue="connections">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="connections">Connections</TabsTrigger>
            <TabsTrigger value="invitations">
                <span className="relative">
                    Pending
                    {invitations.length > 0 && <span className="absolute -top-1 -right-3 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">{invitations.length}</span>}
                </span>
            </TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
          </TabsList>
          
          <TabsContent value="connections" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>All Connections ({connections.length})</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {connections.map(contact => (
                    <ContactCard key={contact.id} contact={contact}>
                        <Button variant="ghost" size="icon" onClick={() => handleToggleFavorite(contact.id)}>
                            <Star className={contact.isFavorite ? "fill-primary text-primary" : "text-muted-foreground"} />
                            <span className="sr-only">Favorite</span>
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="text-destructive/70" />
                              <span className="sr-only">Remove</span>
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently remove {contact.name} from your connections.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleRemoveConnection(contact.id)}>
                                Remove
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                    </ContactCard>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="invitations" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Pending Invitations ({invitations.length})</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {invitations.length > 0 ? invitations.map(invitation => (
                    <ContactCard key={invitation.id} contact={invitation}>
                        <Button variant="outline" size="icon" className="text-green-600 border-green-600 hover:bg-green-100/80 hover:text-green-700" onClick={() => handleAcceptInvitation(invitation)}>
                            <Check className="h-4 w-4" />
                             <span className="sr-only">Accept</span>
                        </Button>
                        <Button variant="outline" size="icon" className="text-red-600 border-red-600 hover:bg-red-100/80 hover:text-red-700" onClick={() => handleDeclineInvitation(invitation.id)}>
                            <X className="h-4 w-4" />
                            <span className="sr-only">Decline</span>
                        </Button>
                    </ContactCard>
                )) : (
                    <div className="text-center text-muted-foreground p-8">No pending invitations.</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="favorites" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Favorite Connections ({favoriteConnections.length})</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {favoriteConnections.length > 0 ? favoriteConnections.map(contact => (
                    <ContactCard key={contact.id} contact={contact}>
                        <Button variant="ghost" size="icon" onClick={() => handleToggleFavorite(contact.id)}>
                            <Star className="fill-primary text-primary" />
                             <span className="sr-only">Unfavorite</span>
                        </Button>
                         <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="text-destructive/70" />
                              <span className="sr-only">Remove</span>
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently remove {contact.name} from your connections.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleRemoveConnection(contact.id)}>
                                Remove
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                    </ContactCard>
                )) : (
                    <div className="text-center text-muted-foreground p-8">You haven't favorited any connections yet.</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </main>
    </div>
  );
}
