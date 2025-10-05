import { useState } from "react";
import { supabase } from "../lib/supabase";

export const useStorage = () => {
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = async (file: File | Blob, bucket: string, path: string) => {
    try {
      setIsUploading(true);

      const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
        cacheControl: "3600",
        upsert: false,
      });

      if (error) throw error;

      // Obtener URL pública
      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(path);

      return {
        path: data.path,
        fullPath: data.fullPath,
        publicUrl: urlData.publicUrl,
      };
    } catch (error) {
      console.error("Error uploading file:", error);
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const uploadImage = async (uri: string, bucket: string, path: string) => {
    try {
      setIsUploading(true);

      // Convertir URI a Blob
      const response = await fetch(uri);
      const blob = await response.blob();

      // Subir archivo
      const { data, error } = await supabase.storage.from(bucket).upload(path, blob, {
        cacheControl: "3600",
        upsert: false,
        contentType: blob.type,
      });

      if (error) throw error;

      // Obtener URL pública
      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(path);

      return {
        path: data.path,
        fullPath: data.fullPath,
        publicUrl: urlData.publicUrl,
      };
    } catch (error) {
      console.error("Error uploading image:", error);
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const deleteFile = async (bucket: string, path: string) => {
    try {
      const { error } = await supabase.storage.from(bucket).remove([path]);

      if (error) throw error;

      return true;
    } catch (error) {
      console.error("Error deleting file:", error);
      throw error;
    }
  };

  const getSignedUrl = async (bucket: string, path: string, expiresIn: number = 3600) => {
    try {
      const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, expiresIn);

      if (error) throw error;

      return data.signedUrl;
    } catch (error) {
      console.error("Error creating signed URL:", error);
      throw error;
    }
  };

  const getPublicUrl = (bucket: string, path: string) => {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);

    return data.publicUrl;
  };

  const listFiles = async (bucket: string, path: string = "", limit: number = 100) => {
    try {
      const { data, error } = await supabase.storage.from(bucket).list(path, {
        limit,
        offset: 0,
      });

      if (error) throw error;

      return data;
    } catch (error) {
      console.error("Error listing files:", error);
      throw error;
    }
  };

  return {
    uploadFile,
    uploadImage,
    deleteFile,
    getSignedUrl,
    getPublicUrl,
    listFiles,
    isUploading,
  };
};
