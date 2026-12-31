// EDIT THIS FILE to change publications or their thumbnails.
// image: filename in assets/papers/ (e.g. "my-figure.png").
// A name without extension (e.g. "ice-guidance") tries webp, png, jpg, jpeg, gif.
// remoteImage: optional external fallback URL. imageCaption: optional local caption.
// Papers are sorted by year automatically; same-year order follows this file.
// Keep quotes and commas. Each { ... } block represents one paper.

const PUBLICATIONS = [
  {
    "title": "Active-to-Predictive Visual Recovery for Humanoid Manipulation under Persistent Camera Occlusion",
    "authors": "Jaeyoung Huh, Seungho Yeom, Michael Yip",
    "year": 2026,
    "badge": "Under Review",
    "venue": "",
    "image": "active-to-predictive-visual-recovery.webp",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "",
    "links": {}
  },

  {
    "title": "Dataset-Free Compliant Humanoid Loco-Manipulation with Dynamic Online Posture",
    "authors": "Seungho Yeom, Zhenyu Wu, Jaeyoung Huh, Diego Williams, Yuheng Zhi, Soofiyan Atar, Michael Yip",
    "year": 2026,
    "badge": "arXiv 2026",
    "underReview": true,
    "venue": "",
    "awards": [
        "IROS Workshop Best Paper Award",
        "CoRL Workshop Spotlight Talk"
    ],
    "image": "dataset_free",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://arxiv.org/abs/2610.05678",
    "links": {
      "Paper": "https://arxiv.org/abs/2610.05678",
      "Project page": "https://oclo-humanoid.github.io/"
    },
    "preprint": true
  },

  {
    "title": "Autonomous Intracardiac Echocardiography View Acquisition by Closed-loop Robotic Control from Catheter-tip Ultrasound",
    "authors": "Jaeyoung Huh, Young-Ho Kim, Ankur Kapoor, Puneet Sharma, Dorin Comaniciu",
    "year": 2026,
    "badge": "arXiv 2026",
    "underReview": true,
    "venue": "",
    "image": "autonomous-ice-view-acquisition.webp",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://arxiv.org/abs/2612.23042",
    "links": {
      "Paper": "https://arxiv.org/abs/2612.23042",
      "PDF": "https://arxiv.org/pdf/2612.23042"
    },
    "preprint": true
  },

  {
    "title": "Image quality improvement of liver ultrasound using unsupervised deep learning",
    "authors": "Jaeyoung Huh, Joo Hyeok Choi, Eun Sun Lee, Jong Chul Ye, Jeong Eun Lee, Hyun Jeong Park, Byung Ihn Choi",
    "year": 2026,
    "badge": "PLOS ONE 2026 / RSNA 2022",
    "venue": "PLOS ONE / Radiological Society of North America (RSNA)",
    "image": "image_quality",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://doi.org/10.1371/journal.pone.0348137",
    "links": {
      "Paper": "https://doi.org/10.1371/journal.pone.0348137"
    }
  },

  {
    "title": "Wholistic report generation for breast ultrasound using LangChain",
    "authors": "Jaeyoung Huh, Hye Shin Ahn, Hyun Jeong Park, Jong Chul Ye",
    "year": 2026,
    "badge": "CMIG 2026",
    "venue": "Computerized Medical Imaging and Graphics",
    "image": "wholistic_report",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://doi.org/10.1016/j.compmedimag.2025.102697",
    "links": {
      "Paper": "https://doi.org/10.1016/j.compmedimag.2025.102697",
      "arxiv": "https://arxiv.org/abs/2312.03013"
    }
  },

  {
    "title": "Pose estimation for intra-cardiac echocardiography catheter via AI-based anatomical understanding",
    "authors": "Jaeyoung Huh, Ankur Kapoor, Young-Ho Kim",
    "year": 2025,
    "badge": "HSMR 2025",
    "venue": "Hamlyn Symposium on Medical Robotics (HSMR)",
    "image": "pose_estimation",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://scholar.google.com/scholar?q=Pose+estimation+for+intra-cardiac+echocardiography+catheter+via+AI-based+anatomical+understanding",
    "links": {
      "Paper": "https://arxiv.org/abs/2505.07851"
    }
  },

  {
    "title": "Guidance for intra-cardiac echocardiography manipulation to maintain continuous therapy device tip visibility",
    "authors": "Jaeyoung Huh, Ankur Kapoor, Young-Ho Kim",
    "year": 2025,
    "badge": "HSMR 2025",
    "venue": "Hamlyn Symposium on Medical Robotics (HSMR)",
    "image": "guidance_for",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://scholar.google.com/scholar?q=Guidance+for+intra-cardiac+echocardiography+manipulation+to+maintain+continuous+therapy+device+tip+visibility",
    "links": {
      "Paper": "https://arxiv.org/abs/2505.05518"
    }
  },

  {
    "title": "AI-driven view guidance system in intra-cardiac echocardiography imaging",
    "authors": "Jaeyoung Huh, Paul Klein, Gareth Funka-Lea, Puneet Sharma, Ankur Kapoor, Young-Ho Kim",
    "year": 2025,
    "badge": "TBME 2025",
    "cover": true,
    "venue": "IEEE Transactions on Biomedical Engineering (TBME)",
    "image": "ai_driven",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/document/10852173/",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/document/10852173/",
      "arxiv": "https://arxiv.org/abs/2409.16898"
    }
  },

  {
    "title": "Improving medical speech-to-text accuracy using vision-language pre-training models",
    "authors": "Jaeyoung Huh, Sangjoon Park, Jeong Eun Lee, Jong Chul Ye",
    "year": 2024,
    "badge": "JBHI 2024",
    "venue": "IEEE Journal of Biomedical and Health Informatics (JBHI)",
    "image": "improving_medical",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/document/10372102/",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/document/10372102/",
      "arxiv": "https://arxiv.org/abs/2303.00091"
    }
  },

  {
    "title": "Ultrasound image quality control using speech-assisted switchable CycleGAN",
    "authors": "Jaeyoung Huh, Shujaat Khan, Eun Sun Lee, Jong Chul Ye",
    "year": 2023,
    "badge": "ICASSP 2023",
    "venue": "IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP)",
    "image": "ultrasound_image",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/10096342",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/10096342"
    }
  },

  {
    "title": "Tunable image quality control of 3-D ultrasound using switchable CycleGAN",
    "authors": "Jaeyoung Huh, Shujaat Khan, Sungjin Choi, Dongkuk Shin, Jeong Eun Lee, Eun Sun Lee, Jong Chul Ye",
    "year": 2023,
    "badge": "MedIA 2023",
    "venue": "Medical Image Analysis (MedIA)",
    "image": "tunable_image",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://www.sciencedirect.com/science/article/pii/S1361841522002791?via%3Dihub/",
    "links": {
      "Paper": "https://www.sciencedirect.com/science/article/pii/S1361841522002791?via%3Dihub/",
      "arxiv": "https://arxiv.org/abs/2112.02896"
    }
  },

  {
    "title": "Multi-domain unpaired ultrasound image artifact removal using a single convolutional neural network",
    "authors": "Jaeyoung Huh, Shujaat Khan, Jong Chul Ye",
    "year": 2022,
    "badge": "ICASSP 2022",
    "venue": "IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP)",
    "image": "multi_domain",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9747401/",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9747401/",
      "arXiv": "https://arxiv.org/abs/2007.05205"
    }
  },

  {
    "title": "Contrast and resolution improvement of POCUS using self-consistent CycleGAN",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2021,
    "badge": "MICCAI workshop 2021",
    "venue": "Medical Image Computing and Computer Assisted Intervention (MICCAI) workshop",
    "image": "contrast_and_resolution",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://link.springer.com/chapter/10.1007/978-3-030-87722-4_15",
    "links": {
      "Paper": "https://link.springer.com/chapter/10.1007/978-3-030-87722-4_15"
    }
  },

  {
    "title": "Unsupervised learning for acoustic shadowing artifact removal in ultrasound imaging",
    "authors": "Jaeyoung Huh, Shujaat Khan, Jong Chul Ye",
    "year": 2021,
    "badge": "IUS 2021",
    "venue": "IEEE International Ultrasonics Symposium (IUS)",
    "image": "unsupervised_learning_shadowing",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9593451/",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9593451/"
    }
  },

  {
    "title": "Switchable deep beamformer for ultrasound imaging using AdaIN",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2021,
    "badge": "ISBI 2021",
    "venue": "IEEE International Symposium on Biomedical Imaging (ISBI)",
    "image": "switchable_deep_beamformer",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9433757",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9433757",
      "arXiv": "https://arxiv.org/abs/2008.13646"
    }
  },

  {
    "title": "Unsupervised deep learning for accelerated high quality echocardiography",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2021,
    "badge": "ISBI 2021",
    "venue": "IEEE International Symposium on Biomedical Imaging (ISBI)",
    "image": "high_quality_echo",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9433770/",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9433770/"
    }
  },

  {
    "title": "Switchable and tunable deep beamformer using adaptive instance normalization for medical ultrasound",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2021,
    "badge": "TMI 2021",
    "venue": "IEEE Transactions on Medical Imaging (TMI)",
    "image": "switchable_and_tunable",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9531610/",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9531610/",
      "arxiv": "https://arxiv.org/abs/2008.13646"
    }
  },

  {
    "title": "Missing cone artifacts removal in ODT using unsupervised deep learning in projection domain",
    "authors": "Hyungjin Chung, Jaeyoung Huh, Geon Kim, Yong Keun Park, Jong Chul Ye",
    "year": 2021,
    "badge": "TCI 2021",
    "venue": "IEEE Transactions on Computational Imaging (TCI)",
    "image": "missing_cone",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9495275/",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9495275/",
      "arXiv": "https://arxiv.org/abs/2103.09022"
    }
  },

  {
    "title": "Variational formulation of unsupervised deep learning for ultrasound image artifact removal",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2021,
    "badge": "TUFFC 2021",
    "venue": "IEEE Transactions on Ultrasonics, Ferroelectrics, and Frequency Control (TUFFC)",
    "image": "variational_formulation",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9343881/",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9343881/",
      "arxiv": "https://arxiv.org/abs/2006.14773"
    }
  },

  {
    "title": "Unsupervised deconvolution neural network for high quality ultrasound imaging",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2020,
    "badge": "IUS 2020",
    "venue": "IEEE International Ultrasonics Symposium (IUS)",
    "image": "unsupervised_deconv",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9251418",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9251418"
    }
  },

  {
    "title": "Adaptive and compressive beamforming using deep learning for medical ultrasound",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2020,
    "badge": "TUFFC 2020",
    "venue": "IEEE Transactions on Ultrasonics, Ferroelectrics, and Frequency Control (TUFFC)",
    "image": "adaptive_and_compressive",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/9025198",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/9025198",
      "arXiv": "https://arxiv.org/abs/1907.10257",
    }
  },

  {
    "title": "Deep learning-based universal beamformer for ultrasound imaging",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2019,
    "badge": "MICCAI 2019",
    "venue": "Medical Image Computing and Computer Assisted Intervention (MICCAI)",
    "image": "universal_beamformer",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://link.springer.com/chapter/10.1007/978-3-030-32254-0_69",
    "links": {
      "Paper": "https://link.springer.com/chapter/10.1007/978-3-030-32254-0_69",
      "arXiv": "https://arxiv.org/abs/1904.02843"
    }
  },

  {
    "title": "Universal plane-wave compounding for high quality US imaging using deep learning",
    "authors": "Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2019,
    "badge": "IUS 2019",
    "venue": "IEEE International Ultrasonics Symposium (IUS)",
    "image": "universal_planewave",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/8925679",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/8925679"
    }
  },

  {
    "title": "Efficient B-mode ultrasound image reconstruction from sub-sampled RF data using deep learning",
    "authors": "Yeo Hun Yoon, Shujaat Khan, Jaeyoung Huh, Jong Chul Ye",
    "year": 2018,
    "badge": "TMI 2018",
    "venue": "IEEE Transactions on Medical Imaging (TMI)",
    "image": "efficient_bmode",
    "remoteImage": "",
    "remoteCaption": "",
    "imageCaption": "",
    "url": "https://ieeexplore.ieee.org/abstract/document/8432500",
    "links": {
      "Paper": "https://ieeexplore.ieee.org/abstract/document/8432500",
      "arXiv": "https://arxiv.org/abs/1712.06096"
    }
  }
];
