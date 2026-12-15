import React from 'react'
import { css } from '@emotion/react'

const FixedFullscreenContainer: React.FC<{
  offsetBottom?: boolean
  children: React.ReactNode | React.ReactNode[]
}> = (props) => {
  let offsetBottom = true

  if (typeof props.offsetBottom === 'boolean') {
    offsetBottom = props.offsetBottom
  }

  return (
    <div
      className="absolute inset-0 h-full overflow-hidden"
      css={
        offsetBottom &&
        css`
          padding-bottom: env(safe-area-inset-bottom);
        `
      }
    >
      <div className="w-full h-full flex flex-col">{props.children}</div>
    </div>
  )
}

export default FixedFullscreenContainer
