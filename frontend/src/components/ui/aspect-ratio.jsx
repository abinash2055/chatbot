import * as React from "react"

const AspectRatio = React.forwardRef(({ ratio = 1 / 1, children, style, ...props }, ref) => {
  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        width: "100%",
        paddingBottom: `${(1 / ratio) * 100}%`,
        ...style,
      }}
      {...props}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
        }}
      >
        {children}
      </div>
    </div>
  )
})

AspectRatio.displayName = "AspectRatio"

export { AspectRatio }
