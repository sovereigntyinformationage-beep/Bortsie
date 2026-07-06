
'use client';

import { useState, useRef, useMemo, useEffect } from 'react';
import { Send, Search, Mic, StopCircle, Trash2, Paperclip, X, Loader2, Video, Archive } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useUser } from '@/firebase';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// --- MOCK DATA ---
const initialMockConversations = [
  {
    id: 'convo1',
    doctorId: 'doc1',
    doctorName: 'Dr. Alfred',
    speciality: 'General Practice',
    lastMessage: 'Please take one tablet in the morning and one at night.',
    lastMessageTimestamp: new Date(Date.now() - 10 * 60 * 1000),
    isArchived: false,
    messages: [
      { from: 'patient', text: 'Hello Dr. Alfred, I have a question about my prescription.', time: new Date(Date.now() - 30 * 60 * 1000) },
      { from: 'doctor', text: 'Of course, Alex. What can I help you with?', time: new Date(Date.now() - 28 * 60 * 1000) },
      { from: 'patient', text: 'I am not sure about the dosage for the new medication.', time: new Date(Date.now() - 15 * 60 * 1000) },
      { from: 'doctor', text: 'Please take one tablet in the morning and one at night. Let me know if you have any side effects.', time: new Date(Date.now() - 10 * 60 * 1000) },
      { from: 'patient', text: 'Thanks, doctor! I will follow up.', time: new Date(Date.now() - 5 * 60 * 1000) },
    ]
  },
  {
    id: 'convo2',
    doctorId: 'doc2',
    doctorName: 'Dr. Howser',
    speciality: 'Pediatrics',
    lastMessage: 'Your appointment for next week is confirmed.',
    lastMessageTimestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    isArchived: true, // Example of an archived chat
    messages: [
       { from: 'doctor', text: 'Your appointment for next week is confirmed.', time: new Date(Date.now() - 3 * 60 * 60 * 1000) },
    ]
  }
];
// --- END MOCK DATA ---


