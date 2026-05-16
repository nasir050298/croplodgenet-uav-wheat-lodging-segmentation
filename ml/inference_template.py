"""
CropLodgeNet PyTorch Inference Template

Use this file later to connect a real wheat lodging segmentation model such as LW-U2SNet.
The current web app uses a demo backend prediction so the project can run without heavy .pth files.
"""
from pathlib import Path
from typing import Dict

# import torch
# from PIL import Image
# import torchvision.transforms as T

MODEL_PATH = Path("models/lw_u2snet_best.pth")


def load_model():
    """Load your trained segmentation model here."""
    # model = LWU2SNet()
    # checkpoint = torch.load(MODEL_PATH, map_location="cpu")
    # model.load_state_dict(checkpoint)
    # model.eval()
    # return model
    raise NotImplementedError("Connect your trained PyTorch model checkpoint here.")


def predict_mask(image_path: str) -> Dict[str, object]:
    """Run real segmentation inference and return mask path + metrics."""
    # image = Image.open(image_path).convert("RGB")
    # transform = T.Compose([
    #     T.Resize((512, 512)),
    #     T.ToTensor(),
    # ])
    # x = transform(image).unsqueeze(0)
    # with torch.no_grad():
    #     logits = model(x)
    #     prob = torch.sigmoid(logits)
    #     mask = (prob > 0.9).float()
    return {
        "mask_path": "outputs/demo_mask.png",
        "lodging_area": "demo",
        "confidence": "demo",
        "note": "Replace this with real LW-U2SNet inference."
    }
