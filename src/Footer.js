import React from "react";

function Footer() {
    return (
        <footer className="bg-white text-gray-700 py-6 mt-12 border-t border-gray-200 text-center w-full">
            <p className="text-sm mb-3">© 2025 R’s Art Gallery</p>
            <div className="flex justify-center gap-6">
                <a
                href="https://instagram.com/shadowsouled"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-pink-500 transition-colors"
                >
                    <i className="fab fa-instagram text-lg"></i>
                    <span>Instagram</span>
                </a>
                <a
                href="https://wa.me/yourwhatsapplink"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-green-500 transition-colors"
                >
                    <i className="fab fa-whatsapp text-lg"></i>
                    <span>WhatsApp</span>
                 </a>
                </div>
        </footer>
    )
}

export default Footer;