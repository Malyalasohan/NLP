import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function UploadZone({ onImageUpload }) {
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            const file = acceptedFiles[0];
            const reader = new FileReader();

            reader.onload = (e) => {
                onImageUpload(e.target.result, file);
            };

            reader.readAsDataURL(file);
        }
    }, [onImageUpload]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
        },
        multiple: false,
    });

    return (
        <motion.div
            {...getRootProps()}
            className={clsx(
                'upload-zone cursor-pointer text-center',
                isDragActive && 'upload-zone-active'
            )}
            whileHover={{ scale: 1.01 }}
            animate={isDragActive ? { scale: 1.02 } : { scale: 1 }}
        >
            <input {...getInputProps()} />

            <div className="flex flex-col items-center gap-4">
                <motion.div
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-purple to-cyan-glow flex items-center justify-center"
                    animate={isDragActive ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <svg
                        className="w-10 h-10 text-star-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                    </svg>
                </motion.div>

                <div>
                    <p className="text-xl font-space text-star-white mb-2">
                        {isDragActive ? 'Drop your image here' : 'Drag & drop an image'}
                    </p>
                    <p className="text-sm text-dim-star">
                        or click to browse • PNG, JPG, GIF up to 10MB
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