function ConversationListItem({ conversation, onSelect, isSelected }: { conversation: any, onSelect: () => void, isSelected: boolean }) {
    const initials = `DR ${conversation.doctorName.split(' ')[1][0]}`.toUpperCase();

    return (
        <button
            onClick={onSelect}
            className={cn(
                "flex items-start gap-4 p-4 text-left hover:bg-muted/50 w-full",
                isSelected && "bg-muted"
            )}
        >
            <Avatar>
                <AvatarImage src={`https://picsum.photos/seed/${conversation.doctorId}/100/100`} alt={conversation.doctorName} />
                <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center">
                    <p className="font-semibold truncate">{conversation.doctorName}</p>
                    <p className="text-xs text-muted-foreground whitespace-nowrap">{new Date(conversation.lastMessageTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                 <p className="text-xs text-muted-foreground">{conversation.speciality}</p>
            </div>
             {conversation.isArchived && <Archive className="h-4 w-4 text-muted-foreground self-center" />}
        </button>
    );
}

function ChatHeader({ conversation }: { conversation: any }) {
    const initials = `DR ${conversation.doctorName.split(' ')[1][0]}`.toUpperCase();
    return (
        <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4">
                <Avatar>
                    <AvatarImage src={`https://picsum.photos/seed/${conversation.doctorId}/100/100`} alt={conversation.doctorName} />
                    <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold">{conversation.doctorName}</p>
                    <p className="text-xs text-muted-foreground">{conversation.speciality}</p>
                </div>
            </div>
            {!conversation.isArchived && (
                 <Button variant="ghost" size="icon" asChild>
                    <Link href="/video-call">
                        <Video className="h-5 w-5" />
                        <span className="sr-only">Start Video Call</span>
                    </Link>
                </Button>
            )}
        </div>
    )
}

export default function MessagesPage() {
    const [conversations, setConversations] = useState(initialMockConversations);
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(initialMockConversations[0]?.id || null);
    const { user: patientUser, isUserLoading: isPatientLoading } = useUser();
    

    const selectedConversation = useMemo(() => {
        if (!selectedConversationId || !conversations) return null;
        return conversations.find(c => c.id === selectedConversationId);
    }, [selectedConversationId, conversations]);


    const [isRecording, setIsRecording] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    const isChatActive = selectedConversation ? !selectedConversation.isArchived : false;

    const handleStartRecording = async () => {
        if (imagePreview) setImagePreview(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                const url = URL.createObjectURL(audioBlob);
                setAudioUrl(url);
                audioChunksRef.current = [];
                stream.getTracks().forEach(track => track.stop());
            };
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (error) {
            console.error("Error accessing microphone:", error);
            toast({
                variant: 'destructive',
                title: 'Microphone Access Denied',
                description: 'Please enable microphone permissions in your browser settings.',
            });
        }
    };

    const handleStopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };
    
    const handleSendAudio = () => {
        if (audioUrl) {
            console.log("Sending audio:", audioUrl);
            toast({
                title: "Audio message sent!",
                description: "Your voice message has been delivered.",
            });
            setAudioUrl(null);
        }
    };

    const handleDiscardAudio = () => {
        if(audioUrl) {
            URL.revokeObjectURL(audioUrl);
            setAudioUrl(null);
        }
    };

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if(audioUrl) handleDiscardAudio();
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSendImage = () => {
        if (imagePreview) {
             toast({
                title: "Image sent!",
                description: "Your image has been delivered.",
            });
            handleDiscardImage();
        }
    };

    const handleDiscardImage = () => {
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
            setImagePreview(null);
        }
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

     const isLoading = isPatientLoading;

    if (isLoading) {
        return <div className="flex h-full w-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
    }

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center mb-4">
                <h1 className="text-lg font-semibold md:text-2xl">Messages</h1>
            </div>
            <div className="grid h-[calc(100vh-12rem)] w-full grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {/* Conversation List */}
                <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
                    <CardHeader className="p-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search conversations..." className="pl-8" />
                        </div>
                    </CardHeader>
                    <Separator />
                    <CardContent className="p-0 flex-grow overflow-y-auto">
                        <div className="flex flex-col">
                            {conversations && conversations.length > 0 ? (
                                conversations.map(convo => (
                                    <ConversationListItem 
                                        key={convo.id}
                                        conversation={convo}
                                        onSelect={() => setSelectedConversationId(convo.id)}
                                        isSelected={selectedConversationId === convo.id}
                                    />
                                ))
                            ) : (
                                <div className="p-4 text-center text-sm text-muted-foreground">No conversations yet.</div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Chat Window */}
                {selectedConversation ? (
                    <Card className="md:col-span-2 lg:col-span-3 flex flex-col">
                        <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
                            <ChatHeader conversation={selectedConversation} />
                        </CardHeader>

                        <CardContent className="flex-grow p-6 space-y-6 overflow-y-auto">
                            {selectedConversation.messages.map((msg: any, index: number) => (
                                <div key={index} className={cn("flex items-end gap-2", msg.from === 'patient' ? "justify-end" : "justify-start")}>
                                    {msg.from === 'doctor' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={`https://picsum.photos/seed/${selectedConversation.doctorId}/100/100`} />
                                            <AvatarFallback>DR</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={cn(
                                        "max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2",
                                        msg.from === 'patient' ? "bg-primary text-primary-foreground" : "bg-muted"
                                    )}>
                                        <p className="text-sm">{msg.text}</p>
                                        <p className={cn("text-xs mt-1 text-right", msg.from === 'patient' ? "text-primary-foreground/70" : "text-muted-foreground")}>{new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                    </div>
                                    {msg.from === 'patient' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={`https://picsum.photos/seed/patient-self/100/100`} />
                                            <AvatarFallback>ME</AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                        </CardContent>

                         <CardFooter className="p-4 border-t">
                            <div className="relative w-full flex flex-col gap-2">
                                {!isChatActive && (
                                    <div className="flex items-center justify-center p-2 rounded-md bg-muted text-muted-foreground text-sm">
                                        <Archive className="h-4 w-4 mr-2" />
                                        This chat has been ended by your doctor.
                                    </div>
                                )}
                                {(audioUrl || imagePreview) && (
                                    <div className="p-2 rounded-md bg-muted relative">
                                        {audioUrl && (
                                            <div className="flex items-center gap-2">
                                                <audio src={audioUrl} controls className="w-full h-10" />
                                                <Button variant="ghost" size="icon" onClick={handleDiscardAudio}>
                                                    <Trash2 className="h-4 w-4" />
                                                    <span className="sr-only">Discard audio</span>
                                                </Button>
                                            </div>
                                        )}
                                        {imagePreview && (
                                            <div className="relative w-32 h-32">
                                                <Image src={imagePreview} alt="Image preview" layout="fill" className="rounded-md object-cover" />
                                                <Button variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={handleDiscardImage}>
                                                    <X className="h-4 w-4" />
                                                    <span className="sr-only">Discard image</span>
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="relative flex items-center">
                                    {isRecording ? (
                                        <div className="flex-1 flex items-center justify-between p-2 rounded-md bg-destructive/10 text-destructive h-10">
                                            <div className="flex items-center">
                                                <span className="relative flex h-3 w-3 mr-2">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive"></span>
                                                </span>
                                                Recording...
                                            </div>
                                            <Button type="button" size="icon" variant="destructive" onClick={handleStopRecording}>
                                                <StopCircle className="h-5 w-5" />
                                                <span className="sr-only">Stop</span>
                                            </Button>
                                        </div>
                                    ) : (
                                        <>
                                            <Textarea
                                                placeholder={isChatActive ? 'Type your message...' : 'This conversation has ended.'}
                                                className="pr-32"
                                                rows={1}
                                                disabled={!isChatActive || !!audioUrl || !!imagePreview}
                                            />
                                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
                                                <input
                                                    type="file"
                                                    ref={fileInputRef}
                                                    onChange={handleImageChange}
                                                    className="hidden"
                                                    accept="image/*"
                                                    disabled={!isChatActive || !!audioUrl}
                                                />
                                                <Button type="button" size="icon" variant="ghost" onClick={() => fileInputRef.current?.click()} disabled={!isChatActive || !!audioUrl}>
                                                    <Paperclip className="h-5 w-5" />
                                                    <span className="sr-only">Attach Image</span>
                                                </Button>
                                                <Button type="button" size="icon" variant="ghost" onClick={handleStartRecording} disabled={!isChatActive || !!imagePreview}>
                                                    <Mic className="h-5 w-5" />
                                                    <span className="sr-only">Record</span>
                                                </Button>
                                                <Button
                                                    type="submit"
                                                    size="icon"
                                                    disabled={!isChatActive}
                                                    onClick={audioUrl ? handleSendAudio : (imagePreview ? handleSendImage : () => {})}
                                                    className={cn((audioUrl || imagePreview) ? "bg-green-500 hover:bg-green-600" : "")}
                                                >
                                                    <Send className="h-4 w-4" />
                                                    <span className="sr-only">Send</span>
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </CardFooter>
                    </Card>
                ) : (
                     <Card className="md:col-span-2 lg:col-span-3 flex items-center justify-center">
                        <div className="text-center text-muted-foreground">
                            <p>Select a conversation to start chatting.</p>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
}
