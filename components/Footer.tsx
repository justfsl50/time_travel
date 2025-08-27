/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

const Footer = () => {
    return (
        <footer className="fixed bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm p-3 z-50 text-neutral-400 text-xs sm:text-sm border-t border-white/10">
            <div className="max-w-screen-xl mx-auto flex justify-center items-center">
                 <p className="flex items-center">
                    made with
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline-block mx-1 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                    by{' '}
                    <a
                        href="https://x.com/faisalansari50a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-300 hover:text-yellow-400 transition-colors duration-200 ml-1"
                    >
                        @faisalansari50a
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;