"use client"

import { useState, useEffect } from "react"

export function useIsIosPwa() {
    const [isIosPwa, setIsIosPwa] = useState(false)

    useEffect(() => {
        const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)

        const isStandalone = "standalone" in window.navigator && (window.navigator as { standalone?: boolean }).standalone === true

        setIsIosPwa(isIos && isStandalone)
    }, [])

    return isIosPwa
}