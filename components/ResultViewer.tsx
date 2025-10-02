import React from 'react';
import type { GeneratedImage } from '../types';
import { Icon } from './Icon';

interface ResultViewerProps {
    image: GeneratedImage;
    onEdit: () => void;
    onUndo: () => void;
    onRedo: () => void;
    canUndo: boolean;
    canRedo: boolean;
}

export const ResultViewer: React.FC<ResultViewerProps> = ({ image, onEdit, onUndo, onRedo, canUndo, canRedo }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-4 relative group">
            <img 
                src={image.src} 
                alt={image.prompt} 
                className="max-w-full max-h-[80vh] lg:max-h-[550px] object-contain rounded-lg shadow-2xl shadow-black"
            />
            <div className="absolute bottom-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a
                    href={image.src}
                    download={`generated-image-${image.id}.png`}
                    className="flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm text-white py-2 px-4 rounded-lg hover:bg-green-500 hover:text-black transition-all duration-300"
                >
                    <Icon name="download" />
                    Download
                </a>
                <button
                    onClick={onUndo}
                    disabled={!canUndo}
                    title="Undo (Ctrl+Z)"
                    className="flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm text-white py-2 px-4 rounded-lg hover:bg-green-500 hover:text-black transition-all duration-300 disabled:bg-gray-800/50 disabled:text-gray-500 disabled:cursor-not-allowed"
                >
                    <Icon name="undo" />
                    Undo
                </button>
                <button
                    onClick={onRedo}
                    disabled={!canRedo}
                    title="Redo (Ctrl+Shift+Z)"
                    className="flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm text-white py-2 px-4 rounded-lg hover:bg-green-500 hover:text-black transition-all duration-300 disabled:bg-gray-800/50 disabled:text-gray-500 disabled:cursor-not-allowed"
                >
                    <Icon name="redo" />
                    Redo
                </button>
                <button
                    onClick={onEdit}
                    className="flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm text-white py-2 px-4 rounded-lg hover:bg-green-500 hover:text-black transition-all duration-300"
                >
                    <Icon name="edit" />
                    Edit
                </button>
            </div>
        </div>
    );
};
