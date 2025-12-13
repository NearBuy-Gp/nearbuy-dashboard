import React from "react";
import {
  Dialog,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Button,
  Slide,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { TransitionProps } from "@mui/material/transitions";


const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

interface ErrorOverlayProps {
  message: string;
  onClose: () => void;
  onRetry?: () => void; 
}

const ErrorOverlay: React.FC<ErrorOverlayProps> = ({
  message,
  onClose,
  onRetry,
}) => {
  return (
    <Dialog
      open={true} 
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      TransitionComponent={Transition}
      PaperProps={{
        sx: {
          backgroundColor: "#1E1E1E",
          borderRadius: 3,
          padding: 3,
          position: "relative",
          textAlign: "center",
        },
      }}
      BackdropProps={{
        sx: {
          backgroundColor: "rgba(0, 0, 0, 0.7)", 
        },
      }}
    >
      {/* Close Button */}
      <IconButton
        onClick={onClose}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          color: "white",
        }}
        aria-label="close"
      >
        <CloseIcon />
      </IconButton>

      {/* Error Icon */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
        <ErrorOutlineIcon sx={{ fontSize: 60, color: "red" }} />
      </Box>

      <DialogContent sx={{ py: 2 }}>
        <Typography variant="h5" sx={{ color: "white", mb: 1 }}>
          {message}
        </Typography>

        {onRetry && (
          <Button
            variant="contained"
            color="error"
            onClick={onRetry}
            sx={{ mt: 2 }}
          >
            Retry
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ErrorOverlay;
