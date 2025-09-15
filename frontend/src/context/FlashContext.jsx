import React, { createContext, useContext, useCallback, useState } from 'react';
import { Snackbar, Alert, Slide } from '@mui/material';

const FlashContext = createContext(null);

// Default slide for bottom-right notifications
function TransitionUp(props){
  return <Slide {...props} direction="up" />;
}

// No movement transition for top notifications (instant appearance)
const NoTransition = React.forwardRef(function NoTransition(props, ref){
  const { in: inProp, children, onEnter, onExited } = props;
  React.useEffect(()=> { if(inProp && onEnter) onEnter(null, true); if(!inProp && onExited) onExited(); }, [inProp, onEnter, onExited]);
  if(!inProp) return null;
  return <div ref={ref}>{children}</div>;
});

export const FlashProvider = ({ children }) => {
  const [queue, setQueue] = useState([]); // { id, message, severity, duration, anchorOrigin }
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);

  const processQueue = useCallback(()=>{
    if(current || queue.length === 0) return;
    const next = queue[0];
    setCurrent(next);
    setQueue(q => q.slice(1));
    setOpen(true);
  }, [queue, current]);

  const enqueue = useCallback((message, severity='info', opts)=>{
    // Backward compatibility: numeric second/third param as duration
    let options = opts;
    if(typeof options === 'number') options = { duration: options };
    if(!options) options = {};
    const duration = options.duration || 3000;
    let anchorOrigin = options.anchorOrigin;
    if(!anchorOrigin){
      if(options.position === 'top') anchorOrigin = { vertical:'top', horizontal:'center' };
      else anchorOrigin = { vertical:'bottom', horizontal:'right' };
    }
    setQueue(q => [...q, { id: Date.now()+Math.random(), message, severity, duration, anchorOrigin }]);
  },[]);

  const handleClose = (_e, reason) => {
    if(reason === 'clickaway') return;
    setOpen(false);
  };

  const handleExited = () => {
    setCurrent(null);
  };

  React.useEffect(()=>{ processQueue(); }, [processQueue, current]);

  const api = React.useMemo(()=>({
    success: (m,o)=> enqueue(m,'success',o),
    error: (m,o)=> enqueue(m,'error',o),
    info: (m,o)=> enqueue(m,'info',o),
    warning: (m,o)=> enqueue(m,'warning',o)
  }), [enqueue]);

  return (
    <FlashContext.Provider value={api}>
      {children}
      <Snackbar key={current?.id} open={open} autoHideDuration={current?.duration || 3000} onClose={handleClose} TransitionProps={{ onExited: handleExited }} TransitionComponent={ current?.anchorOrigin?.vertical === 'top' ? NoTransition : TransitionUp } anchorOrigin={current?.anchorOrigin || { vertical:'bottom', horizontal:'right' }}>
        <Alert onClose={handleClose} severity={current?.severity || 'info'} variant="filled" sx={{ width:'100%' }}>
          {current?.message}
        </Alert>
      </Snackbar>
    </FlashContext.Provider>
  );
};

export const useFlash = () => useContext(FlashContext);
