import { useCallback, useState } from 'react'
import { missingPoster } from './missingPoster'

export interface Props {
  src: string | null
  alt: string
  className?: string
}

export function usePresenter(props: Props) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')
  const onLoad = () => setStatus('loaded')
  const onError = () => setStatus('error')
  const setImageElement = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) setStatus(image.naturalWidth > 0 ? 'loaded' : 'error')
  }, [])

  return {
    ...props,
    src: props.src ?? missingPoster,
    setImageElement,
    onLoad,
    onError,
    loading: status === 'loading',
    failed: status === 'error',
  }
}
