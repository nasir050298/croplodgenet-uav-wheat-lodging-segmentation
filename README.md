# CropLodgeNet — UAV Wheat Lodging Segmentation Platform

CropLodgeNet is a full-stack AI research platform for UAV RGB wheat lodging segmentation, lodging-mask visualization, PA/AP dataset benchmarking, model comparison, and smart-agriculture analytics.

The current version is a portfolio/demo system with a simulated segmentation engine and a PyTorch inference template. It is designed so that a trained segmentation model such as LW-U2SNet, U-Net++, SegNet, or SegFormer can be integrated later for real lodging-mask prediction.

---

## Project Overview

CropLodgeNet provides a professional agriculture-AI dashboard where researchers can upload UAV wheat field images, run a lodging segmentation workflow, view a predicted lodging-mask overlay, compare model metrics, and organize PA/AP dataset analysis.

This project is suitable for:

- AI portfolio demonstration
- UAV agriculture computer vision prototype
- Wheat lodging segmentation research demo
- Full-stack AI application showcase
- Research-to-software implementation project

---

## Features

- Role-based demo login
- UAV wheat image upload interface
- Demo lodging segmentation prediction workflow
- Original image + predicted mask overlay visualization
- AI dashboard with lodging KPIs
- PA/AP dataset console
- Simple/difficult subset benchmarking
- Model comparison page for LW-U2SNet and baselines
- Detection report table
- Field risk map interface
- AI agriculture analytics using Recharts
- AI research assistant demo interface
- Realtime segmentation alerts using Socket.IO
- Professional dark green/emerald/wheat research theme
- Animated frontend using Framer Motion
- PyTorch inference template for real model integration

---

## Tech Stack

### Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React
- Axios
- Socket.IO Client

### Backend

- Node.js
- Express
- TypeScript
- Socket.IO
- Multer for image upload
- In-memory demo data
- Demo authentication

### AI/ML Integration

- PyTorch inference template
- Segmentation-model integration structure
- Demo prediction engine for current version

---

## Demo Login

Admin:

```txt
Email: admin@croplodgenet.ai
Password: password123
```

Researcher:

```txt
Email: researcher@croplodgenet.ai
Password: password123
```

Agronomist:

```txt
Email: agronomist@croplodgenet.ai
Password: password123
```

---

## Run Locally

Install all dependencies:

```bash
npm run install:all
```

Start frontend and backend together:

```bash
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

---

## Project Structure

```txt
croplodgenet-uav-wheat-lodging-segmentation/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── src/
│   │   ├── data/
│   │   └── index.ts
│   └── package.json
├── ml/
│   └── inference_template.py
├── package.json
├── README.md
└── .gitignore
```

---

## Current AI Status

The current version uses a demo segmentation engine so the full-stack platform can run without a heavy trained model file.

Current status:

```txt
Frontend dashboard: Working
Backend API: Working
Image upload: Working
Mask overlay visualization: Demo/simulated
Realtime alerts: Working
PyTorch inference template: Included
Real trained model integration: Not connected yet
```

This means the project is ready as a portfolio prototype, but real wheat lodging segmentation requires connecting a trained model checkpoint.

---

## How to Integrate a Real Segmentation Model

To make CropLodgeNet perform real lodging segmentation, connect a trained PyTorch segmentation model using the included inference template.

Suggested steps:

1. Train a segmentation model such as LW-U2SNet, U-Net++, SegNet, or SegFormer.
2. Save the best checkpoint as `.pth` or `.pt`.
3. Keep large model files outside GitHub or use Git LFS.
4. Update `ml/inference_template.py` to load the trained model.
5. Apply the same preprocessing used during training, such as resizing to 512×512.
6. Run model inference on uploaded UAV images.
7. Apply sigmoid and thresholding to produce a binary lodging mask.
8. Save or return the predicted mask to the backend.
9. Display the predicted mask and overlay in the frontend.

---

## Future Improvements

The current version of CropLodgeNet is a portfolio/demo project. In future versions, the following improvements can be added:

- Real PyTorch model integration for wheat lodging segmentation
- LW-U2SNet checkpoint loading and inference API
- Support for U-Net++, SegNet, SegFormer, FastSCNN, and MobileNetV3-UNet baselines
- Real binary mask generation from UAV RGB images
- Side-by-side original image, ground-truth mask, and predicted mask comparison
- Mask opacity slider and overlay color controls
- Batch UAV image upload and batch segmentation
- PA/AP dataset management with simple and difficult split labels
- Metric calculation for IoU, Dice/F1, Precision, Recall, and Accuracy
- Confusion matrix and per-subset performance visualization
- Training dashboard with loss curves and validation metrics
- Model selection before prediction
- Grad-CAM or feature-map visualization for interpretability
- Field boundary mapping with GPS or map integration
- UAV mission records and flight metadata storage
- Weather and growth-stage information integration
- Farm-level lodging risk report generation
- Export segmentation reports as PDF, Excel, or CSV
- Persistent database integration using MongoDB or PostgreSQL
- Cloud storage for UAV images and predicted masks
- Secure authentication with password hashing and role-based permissions
- Admin audit logs and user activity tracking
- Docker support for easier deployment
- API documentation using Swagger or Postman collection
- Production-level validation, logging, and error handling

---

## Security Notice

This project is for educational, portfolio, and demonstration purposes only. The current version uses demo authentication and a simulated segmentation engine. It should not be used as a production agricultural monitoring system without real model integration, secure authentication, database persistence, validation, audit logging, and deployment hardening.

---

Author
Nasir Uddin Khan
Frontend Developer | React, TypeScript & Full-Stack Web Application Enthusiast

GitHub: nasir050298
Email: nasiruddin.yzu2018@gmail.com
