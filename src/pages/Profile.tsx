"use client";

import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useUser } from "@/hooks/use-user";

const Profile = () => {
  const [avatarUrl, setAvatarUrl] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const { user } = useUser();
  const { toast } = useToast();

  React.useEffect(() => {
    if (user?.avatar_url) {
      setAvatarUrl(user.avatar_url);
    }
  }, [user]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setLoading(true);
      const file = e.target.files?.[0];
      if (!file) return;

      // Dynamically import to avoid circular dependency
      const { createClient } = await import("@/utils/supabase/client");
      const supabase = createClient();

      const fileExt = file.name.split(".").pop();
      const fileName = `${user?.id}.${fileExt}`;
      const filePath = `${user?.id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);

      const { error } = await supabase
        .from("profiles")
        .update({ avatar_url: data.publicUrl })
        .eq("id", user?.id);

      if (error) throw error;

      setAvatarUrl(data.publicUrl);
      toast({ title: "Avatar atualizado com sucesso" });
    } catch (error) {
      toast({ title: "Erro ao atualizar avatar", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card rounded-lg shadow-sm p-6 mb-8">
          <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>
          
          <div className="space-y-6">
            <div>
              <Label>Avatar</Label>
              <div className="flex items-center gap-4 mt-2">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={avatarUrl} alt="User avatar" />
                  <AvatarFallback>{user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    disabled={loading}
                    className="hidden"
                    id="avatar-upload"
                  />
                  <Label
                    htmlFor="avatar-upload"
                    className="cursor-pointer px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                  >
                    {loading ? "Uploading..." : "Change Avatar"}
                  </Label>
                </div>
              </div>
            </div>

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={user?.email || ""}
                disabled
                className="bg-muted"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;