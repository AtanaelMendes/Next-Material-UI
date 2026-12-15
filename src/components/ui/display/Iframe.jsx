import { useEffect, useState, useCallback } from "react";
import Loading from "@/components/feedback/Loading";
import { cn } from "@/assets/utils";

const Iframe = ({ id, src, title, params, visible, active, className, callback}) => {
    const [iframSrc, setIframSrc] = useState("");
    const [ready, setReady] = useState(false);

    const updateIframeSrc = () => {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || window.location.origin;
        const url = new URL(src, baseUrl.endsWith("/") ? baseUrl : baseUrl + "/");
        if (params) url.search = new URLSearchParams(params).toString();
        setReady(false);
        setIframSrc(url.toString());
    };

    useEffect(() => {
        updateIframeSrc();
    }, [params, src]);

    const handleIframeCallback = useCallback((event) => {
        const allowedOrigins = [
            window.location.origin,
            'http://localhost:3000',
            'http://localhost',
            process.env.NEXT_PUBLIC_BASE_URL
        ];
        
        if (event.source !== document.getElementById(id || "iframe_component")?.contentWindow || !allowedOrigins.includes(event.origin)) return;
        const { type, payload } = event.data || {};
        if (typeof callback === "function") {
            callback(type, payload);
        }
    }, [callback, id]);

    useEffect(() => {
        window.addEventListener('message', handleIframeCallback);
        return () => {
            window.removeEventListener('message', handleIframeCallback);
        };
    }, [handleIframeCallback]);

    const renderFrame = useCallback(() => {
        if (!active) return;
        return (
            <iframe
                id={id || "iframe_component"}
                name={id || "iframe_component"}
                src={iframSrc}
                title={title}
                className={cn("w-full h-full", className)}
                onLoad={() => setReady(true)}
            />
        );
    }, [iframSrc, active, id, title, className]);

    return (
        <div className={`flex-col w-full h-full min-h-64 min-w-0 ${visible ? "flex" : "hidden"} relative`}>
            <Loading active={!ready} />
            {renderFrame()}
        </div>
    );
};

export default Iframe;
