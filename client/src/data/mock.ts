export const users = [
  { email: 'admin@croplodgenet.ai', password: 'password123', role: 'Admin', name: 'Dr. Admin' },
  { email: 'researcher@croplodgenet.ai', password: 'password123', role: 'Researcher', name: 'AI Researcher' },
  { email: 'agronomist@croplodgenet.ai', password: 'password123', role: 'Agronomist', name: 'Field Agronomist' }
];

export const kpis = [
  { label: 'Images analyzed', value: '1,284', change: '+18%', tone: 'emerald' },
  { label: 'Mean IoU', value: '91.25%', change: 'PA-sim', tone: 'yellow' },
  { label: 'F1-score', value: '95.32%', change: 'Best split', tone: 'emerald' },
  { label: 'Difficult-set IoU', value: '85.44%', change: 'AP-dif', tone: 'cyan' }
];

export const models = [
  { name: 'LW-U2SNet', acc: 96.19, iou: 91.25, f1: 95.32, params: 'Lightweight RSU' },
  { name: 'UNet++', acc: 93.61, iou: 86.72, f1: 92.89, params: 'Nested U-Net' },
  { name: 'SegFormer', acc: 92.84, iou: 84.95, f1: 91.84, params: 'Transformer' },
  { name: 'SegNet', acc: 91.25, iou: 82.91, f1: 90.64, params: 'Encoder-decoder' }
];

export const subsetData = [
  { subset: 'PA-sim', iou: 91.25, f1: 95.32, precision: 95.73 },
  { subset: 'PA-dif', iou: 87.82, f1: 93.52, precision: 93.84 },
  { subset: 'AP-sim', iou: 88.91, f1: 94.13, precision: 94.55 },
  { subset: 'AP-dif', iou: 85.44, f1: 91.23, precision: 91.36 }
];

export const reports = [
  { id: 'CLN-001', field: 'North Wheat Block', subset: 'PA-sim', status: 'Clear lodging boundary', risk: 'Medium', iou: 91.25 },
  { id: 'CLN-002', field: 'East Trial Plot', subset: 'AP-dif', status: 'Irregular lodging pattern', risk: 'High', iou: 85.44 },
  { id: 'CLN-003', field: 'Experimental Zone C', subset: 'PA-dif', status: 'Mixed canopy texture', risk: 'High', iou: 87.82 },
  { id: 'CLN-004', field: 'Seed Production Field', subset: 'AP-sim', status: 'Stable segmentation', risk: 'Low', iou: 88.91 }
];
