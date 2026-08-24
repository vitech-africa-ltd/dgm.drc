import React, { useState, useRef } from 'react';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import { Download, Copy, Check, QrCode, Shield, ExternalLink } from 'lucide-react';

interface OfficialQRCodeProps {
  value: string;
  size?: number;
  level?: 'L' | 'M' | 'Q' | 'H';
  includeMargin?: boolean;
  title?: string;
  badgeLabel?: string;
  showActions?: boolean;
  darkColor?: string;
  lightColor?: string;
  className?: string;
  description?: string;
}

export const OfficialQRCode: React.FC<OfficialQRCodeProps> = ({
  value,
  size = 128,
  level = 'H',
  includeMargin = true,
  title,
  badgeLabel = 'OACI 9303 • DGM PKI',
  showActions = true,
  darkColor = '#002147',
  lightColor = '#FFFFFF',
  className = '',
  description
}) => {
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current?.querySelector('canvas');
    if (!canvas) return;
    
    const pngUrl = canvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = `DGM-QR-SECURE-${Date.now()}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className={`flex flex-col items-center bg-white p-3 rounded-lg border border-slate-200 shadow-xs text-center ${className}`}>
      {title && (
        <div className="text-[11px] font-bold font-mono-code text-[#002147] uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Shield className="w-3 h-3 text-[#D4AF37]" />
          <span>{title}</span>
        </div>
      )}

      {/* Official QR Code Container */}
      <div className="relative p-2 bg-white rounded border-2 border-[#002147]/20 hover:border-[#002147] transition group">
        {/* Hidden Canvas for High-Res PNG Download */}
        <div ref={canvasRef} className="hidden">
          <QRCodeCanvas
            value={value}
            size={Math.max(size * 2, 256)}
            level={level}
            includeMargin={includeMargin}
            fgColor={darkColor}
            bgColor={lightColor}
          />
        </div>

        {/* Visible Crisp SVG QR Code */}
        <QRCodeSVG
          value={value}
          size={size}
          level={level}
          includeMargin={includeMargin}
          fgColor={darkColor}
          bgColor={lightColor}
          className="mx-auto transition-transform group-hover:scale-[1.02]"
        />

        {/* Visual corner guide targets representing an official high-security border scan mark */}
        <div className="absolute top-1 left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#D4AF37] pointer-events-none" />
        <div className="absolute top-1 right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#D4AF37] pointer-events-none" />
        <div className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#D4AF37] pointer-events-none" />
        <div className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#D4AF37] pointer-events-none" />
      </div>

      {badgeLabel && (
        <div className="mt-2 text-[9px] font-mono-code font-bold tracking-widest text-[#002147] uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
          {badgeLabel}
        </div>
      )}

      {description && (
        <p className="text-[10px] text-slate-500 font-mono-code mt-1 max-w-[200px] leading-tight">
          {description}
        </p>
      )}

      {/* Quick Interactive Actions for Border Officers and Travelers */}
      {showActions && (
        <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-slate-100 w-full justify-center no-print">
          <button
            type="button"
            onClick={handleDownload}
            className="px-2 py-1 text-[10px] font-mono-code font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded flex items-center gap-1 transition cursor-pointer"
            title="Télécharger l'image PNG haute résolution du QR Code"
          >
            <Download className="w-3 h-3 text-[#002147]" />
            <span>PNG</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className={`px-2 py-1 text-[10px] font-mono-code font-semibold rounded flex items-center gap-1 transition cursor-pointer ${
              copied
                ? 'bg-emerald-100 text-emerald-800'
                : 'text-slate-700 bg-slate-100 hover:bg-slate-200'
            }`}
            title="Copier la chaîne de vérification cryptographique"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span>Copié</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#002147]" />
                <span>Copier</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
