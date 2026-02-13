"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface FerrariScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames?: number;
    imageFolderPath?: string;
}

export default function FerrariScrollCanvas({
    scrollYProgress,
    totalFrames = 181,
    imageFolderPath = "/images/ferrari-sequence",
}: FerrariScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Load images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        const preloadImages = () => {
            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                const src = `${imageFolderPath}/${i}.png`;
                img.src = src;
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === totalFrames) {
                        setImagesLoaded(true);
                    }
                };
                // Silently handle errors or just log warning, but don't break strict counting if we want to be safe
                // For now, with 181 frames, this should match exactly.
                img.onerror = () => {
                    console.warn(`Failed to load frame ${i}`);
                    // Treat error as loaded to prevent hanging if a single frame is missing
                    loadedCount++;
                    if (loadedCount === totalFrames) {
                        setImagesLoaded(true);
                    }
                };
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };

        preloadImages();
    }, [totalFrames, imageFolderPath]);

    // Draw logic
    const drawutils = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // Handle High-DPI
        const dpr = window.devicePixelRatio || 1;
        // We set the canvas width/height to window size in the resize listener, 
        // but here we just ensure we draw correctly.
        // The canvas logical size is controlled by CSS/props, internal size by width/height attr.

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        // Object-fit: contain logic
        const imgAspect = img.width / img.height;
        const canvasAspect = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasAspect > imgAspect) {
            drawHeight = canvasHeight;
            drawWidth = canvasHeight * imgAspect;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgAspect;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            const canvas = canvasRef.current;
            if (canvas) {
                const dpr = window.devicePixelRatio || 1;
                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;
                // Provide context scaling if needed, but for simple drawImage with calculated dims it's easier to just draw to the full pixel grid.
                // If we use ctx.scale, we must be careful. 
                // Better to just calculate drawFrame relative to canvas.width/height which are now physical pixels.

                // Re-draw current frame (or frame 0 if not started)
                const currentProgress = scrollYProgress.get();
                const frameIndex = Math.min(
                    totalFrames - 1,
                    Math.floor(currentProgress * (totalFrames - 1))
                );
                // Wait for images if not loaded, but if they are:
                if (images.length > 0) {
                    drawutils(frameIndex);
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener('resize', handleResize);
    }, [images, scrollYProgress, totalFrames]);

    // Scroll Listener
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!imagesLoaded || images.length === 0) return;

        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * (totalFrames - 1))
        );

        requestAnimationFrame(() => drawutils(frameIndex));
    });

    // Initial draw once loaded
    useEffect(() => {
        if (imagesLoaded) {
            drawutils(0);
        }
    }, [imagesLoaded]);

    return (
        <canvas
            ref={canvasRef}
            className="block w-full h-full object-contain"
            style={{ width: "100%", height: "100%" }}
        />
    );
}
