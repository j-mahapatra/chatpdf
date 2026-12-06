'use client';

import { useRef, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useMutation } from '@tanstack/react-query';
import { Loader, Upload } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { FileObject } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { checkUserUploadLimit } from '@/lib/validations';
import { cn } from '@/lib/utils';
import { useUploadLimitModal } from './UploadLimitModalProvider';

export default function FileUpload() {
  const router = useRouter();
  const { user } = useUser();
  const { openModal } = useUploadLimitModal();
  const [isUploading, setIsUploading] = useState(false);
  const uploadInProgress = useRef(false);

  const { mutateAsync } = useMutation({
    mutationFn: async ({ fileKey, fileName }: FileObject) => {
      const response = await axios.post('/api/create-chat', {
        fileKey,
        fileName,
      });
      const { data } = response.data;
      return data;
    },
  });

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    disabled: isUploading,
    noClick: true,
    noKeyboard: true,
    onDrop: async (acceptedFiles) => {
      if (uploadInProgress.current) return;

      const file = acceptedFiles[0];
      if (!file) {
        toast.error('Invalid file selected');
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        toast.error('File is too big. Maximum of 10MB is allowed.');
        return;
      }

      uploadInProgress.current = true;
      setIsUploading(true);
      try {
        try {
          const isUserAllowedToUpload = await checkUserUploadLimit(
            user?.id ?? '',
          );

          if (!isUserAllowedToUpload) {
            openModal();
            return;
          }
        } catch (error) {
          console.log(error);
          toast.error('Something went wrong! Please try again.');
          return;
        }

        const fileName = file.name;

        const presignResponse = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/s3/presigned-url?fileName=${encodeURIComponent(fileName)}`,
        );

        if (!presignResponse.ok) {
          toast.error('Could not get upload URL');
          return;
        }

        const { uploadURL, fileName: returnedFileName } =
          await presignResponse.json();

        const uploadRes = await fetch(uploadURL, {
          method: 'PUT',
          headers: { 'Content-Type': file.type },
          body: file,
        });

        if (!uploadRes.ok) {
          toast.error('Failed to upload to S3');
          return;
        }

        const fileKey = uploadURL.split('?')[0].split('.com/')[1];

        const { chatId } = await mutateAsync({
          fileKey,
          fileName: returnedFileName,
        });
        toast.success('File uploaded successfully');
        router.push(`/chat/${chatId}`);
      } catch (_) {
        toast.error('Failed to upload file');
      } finally {
        uploadInProgress.current = false;
        setIsUploading(false);
      }
    },
  });

  return (
    <div
      {...getRootProps({
        role: 'group',
        'aria-label': 'PDF upload',
        className: cn(
          'flex flex-col items-center gap-3 rounded-2xl border border-dashed border-indigo-300 bg-white px-4 py-5 text-center transition-colors',
          isDragActive && 'border-indigo-600 bg-indigo-50',
        ),
      })}
    >
      <input {...getInputProps()} />
      <button
        type='button'
        onClick={open}
        disabled={isUploading}
        className='inline-flex items-center gap-2 rounded-full bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 disabled:opacity-70'
      >
        {isUploading ? (
          <Loader size={16} className='animate-spin' aria-hidden='true' />
        ) : (
          <Upload size={16} aria-hidden='true' />
        )}
        {isUploading ? 'Uploading PDF' : 'Choose a PDF'}
      </button>
      <p className='text-xs text-slate-600' role='status'>
        {isUploading
          ? 'Preparing your document for chat…'
          : isDragActive
            ? 'Drop your PDF here'
            : 'Or drag and drop a PDF up to 10 MB'}
      </p>
    </div>
  );
}
