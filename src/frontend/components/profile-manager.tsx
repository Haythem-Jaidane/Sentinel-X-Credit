'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import { useState } from 'react';

export interface CreditProfile {
  id: string;
  name: string;
  email: string;
  creditScore: number;
  paymentHistory: number;
  debtUtilization: number;
  accounts: number;
  inquiries: number;
  createdAt: string;
}

interface ProfileManagerProps {
  profiles: CreditProfile[];
  activeProfileId: string | null;
  onProfileSelect: (profileId: string) => void;
  onProfileCreate: (name: string, email: string) => void;
  onProfileDelete: (profileId: string) => void;
  onProfileUpdate: (id: string, name: string, email: string) => void;
}

export function ProfileManager({
  profiles,
  activeProfileId,
  onProfileSelect,
  onProfileCreate,
  onProfileDelete,
  onProfileUpdate,
}: ProfileManagerProps) {
  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileEmail, setNewProfileEmail] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);

  const handleCreateProfile = () => {
    if (newProfileName.trim() && newProfileEmail.trim()) {
      onProfileCreate(newProfileName, newProfileEmail);
      setNewProfileName('');
      setNewProfileEmail('');
      setShowNewForm(false);
    }
  };

  const handleStartEdit = (profile: CreditProfile) => {
    setEditingId(profile.id);
    setEditName(profile.name);
    setEditEmail(profile.email);
  };

  const handleSaveEdit = (id: string) => {
    if (editName.trim() && editEmail.trim()) {
      onProfileUpdate(id, editName, editEmail);
      setEditingId(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditEmail('');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Credit Profiles</h3>
        <Button
          size="sm"
          onClick={() => setShowNewForm(!showNewForm)}
          className="gap-2 bg-accent hover:bg-accent/90"
        >
          <Plus className="h-4 w-4" />
          New Profile
        </Button>
      </div>

      {showNewForm && (
        <Card className="border-border/50 bg-card/50 p-4">
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-foreground">Name</label>
              <Input
                placeholder="Profile name (e.g., Personal, Business)"
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Email</label>
              <Input
                type="email"
                placeholder="Email address"
                value={newProfileEmail}
                onChange={(e) => setNewProfileEmail(e.target.value)}
                className="mt-1"
              />
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleCreateProfile}
                className="flex-1 bg-accent hover:bg-accent/90"
              >
                Create
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setShowNewForm(false);
                  setNewProfileName('');
                  setNewProfileEmail('');
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {profiles.length === 0 ? (
          <Card className="border-border/50 bg-card/50 p-4 text-center text-muted-foreground">
            No profiles yet. Create your first profile to get started.
          </Card>
        ) : (
          profiles.map((profile) => (
            <div
              key={profile.id}
              className={`border rounded-lg p-3 transition-colors cursor-pointer ${
                activeProfileId === profile.id
                  ? 'border-accent bg-accent/10'
                  : 'border-border/50 bg-card/50 hover:bg-card/70'
              }`}
              onClick={() => activeProfileId !== profile.id && onProfileSelect(profile.id)}
            >
              {editingId === profile.id ? (
                <div className="space-y-2">
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="text-sm"
                    placeholder="Profile name"
                  />
                  <Input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="text-sm"
                    placeholder="Email"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleSaveEdit(profile.id)}
                      className="flex-1 gap-1 bg-accent hover:bg-accent/90"
                    >
                      <Check className="h-3 w-3" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="flex-1 gap-1 bg-transparent"
                    >
                      <X className="h-3 w-3" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{profile.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{profile.email}</p>
                    <p className="text-xs text-accent font-semibold mt-1">
                      Score: {profile.creditScore}
                    </p>
                  </div>
                  <div
                    className="flex gap-1 ml-2 flex-shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleStartEdit(profile)}
                      className="h-8 w-8 p-0 hover:bg-primary/10"
                    >
                      <Edit2 className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onProfileDelete(profile.id)}
                      className="h-8 w-8 p-0 hover:bg-destructive/10"
                    >
                      <Trash2 className="h-3 w-3 text-destructive" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
