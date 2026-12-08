"use strict";

export const minimoogPresets = [
  {
    "id": "starter-preset",
    "name": "Starter Preset",
    "description": "Starter preset for testing",
    "category": "Starter",
    "controllers": {
      "tune": 0,
      "glideTime": 1,
      "modMix": 0,
      "osc3FilterEgSwitch": false,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.9,
      "filterEmphasis": 0,
      "filterContourAmount": 4.71,
      "filterAttack": 0.3,
      "filterDecay": 0,
      "filterSustain": 4.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 0,
      "loudnessDecay": 0,
      "loudnessSustain": 10
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator2": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": false,
        "volume": 0
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": false,
        "volume": 0
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 3.5,
      "lfoWaveform": "triangle",
      "modWheel": 50
    },
    "mainVolume": 5
  },
  {
    "id": "solo-lead",
    "name": "Solo Lead",
    "description": "Expressive solo lead with sawtooth and triangle blend, perfect for melodic solos",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 1.5,
      "modMix": 8,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": true
    },
    "filter": {
      "filterCutoff": 1.2,
      "filterEmphasis": 7.5,
      "filterContourAmount": 9.2,
      "filterAttack": 2.5,
      "filterDecay": 4.5,
      "filterSustain": 7.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 0.5,
      "loudnessDecay": 5.5,
      "loudnessSustain": 8.5
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 7
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 5
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 4.2,
      "lfoWaveform": "triangle",
      "modWheel": 25
    },
    "mainVolume": 6.5,
    "effects": {
      "volume": 4,
      "delay": {
        "enabled": true,
        "mix": 6,
        "time": 3,
        "feedback": 4
      }
    }
  },
  {
    "id": "warm-pad",
    "name": "Warm Pad",
    "description": "Rich, warm pad with pulse waves and gentle LFO modulation",
    "category": "Pad",
    "controllers": {
      "tune": 0,
      "glideTime": 6,
      "modMix": 2,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 2.8,
      "filterEmphasis": 2.5,
      "filterContourAmount": 5.5,
      "filterAttack": 4.5,
      "filterDecay": 8.5,
      "filterSustain": 8.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 3.5,
      "loudnessDecay": 8.5,
      "loudnessSustain": 9
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator2": {
        "waveform": "pulse2",
        "frequency": -7,
        "range": "8",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "8",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": true,
      "lfoRate": 0.6,
      "lfoWaveform": "triangle",
      "modWheel": 20
    },
    "mainVolume": 5.5,
    "effects": {
      "volume": 5,
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 8,
        "tone": 3
      }
    }
  },
  {
    "id": "atmospheric-pad",
    "name": "Atmospheric Pad",
    "description": "Evolving atmospheric pad with rich noise textures and wide stereo spread",
    "category": "Pad",
    "controllers": {
      "tune": 0,
      "glideTime": 6,
      "modMix": 5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.5,
      "filterEmphasis": 4,
      "filterContourAmount": 6,
      "filterAttack": 5,
      "filterDecay": 9,
      "filterSustain": 8,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 4,
      "loudnessDecay": 8,
      "loudnessSustain": 9
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 5
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 5,
        "range": "8",
        "enabled": true,
        "volume": 5
      },
      "oscillator3": {
        "waveform": "sawtooth",
        "frequency": -5,
        "range": "8",
        "enabled": true,
        "volume": 3
      },
      "mixer": {
        "noise": {
          "enabled": true,
          "volume": 2,
          "noiseType": "pink"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": true,
      "lfoRate": 0.3,
      "lfoWaveform": "triangle",
      "modWheel": 15
    },
    "mainVolume": 5,
    "effects": {
      "volume": 6,
      "reverb": {
        "enabled": true,
        "mix": 9,
        "tone": 6
      },
      "delay": {
        "enabled": true,
        "mix": 4,
        "time": 5,
        "feedback": 3
      }
    }
  },
  {
    "id": "space-mod",
    "name": "Space Mod",
    "description": "Space mod with sawtooth blend and expressive filter modulation",
    "category": "Pad",
    "controllers": {
      "tune": 0,
      "glideTime": 2.9,
      "modMix": 0,
      "osc3FilterEgSwitch": false,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": false,
      "keyboardControl1": false,
      "keyboardControl2": true
    },
    "filter": {
      "filterCutoff": -0.06,
      "filterEmphasis": 7.5,
      "filterContourAmount": 9.08,
      "filterAttack": 3,
      "filterDecay": 6,
      "filterSustain": 0,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0,
      "loudnessDecay": 4,
      "loudnessSustain": 6.02
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "16",
        "enabled": true,
        "volume": 9.5
      },
      "oscillator2": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 5.5
      },
      "oscillator3": {
        "waveform": "pulse1",
        "frequency": 1.38,
        "range": "32",
        "enabled": true,
        "volume": 6
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0.001
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 4.88,
      "lfoWaveform": "square",
      "modWheel": 78
    },
    "mainVolume": 5
  },
  {
    "id": "modern-lead",
    "name": "Modern Lead",
    "description": "Cutting modern lead with rich harmonics and dynamic filter modulation",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 1.2,
      "modMix": 8,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 2.5,
      "filterEmphasis": 8.5,
      "filterContourAmount": 9.8,
      "filterAttack": 0.01,
      "filterDecay": 1.2,
      "filterSustain": 3,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 1,
      "loudnessSustain": 5
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "4",
        "enabled": true,
        "volume": 8
      },
      "oscillator3": {
        "waveform": "sawtooth",
        "frequency": -7,
        "range": "8",
        "enabled": true,
        "volume": 6
      },
      "mixer": {
        "noise": {
          "enabled": true,
          "volume": 1,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 3.2,
      "lfoWaveform": "triangle",
      "modWheel": 45
    },
    "mainVolume": 6,
    "effects": {
      "volume": 5,
      "delay": {
        "enabled": true,
        "mix": 7,
        "time": 1.5,
        "feedback": 3
      },
      "reverb": {
        "enabled": true,
        "mix": 5,
        "tone": 7
      }
    }
  },
  {
    "id": "crystal-pad",
    "name": "Crystal Pad",
    "description": "Bright, crystalline pad with ethereal shimmer and sparkling high frequencies",
    "category": "Pad",
    "controllers": {
      "tune": 0,
      "glideTime": 3.5,
      "modMix": 4.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 4.5,
      "filterEmphasis": 4.5,
      "filterContourAmount": 6.5,
      "filterAttack": 2.5,
      "filterDecay": 6.5,
      "filterSustain": 9.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 2.5,
      "loudnessDecay": 7.5,
      "loudnessSustain": 9
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "4",
        "enabled": true,
        "volume": 8.5
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 7,
        "range": "2",
        "enabled": true,
        "volume": 6.5
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 12,
        "range": "2",
        "enabled": true,
        "volume": 4.5
      },
      "mixer": {
        "noise": {
          "enabled": true,
          "volume": 0.5,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 2.5,
      "lfoWaveform": "triangle",
      "modWheel": 35
    },
    "mainVolume": 5.5,
    "effects": {
      "volume": 6,
      "delay": {
        "enabled": true,
        "mix": 6,
        "time": 1.2,
        "feedback": 2.5
      },
      "reverb": {
        "enabled": true,
        "mix": 7,
        "tone": 6
      }
    }
  },
  {
    "id": "easy-lead",
    "name": "Easy Lead",
    "description": "Rich sawtooth lead with glide and expressive filter contour",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 1,
      "modMix": 8.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.93,
      "filterEmphasis": 5.56,
      "filterContourAmount": 7.16,
      "filterAttack": 3,
      "filterDecay": 0.9,
      "filterSustain": 2.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 0.9,
      "loudnessSustain": 4.5
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "4",
        "enabled": true,
        "volume": 9.5
      },
      "oscillator3": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 7,
      "lfoWaveform": "triangle",
      "modWheel": 0
    },
    "mainVolume": 6.5,
    "effects": {
      "volume": 5,
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 6
      }
    }
  },
  {
    "id": "screaming-lead",
    "name": "Screaming Lead",
    "description": "Aggressive screaming lead with unison detuning and filter sweep",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 1,
      "modMix": 8.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.2,
      "filterEmphasis": 9,
      "filterContourAmount": 9.8,
      "filterAttack": 0.01,
      "filterDecay": 0.9,
      "filterSustain": 2.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 0.9,
      "loudnessSustain": 4.5
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "4",
        "enabled": true,
        "volume": 9.5
      },
      "oscillator3": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 7,
      "lfoWaveform": "triangle",
      "modWheel": 85
    },
    "mainVolume": 6.5,
    "effects": {
      "volume": 6,
      "delay": {
        "enabled": true,
        "mix": 5,
        "time": 2,
        "feedback": 3
      },
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 6
      }
    }
  },
  {
    "id": "dream-pad",
    "name": "Dream Pad",
    "description": "Soft, dreamy pad with gentle pulse waves and floating modulation",
    "category": "Pad",
    "controllers": {
      "tune": 0,
      "glideTime": 7,
      "modMix": 4,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": false,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.8,
      "filterEmphasis": 2,
      "filterContourAmount": 3,
      "filterAttack": 6,
      "filterDecay": 9,
      "filterSustain": 9,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 5,
      "loudnessDecay": 8,
      "loudnessSustain": 9
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "16",
        "enabled": true,
        "volume": 5
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 3,
        "range": "16",
        "enabled": true,
        "volume": 4
      },
      "oscillator3": {
        "waveform": "pulse2",
        "frequency": -4,
        "range": "16",
        "enabled": true,
        "volume": 3
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": true,
      "lfoRate": 0.2,
      "lfoWaveform": "triangle",
      "modWheel": 10
    },
    "mainVolume": 5,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 8,
        "tone": 4
      }
    }
  },
  {
    "id": "classic-minimoog-lead",
    "name": "Classic Minimoog Lead",
    "description": "Authentic Minimoog lead with sawtooth layers and classic filter contour",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 2.9,
      "modMix": 0,
      "osc3FilterEgSwitch": false,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": true
    },
    "filter": {
      "filterCutoff": 0.15,
      "filterEmphasis": 8.04,
      "filterContourAmount": 6.38,
      "filterAttack": 1,
      "filterDecay": 3,
      "filterSustain": 4,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0,
      "loudnessDecay": 0,
      "loudnessSustain": 10
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 9.5
      },
      "oscillator2": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "4",
        "enabled": true,
        "volume": 5.5
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 6
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0.001
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 3.5,
      "lfoWaveform": "triangle",
      "modWheel": 0
    },
    "mainVolume": 5,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 5
      }
    }
  },
  {
    "id": "taurus-bass",
    "name": "Taurus Bass",
    "description": "Deep, resonant Taurus pedal bass with sawtooth and pulse layers",
    "category": "Bass",
    "controllers": {
      "tune": 0,
      "glideTime": 0,
      "modMix": 2,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 2.8,
      "filterEmphasis": 7.5,
      "filterContourAmount": 8.5,
      "filterAttack": 0.05,
      "filterDecay": 4.5,
      "filterSustain": 6.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.05,
      "loudnessDecay": 4,
      "loudnessSustain": 8.5
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 8
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 6
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": false,
      "decaySwitchOn": false,
      "lfoRate": 2.5,
      "lfoWaveform": "triangle",
      "modWheel": 35
    },
    "mainVolume": 7,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 2
      }
    }
  },
  {
    "id": "analog-lead",
    "name": "Analog Lead",
    "description": "Warm analog lead with vintage character and rich modulation",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 2.8,
      "modMix": 3,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 2.8,
      "filterEmphasis": 6.8,
      "filterContourAmount": 7.5,
      "filterAttack": 0.15,
      "filterDecay": 2.8,
      "filterSustain": 6,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 0.15,
      "loudnessDecay": 2.8,
      "loudnessSustain": 7.5
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse2",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "8",
        "enabled": true,
        "volume": 6.5
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 5.08,
      "lfoWaveform": "triangle",
      "modWheel": 87
    },
    "mainVolume": 5,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 5
      }
    }
  },
  {
    "id": "unison-lead",
    "name": "Unison Lead",
    "description": "Ultra-thick unison lead with micro-detuning for massive width",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 2,
      "modMix": 5.5,
      "osc3FilterEgSwitch": false,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.2,
      "filterEmphasis": 5.5,
      "filterContourAmount": 7.8,
      "filterAttack": 0.12,
      "filterDecay": 2.2,
      "filterSustain": 6.8,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 0.12,
      "loudnessDecay": 2.2,
      "loudnessSustain": 8.2
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "sawtooth",
        "frequency": 0.5,
        "range": "8",
        "enabled": true,
        "volume": 9.8
      },
      "oscillator3": {
        "waveform": "sawtooth",
        "frequency": -0.3,
        "range": "8",
        "enabled": true,
        "volume": 9.5
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 4.8,
      "lfoWaveform": "triangle",
      "modWheel": 55
    },
    "mainVolume": 7,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 6
      }
    }
  },
  {
    "id": "thick-bass",
    "name": "Thick Bass",
    "description": "Thick, harmonically rich bass with sawtooth and pulse layers",
    "category": "Bass",
    "controllers": {
      "tune": 0,
      "glideTime": 1.64,
      "modMix": 1.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.87,
      "filterEmphasis": 2.56,
      "filterContourAmount": 7.23,
      "filterAttack": 0.01,
      "filterDecay": 0.8,
      "filterSustain": 3.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 1.2,
      "loudnessSustain": 6
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 4.5,
      "lfoWaveform": "triangle",
      "modWheel": 20
    },
    "mainVolume": 6.5,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 2,
        "tone": 2
      }
    }
  },
  {
    "id": "funk-bass",
    "name": "Funk Bass",
    "description": "Punchy funk bass with tight attack and keyboard tracking",
    "category": "Bass",
    "controllers": {
      "tune": 0,
      "glideTime": 1.64,
      "modMix": 1.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": true
    },
    "filter": {
      "filterCutoff": -1.58,
      "filterEmphasis": 7.68,
      "filterContourAmount": 7.23,
      "filterAttack": 0.01,
      "filterDecay": 0.8,
      "filterSustain": 3.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 1.2,
      "loudnessSustain": 6
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 4.5,
      "lfoWaveform": "triangle",
      "modWheel": 20
    },
    "mainVolume": 6.5,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": false
      }
    }
  },
  {
    "id": "easy-pad",
    "name": "Easy Pad",
    "description": "Warm pad with triangle waves and gentle modulation",
    "category": "Pad",
    "controllers": {
      "tune": 0,
      "glideTime": 4.5,
      "modMix": 1.8,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.2,
      "filterEmphasis": 1.5,
      "filterContourAmount": 3.8,
      "filterAttack": 1.2,
      "filterDecay": 4.2,
      "filterSustain": 8.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 1,
      "loudnessDecay": 4.5,
      "loudnessSustain": 8.8
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 7
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "4",
        "enabled": true,
        "volume": 5
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "2",
        "enabled": true,
        "volume": 3
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 1.8,
      "lfoWaveform": "triangle",
      "modWheel": 15
    },
    "mainVolume": 6,
    "effects": {
      "reverb": {
        "enabled": true,
        "mix": 7,
        "tone": 5
      }
    }
  },
  {
    "id": "analog-bass",
    "name": "Analog Bass",
    "description": "Deep, warm analog bass with rich harmonics",
    "category": "Bass",
    "controllers": {
      "tune": 0,
      "glideTime": 1.5,
      "modMix": 1.8,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.8,
      "filterEmphasis": 4.8,
      "filterContourAmount": 6.2,
      "filterAttack": 0.01,
      "filterDecay": 0.7,
      "filterSustain": 7.8,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 0.9,
      "loudnessSustain": 8.2
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 7
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "16",
        "enabled": true,
        "volume": 5
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 2.2,
      "lfoWaveform": "triangle",
      "modWheel": 20
    },
    "mainVolume": 7,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": false
      }
    }
  },
  {
    "id": "vintage-lead",
    "name": "Vintage Lead",
    "description": "Classic vintage lead with warm, rounded character",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 2.2,
      "modMix": 3.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.5,
      "filterEmphasis": 2.2,
      "filterContourAmount": 6.8,
      "filterAttack": 0.05,
      "filterDecay": 1.8,
      "filterSustain": 6.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.05,
      "loudnessDecay": 2,
      "loudnessSustain": 6.8
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 9
      },
      "oscillator2": {
        "waveform": "pulse2",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 7
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "8",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 4.8,
      "lfoWaveform": "triangle",
      "modWheel": 15
    },
    "mainVolume": 6.8,
    "effects": {
      "reverb": {
        "enabled": true,
        "mix": 3,
        "tone": 5
      }
    }
  },
  {
    "id": "percussive-bass",
    "name": "Percussive Bass",
    "description": "Tight, percussive bass with quick attack and decay",
    "category": "Bass",
    "controllers": {
      "tune": 0,
      "glideTime": 0.8,
      "modMix": 1.2,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.2,
      "filterEmphasis": 5.2,
      "filterContourAmount": 7.8,
      "filterAttack": 0.01,
      "filterDecay": 0.3,
      "filterSustain": 2.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 0.4,
      "loudnessSustain": 3.8
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "16",
        "enabled": true,
        "volume": 3
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 1.8,
      "lfoWaveform": "triangle",
      "modWheel": 15
    },
    "mainVolume": 7.5,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": false
      }
    }
  },
  {
    "id": "lucky-man",
    "name": "Lucky Man",
    "description": "Keith Emerson's iconic Minimoog lead from 'Lucky Man'",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 2,
      "modMix": 4.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.2,
      "filterEmphasis": 3.5,
      "filterContourAmount": 7.8,
      "filterAttack": 0.01,
      "filterDecay": 1.8,
      "filterSustain": 6.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 2,
      "loudnessSustain": 7
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8.5
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 6
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 5.5,
      "lfoWaveform": "triangle",
      "modWheel": 0
    },
    "mainVolume": 7.5,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 6
      }
    }
  },
  {
    "id": "watery-lead",
    "name": "Watery Lead",
    "description": "Key tracked lead with sawtooth blend and expressive filter modulation",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 2.7,
      "modMix": 0,
      "osc3FilterEgSwitch": false,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": false,
      "osc3Control": false,
      "keyboardControl1": true,
      "keyboardControl2": true
    },
    "filter": {
      "filterCutoff": 1.27,
      "filterEmphasis": 8.6,
      "filterContourAmount": 6.59,
      "filterAttack": 4,
      "filterDecay": 3,
      "filterSustain": 8,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 0,
      "loudnessDecay": 4,
      "loudnessSustain": 10
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 9.5
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "2",
        "enabled": true,
        "volume": 7.16
      },
      "oscillator3": {
        "waveform": "rev_saw",
        "frequency": -1.79,
        "range": "8",
        "enabled": true,
        "volume": 7.37
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": false,
      "decaySwitchOn": false,
      "lfoRate": 5.77,
      "lfoWaveform": "triangle",
      "modWheel": 45
    },
    "mainVolume": 6.5
  },
  {
    "id": "vintage-minimoog-pad",
    "name": "Vintage Minimoog Pad",
    "description": "Classic Minimoog pad sound from 70s progressive rock",
    "category": "Pad",
    "controllers": {
      "tune": 0,
      "glideTime": 4.8,
      "modMix": 2.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 2.8,
      "filterEmphasis": 2.2,
      "filterContourAmount": 4.5,
      "filterAttack": 2.2,
      "filterDecay": 6.8,
      "filterSustain": 8.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 1.8,
      "loudnessDecay": 6.5,
      "loudnessSustain": 9
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": -7,
        "range": "8",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "4",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 1.2,
      "lfoWaveform": "triangle",
      "modWheel": 18
    },
    "mainVolume": 6,
    "effects": {
      "reverb": {
        "enabled": true,
        "mix": 7,
        "tone": 4
      }
    }
  },
  {
    "id": "authentic-minimoog-bass",
    "name": "Authentic Minimoog Bass",
    "description": "True Minimoog bass sound as heard on classic records",
    "category": "Bass",
    "controllers": {
      "tune": 0,
      "glideTime": 1.2,
      "modMix": 2.2,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 2.2,
      "filterEmphasis": 4.5,
      "filterContourAmount": 6.8,
      "filterAttack": 0.01,
      "filterDecay": 0.9,
      "filterSustain": 7.2,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 1.1,
      "loudnessSustain": 7.8
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "16",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "16",
        "enabled": true,
        "volume": 7
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 4.5
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 2.8,
      "lfoWaveform": "triangle",
      "modWheel": 22
    },
    "mainVolume": 7.2,
    "effects": {
      "delay": {
        "enabled": false
      },
      "reverb": {
        "enabled": false
      }
    }
  },
  {
    "id": "progressive-rock-lead",
    "name": "Progressive Rock Lead",
    "description": "Progressive rock lead with sawtooth blend and expressive filter modulation",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 2.2,
      "modMix": 5.8,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.2,
      "filterEmphasis": 5.2,
      "filterContourAmount": 7.8,
      "filterAttack": 0.02,
      "filterDecay": 1.8,
      "filterSustain": 6,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.02,
      "loudnessDecay": 2.2,
      "loudnessSustain": 6.8
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse2",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8.5
      },
      "oscillator3": {
        "waveform": "sawtooth",
        "frequency": -12,
        "range": "8",
        "enabled": true,
        "volume": 6.5
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 5.5,
      "lfoWaveform": "triangle",
      "modWheel": 40
    },
    "mainVolume": 7,
    "effects": {
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 7
      }
    }
  },
  {
    "id": "space-echo",
    "name": "Space Echo",
    "description": "Classic tape echo lead with sawtooth blend and warm delay",
    "category": "Lead",
    "controllers": {
      "tune": 0,
      "glideTime": 2.5,
      "modMix": 4.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.2,
      "filterEmphasis": 4.8,
      "filterContourAmount": 7.2,
      "filterAttack": 0.02,
      "filterDecay": 1.5,
      "filterSustain": 6.5,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.02,
      "loudnessDecay": 2,
      "loudnessSustain": 7
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "8",
        "enabled": true,
        "volume": 5
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 4.2,
      "lfoWaveform": "triangle",
      "modWheel": 35
    },
    "mainVolume": 6.5,
    "effects": {
      "delay": {
        "enabled": true,
        "mix": 6,
        "time": 5,
        "feedback": 5
      },
      "reverb": {
        "enabled": true,
        "mix": 3,
        "tone": 6
      }
    }
  },
  {
    "id": "cathedral-pad",
    "name": "Cathedral Pad",
    "description": "Massive cathedral-like pad with long reverb tail",
    "category": "Pad",
    "controllers": {
      "tune": 0,
      "glideTime": 3.5,
      "modMix": 2,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 2.5,
      "filterEmphasis": 1.5,
      "filterContourAmount": 3,
      "filterAttack": 4,
      "filterDecay": 9.5,
      "filterSustain": 9.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 3,
      "loudnessDecay": 9,
      "loudnessSustain": 9.5
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 7
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": -7,
        "range": "4",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "2",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": true,
      "lfoRate": 0.5,
      "lfoWaveform": "triangle",
      "modWheel": 15
    },
    "mainVolume": 5.5,
    "effects": {
      "reverb": {
        "enabled": true,
        "mix": 9,
        "tone": 2
      }
    }
  },
  {
    "id": "dub-bass",
    "name": "Dub Bass",
    "description": "Deep dub bass with sawtooth layers and warm echo delay",
    "category": "Bass",
    "controllers": {
      "tune": 0,
      "glideTime": 0.5,
      "modMix": 1.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.8,
      "filterEmphasis": 5.5,
      "filterContourAmount": 7.5,
      "filterAttack": 0.01,
      "filterDecay": 0.8,
      "filterSustain": 7,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 1,
      "loudnessSustain": 8
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 7
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "16",
        "enabled": true,
        "volume": 5
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": false,
      "lfoRate": 2.5,
      "lfoWaveform": "triangle",
      "modWheel": 25
    },
    "mainVolume": 7,
    "effects": {
      "delay": {
        "enabled": true,
        "mix": 4,
        "time": 5,
        "feedback": 4
      },
      "reverb": {
        "enabled": true,
        "mix": 4,
        "tone": 3
      }
    }
  },
  {
    "id": "alien-landscape",
    "name": "Alien Landscape",
    "description": "Otherworldly texture with slow-evolving modulation and noise",
    "category": "Experimental",
    "controllers": {
      "tune": 0,
      "glideTime": 8.5,
      "modMix": 3.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.8,
      "filterEmphasis": 2.5,
      "filterContourAmount": 4.2,
      "filterAttack": 6.5,
      "filterDecay": 9.5,
      "filterSustain": 9.8,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 4.5,
      "loudnessDecay": 9,
      "loudnessSustain": 9.5
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 6
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 7,
        "range": "4",
        "enabled": true,
        "volume": 4
      },
      "oscillator3": {
        "waveform": "sawtooth",
        "frequency": -5,
        "range": "2",
        "enabled": true,
        "volume": 3
      },
      "mixer": {
        "noise": {
          "enabled": true,
          "volume": 3,
          "noiseType": "pink"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": true,
      "lfoRate": 0.3,
      "lfoWaveform": "triangle",
      "modWheel": 20
    },
    "mainVolume": 4.5,
    "effects": {
      "volume": 8,
      "reverb": {
        "enabled": true,
        "mix": 9,
        "tone": 2
      },
      "delay": {
        "enabled": true,
        "mix": 4,
        "time": 6,
        "feedback": 5
      }
    }
  },
  {
    "id": "glass-harmonica",
    "name": "Glass Harmonica",
    "description": "Ethereal glass harmonica with pure sine-like tones and long sustain",
    "category": "Experimental",
    "controllers": {
      "tune": 0,
      "glideTime": 0.5,
      "modMix": 1,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.8,
      "filterEmphasis": 1.2,
      "filterContourAmount": 2.8,
      "filterAttack": 2.5,
      "filterDecay": 8.5,
      "filterSustain": 9.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 1.8,
      "loudnessDecay": 8.8,
      "loudnessSustain": 9.8
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 12,
        "range": "4",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 12,
        "range": "2",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": true,
      "lfoRate": 0.8,
      "lfoWaveform": "triangle",
      "modWheel": 15
    },
    "mainVolume": 5.5,
    "effects": {
      "volume": 6,
      "reverb": {
        "enabled": true,
        "mix": 8,
        "tone": 3
      }
    }
  },
  {
    "id": "wind-chimes",
    "name": "Wind Chimes",
    "description": "Delicate wind chimes with random-like modulation and bright decay",
    "category": "Experimental",
    "controllers": {
      "tune": 0,
      "glideTime": 0.2,
      "modMix": 2,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 4,
      "filterEmphasis": 6.8,
      "filterContourAmount": 8.5,
      "filterAttack": 0.01,
      "filterDecay": 1.5,
      "filterSustain": 0,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 2,
      "loudnessSustain": 0
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 7
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 7,
        "range": "4",
        "enabled": true,
        "volume": 5
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 12,
        "range": "2",
        "enabled": true,
        "volume": 3
      },
      "mixer": {
        "noise": {
          "enabled": true,
          "volume": 2,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": false,
      "decaySwitchOn": false,
      "lfoRate": 8.5,
      "lfoWaveform": "square",
      "modWheel": 60
    },
    "mainVolume": 5,
    "effects": {
      "volume": 4,
      "delay": {
        "enabled": true,
        "mix": 6,
        "time": 3,
        "feedback": 4
      }
    }
  },
  {
    "id": "submarine-sonar",
    "name": "Submarine Sonar",
    "description": "Deep underwater sonar ping with long delay and reverb",
    "category": "Experimental",
    "controllers": {
      "tune": 0,
      "glideTime": 0.1,
      "modMix": 0,
      "osc3FilterEgSwitch": false,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 2.8,
      "filterEmphasis": 7.5,
      "filterContourAmount": 8.8,
      "filterAttack": 0.01,
      "filterDecay": 0.5,
      "filterSustain": 0,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 0.8,
      "loudnessSustain": 0
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 8
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 6
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": false,
      "decaySwitchOn": false,
      "lfoRate": 0,
      "lfoWaveform": "triangle",
      "modWheel": 0
    },
    "mainVolume": 6,
    "effects": {
      "volume": 7,
      "delay": {
        "enabled": true,
        "mix": 5,
        "time": 6,
        "feedback": 6
      },
      "reverb": {
        "enabled": true,
        "mix": 8,
        "tone": 2
      }
    }
  },
  {
    "id": "crystal-bells",
    "name": "Crystal Bells",
    "description": "Bright crystalline bells with shimmer and sparkle",
    "category": "Experimental",
    "controllers": {
      "tune": 0,
      "glideTime": 0.3,
      "modMix": 1.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 4,
      "filterEmphasis": 7.2,
      "filterContourAmount": 8.8,
      "filterAttack": 0.01,
      "filterDecay": 1.8,
      "filterSustain": 0,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 2.2,
      "loudnessSustain": 0
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": 12,
        "range": "4",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": 12,
        "range": "2",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": false,
      "decaySwitchOn": false,
      "lfoRate": 6.5,
      "lfoWaveform": "triangle",
      "modWheel": 45
    },
    "mainVolume": 5.5,
    "effects": {
      "volume": 5,
      "delay": {
        "enabled": true,
        "mix": 7,
        "time": 1.5,
        "feedback": 3
      },
      "reverb": {
        "enabled": true,
        "mix": 6,
        "tone": 7
      }
    }
  },
  {
    "id": "thunder-storm",
    "name": "Thunder Storm",
    "description": "Atmospheric thunder with noise and slow filter sweeps",
    "category": "Experimental",
    "controllers": {
      "tune": 0,
      "glideTime": 6,
      "modMix": 2.5,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.5,
      "filterEmphasis": 3.8,
      "filterContourAmount": 6.5,
      "filterAttack": 4.5,
      "filterDecay": 9,
      "filterSustain": 8.5,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 3.5,
      "loudnessDecay": 8.5,
      "loudnessSustain": 8.8
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "32",
        "enabled": true,
        "volume": 5
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "16",
        "enabled": true,
        "volume": 3
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "8",
        "enabled": true,
        "volume": 2
      },
      "mixer": {
        "noise": {
          "enabled": true,
          "volume": 6,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": true,
      "lfoRate": 0.5,
      "lfoWaveform": "triangle",
      "modWheel": 25
    },
    "mainVolume": 4.5,
    "effects": {
      "volume": 8,
      "reverb": {
        "enabled": true,
        "mix": 9,
        "tone": 2
      },
      "delay": {
        "enabled": true,
        "mix": 5,
        "time": 6,
        "feedback": 6
      }
    }
  },
  {
    "id": "digital-rain",
    "name": "Digital Rain",
    "description": "Matrix-style digital rain with staccato pulses and reverb",
    "category": "Experimental",
    "controllers": {
      "tune": 0,
      "glideTime": 0.1,
      "modMix": 0,
      "osc3FilterEgSwitch": false,
      "noiseLfoSwitch": false,
      "oscillatorModulationOn": false,
      "osc3Control": true,
      "keyboardControl1": true,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 3.5,
      "filterEmphasis": 8.8,
      "filterContourAmount": 9.5,
      "filterAttack": 0.01,
      "filterDecay": 0.2,
      "filterSustain": 0,
      "filterModulationOn": false
    },
    "loudness": {
      "loudnessAttack": 0.01,
      "loudnessDecay": 0.3,
      "loudnessSustain": 0
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "pulse1",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 10
      },
      "oscillator2": {
        "waveform": "pulse2",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator3": {
        "waveform": "sawtooth",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 6
      },
      "mixer": {
        "noise": {
          "enabled": false,
          "volume": 0,
          "noiseType": "white"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": false,
      "decaySwitchOn": false,
      "lfoRate": 0,
      "lfoWaveform": "triangle",
      "modWheel": 0
    },
    "mainVolume": 6,
    "effects": {
      "volume": 6,
      "delay": {
        "enabled": true,
        "mix": 6,
        "time": 3,
        "feedback": 4
      },
      "reverb": {
        "enabled": true,
        "mix": 7,
        "tone": 8
      }
    }
  },
  {
    "id": "cosmic-drone",
    "name": "Cosmic Drone",
    "description": "Deep space drone with evolving harmonics and infinite sustain",
    "category": "Experimental",
    "controllers": {
      "tune": 0,
      "glideTime": 9,
      "modMix": 4,
      "osc3FilterEgSwitch": true,
      "noiseLfoSwitch": true,
      "oscillatorModulationOn": true,
      "osc3Control": true,
      "keyboardControl1": false,
      "keyboardControl2": false
    },
    "filter": {
      "filterCutoff": 1.2,
      "filterEmphasis": 2,
      "filterContourAmount": 3.5,
      "filterAttack": 8,
      "filterDecay": 9.8,
      "filterSustain": 10,
      "filterModulationOn": true
    },
    "loudness": {
      "loudnessAttack": 6,
      "loudnessDecay": 9.5,
      "loudnessSustain": 10
    },
    "oscillators": {
      "oscillator1": {
        "waveform": "triangle",
        "frequency": 0,
        "range": "8",
        "enabled": true,
        "volume": 8
      },
      "oscillator2": {
        "waveform": "triangle",
        "frequency": -7,
        "range": "4",
        "enabled": true,
        "volume": 6
      },
      "oscillator3": {
        "waveform": "triangle",
        "frequency": -12,
        "range": "2",
        "enabled": true,
        "volume": 4
      },
      "mixer": {
        "noise": {
          "enabled": true,
          "volume": 2,
          "noiseType": "pink"
        },
        "external": {
          "enabled": false,
          "volume": 0
        }
      }
    },
    "sidePanel": {
      "glideOn": true,
      "decaySwitchOn": true,
      "lfoRate": 0.2,
      "lfoWaveform": "triangle",
      "modWheel": 15
    },
    "mainVolume": 4,
    "effects": {
      "volume": 8,
      "reverb": {
        "enabled": true,
        "mix": 9,
        "tone": 2
      },
      "delay": {
        "enabled": true,
        "mix": 6,
        "time": 9,
        "feedback": 7
      }
    }
  }
];

export const newSynthEngine = function(args) {
  return function() {
    return {
      audioContext: args.audioContext || null,
      posixOffset: 0
    };
  };
};

export const initializeWebAudio = function(synth) {
  return function() {
    if (!synth.audioContext) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        synth.audioContext = new AudioContext();
      }
    }
    if (synth.audioContext) {
      synth.posixOffset = (Date.now() / 1000) - synth.audioContext.currentTime;
    }
  };
};

// Waveform caches per AudioContext
const waveCache = new WeakMap();

function getWaveCache(ctx) {
  let c = waveCache.get(ctx);
  if (!c) {
    c = {};
    waveCache.set(ctx, c);
  }
  return c;
}

function createPulseWave(audioContext, dutyCycle) {
  const n = 1024;
  const real = new Float32Array(n);
  const imag = new Float32Array(n);
  for (let i = 1; i < n; i++) {
    const theta = Math.PI * i * dutyCycle;
    let harmonic = (2 / (i * Math.PI)) * Math.sin(theta);
    if (i === 2) harmonic *= 1.35;
    if (i === 3) harmonic *= 1.45;
    if (i === 5) harmonic *= 1.3;
    if (i === 7) harmonic *= 1.25;
    if (i % 2 === 0 && i <= 24) {
      harmonic += (0.12 / Math.sqrt(i)) * Math.sin(theta * 0.5);
    }
    real[i] = harmonic;
    imag[i] = 0;
  }
  return audioContext.createPeriodicWave(real, imag);
}

function createTriangleSawtoothWave(audioContext) {
  const n = 512;
  const real = new Float32Array(n);
  const imag = new Float32Array(n);
  for (let i = 1; i < n; i++) {
    const triangle = (i % 2 === 1) ? (8 / (Math.PI * Math.PI)) * (1 / (i * i)) * ((i % 4 === 1) ? 1 : -1) : 0;
    const saw = (2 / (i * Math.PI)) * ((i % 2 === 0) ? 0 : 1);
    let harmonic = 0.3 * triangle + 0.7 * saw;
    if (i === 2) harmonic *= 1.3;
    if (i === 3) harmonic *= 1.4;
    if (i === 5) harmonic *= 1.25;
    real[i] = harmonic;
    imag[i] = 0;
  }
  return audioContext.createPeriodicWave(real, imag);
}

function getCustomWave(ctx, type) {
  const cache = getWaveCache(ctx);
  if (type === 'pulse2') {
    if (!cache.pulse2) cache.pulse2 = createPulseWave(ctx, 0.25);
    return cache.pulse2;
  }
  if (type === 'pulse3') {
    if (!cache.pulse3) cache.pulse3 = createPulseWave(ctx, 0.10);
    return cache.pulse3;
  }
  if (type === 'tri_saw') {
    if (!cache.tri_saw) cache.tri_saw = createTriangleSawtoothWave(ctx);
    return cache.tri_saw;
  }
  return null;
}

// Noise buffer cache per AudioContext
const noiseCache = new WeakMap();

function getNoiseBuffer(ctx, type) {
  let c = noiseCache.get(ctx);
  if (!c) {
    c = {};
    noiseCache.set(ctx, c);
  }
  if (c[type]) return c[type];

  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);

  if (type === 'pink') {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  } else {
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.3;
    }
  }

  c[type] = buffer;
  return buffer;
}

// Knob & Parameter Mapping helpers
function mapCutoff(val) {
  const clampedVal = Math.max(-5, Math.min(5, val !== undefined ? val : 2.5));
  const norm = (clampedVal + 5) / 10;
  const curved = Math.pow(norm, 0.6);
  return Math.max(10, Math.min(22000, 10 * Math.exp(curved * Math.log(32000 / 10))));
}

function mapResonance(val) {
  const clampedVal = Math.max(0, Math.min(10, val !== undefined ? val : 0));
  const norm = clampedVal / 10;
  if (norm < 0.5) return norm * 0.6;
  if (norm < 0.7) return 0.3 + Math.pow((norm - 0.5) / 0.2, 1.1) * 0.3;
  if (norm < 0.85) return 0.6 + Math.pow((norm - 0.7) / 0.15, 0.8) * 0.25;
  return 0.85 + Math.pow((norm - 0.85) / 0.15, 0.4) * 0.15;
}

function mapContourAmount(val) {
  const clampedVal = Math.max(0, Math.min(10, val !== undefined ? val : 0));
  return Math.pow(clampedVal / 10, 0.5) * 40;
}

function mapEnvelopeTime(val) {
  const norm = Math.max(0, Math.min(10, val !== undefined ? val : 0.5)) / 10;
  return 0.005 * Math.exp(norm * Math.log(12.0 / 0.005));
}

const rangeToMultiplier = {
  "32": 0.25,
  "16": 0.5,
  "8": 1.0,
  "4": 2.0,
  "2": 4.0,
  "lo": 0.25
};

export const playSynth = function(synth) {
  return function(msg) {
    return function() {
      if (synth.onPlay) {
        try { synth.onPlay(msg); } catch (e) { console.error(e); }
      }
      if (!synth.audioContext) return;
      const ctx = synth.audioContext;

      let playTime = msg.whenPosix - synth.posixOffset;
      if (playTime < ctx.currentTime) {
        playTime = ctx.currentTime;
      }

      // Master bus with Limiter / Compressor
      if (!synth.masterGain) {
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-1.0, ctx.currentTime);
        comp.knee.setValueAtTime(3.0, ctx.currentTime);
        comp.ratio.setValueAtTime(20.0, ctx.currentTime);
        comp.attack.setValueAtTime(0.001, ctx.currentTime);
        comp.release.setValueAtTime(0.05, ctx.currentTime);

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.35, ctx.currentTime);

        masterGain.connect(comp);
        comp.connect(ctx.destination);

        synth.masterGain = masterGain;
        synth.masterCompressor = comp;
        synth.voices = new Map();
      }

      // Voice allocation by loopId
      const voiceId = msg.loopId !== undefined ? msg.loopId : 0;
      if (synth.voices) {
        const prevVoice = synth.voices.get(voiceId);
        if (prevVoice && prevVoice.vcaGain) {
          try {
            const fadeTime = 0.015;
            prevVoice.vcaGain.gain.cancelScheduledValues(playTime);
            prevVoice.vcaGain.gain.setValueAtTime(prevVoice.vcaGain.gain.value, playTime);
            prevVoice.vcaGain.gain.linearRampToValueAtTime(0.0001, playTime + fadeTime);
            if (prevVoice.nodesToStop) {
              prevVoice.nodesToStop.forEach(n => {
                try { n.stop(playTime + fadeTime + 0.005); } catch (e) {}
              });
            }
          } catch (e) {}
        }
      }

      // Select Minimoog Preset
      const presetIdx = (typeof msg.preset === 'number' && !isNaN(msg.preset))
        ? Math.max(0, Math.floor(msg.preset)) % minimoogPresets.length
        : 0;
      const preset = minimoogPresets[presetIdx] || minimoogPresets[0];

      // MIDI note to frequency
      const noteNum = (typeof msg.note === 'number' && !isNaN(msg.note) && msg.note > 0) ? msg.note : 60;
      const baseFreq = 440 * Math.pow(2, (noteNum - 69) / 12);

      const nodesToStop = [];
      const oscNodes = [];

      // Mixer summing bus for all 3 oscillators + noise
      const mixerGain = ctx.createGain();
      mixerGain.gain.setValueAtTime(1.0, playTime);

      // Helper to instantiate an oscillator
      function setupOsc(oscConfig) {
        if (!oscConfig || oscConfig.enabled === false) return;
        const oscVol = (typeof oscConfig.volume === 'number' ? oscConfig.volume : 8) / 10;
        if (oscVol <= 0.001) return;

        const rangeMult = rangeToMultiplier[oscConfig.range] || 1.0;
        const detuneSemis = (typeof oscConfig.frequency === 'number') ? oscConfig.frequency : 0;
        const freq = Math.max(10, Math.min(22000, baseFreq * rangeMult * Math.pow(2, detuneSemis / 12)));

        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(oscVol, playTime);

        const wf = oscConfig.waveform || 'sawtooth';
        if (wf === 'sawtooth' || wf === 'triangle' || wf === 'square') {
          osc.type = wf;
        } else if (wf === 'pulse1') {
          osc.type = 'square';
        } else {
          const custom = getCustomWave(ctx, wf);
          if (custom) {
            osc.setPeriodicWave(custom);
          } else {
            osc.type = 'sawtooth';
          }
        }

        osc.frequency.setValueAtTime(freq, playTime);
        osc.connect(oscGain);
        oscGain.connect(mixerGain);

        oscNodes.push(osc);
        nodesToStop.push(osc);
      }

      // Configure Oscillators 1, 2, 3
      if (preset.oscillators) {
        setupOsc(preset.oscillators.oscillator1);
        setupOsc(preset.oscillators.oscillator2);
        setupOsc(preset.oscillators.oscillator3);

        // Noise Generator
        const noiseCfg = preset.oscillators.mixer?.noise;
        if (noiseCfg && noiseCfg.enabled && noiseCfg.volume > 0) {
          const nVol = (noiseCfg.volume / 10) * 0.25;
          const noiseSrc = ctx.createBufferSource();
          noiseSrc.buffer = getNoiseBuffer(ctx, noiseCfg.noiseType || 'white');
          noiseSrc.loop = true;
          const noiseGain = ctx.createGain();
          noiseGain.gain.setValueAtTime(nVol, playTime);
          noiseSrc.connect(noiseGain);
          noiseGain.connect(mixerGain);
          nodesToStop.push(noiseSrc);
        }
      }

      // If no oscillators enabled, provide default fallback
      if (oscNodes.length === 0) {
        const fallbackOsc = ctx.createOscillator();
        fallbackOsc.type = 'sawtooth';
        fallbackOsc.frequency.setValueAtTime(baseFreq, playTime);
        fallbackOsc.connect(mixerGain);
        oscNodes.push(fallbackOsc);
        nodesToStop.push(fallbackOsc);
      }

      // 4-Pole (24dB/oct) Moog Ladder Filter using 2 cascaded lowpass filters
      const filter1 = ctx.createBiquadFilter();
      const filter2 = ctx.createBiquadFilter();
      filter1.type = 'lowpass';
      filter2.type = 'lowpass';

      let baseCutoff = mapCutoff(preset.filter?.filterCutoff);
      // Keyboard tracking
      const kb1 = !!preset.controllers?.keyboardControl1;
      const kb2 = !!preset.controllers?.keyboardControl2;
      const tracking = (kb1 ? 0.33 : 0) + (kb2 ? 0.67 : 0);
      if (tracking > 0) {
        const octOffset = (noteNum - 60) / 12;
        baseCutoff = Math.max(10, Math.min(22000, baseCutoff * Math.pow(2, octOffset * tracking)));
      }

      const contour = mapContourAmount(preset.filter?.filterContourAmount);
      const peakCutoff = Math.max(10, Math.min(22000, baseCutoff * (1 + contour / 8)));
      const fSusNorm = Math.max(0.01, Math.min(1.0, (preset.filter?.filterSustain ?? 5) / 10));
      const susCutoff = Math.max(10, Math.min(22000, baseCutoff + (peakCutoff - baseCutoff) * fSusNorm));

      const duration = (typeof msg.duration === 'number' && !isNaN(msg.duration) && msg.duration > 0) ? msg.duration : 0.5;
      const decayOn = !!preset.sidePanel?.decaySwitchOn;
      const releaseTime = decayOn ? Math.min(0.6, vcaDecay) : 0.05;
      const noteEndTime = playTime + duration;

      const fAttack = Math.max(0.005, mapEnvelopeTime(preset.filter?.filterAttack));
      const fDecay = Math.max(0.02, mapEnvelopeTime(preset.filter?.filterDecay));
      const Q = 0.707 + mapResonance(preset.filter?.filterEmphasis) * 7.0;

      [filter1, filter2].forEach(f => {
        f.Q.setValueAtTime(Q, playTime);
        f.frequency.setValueAtTime(Math.max(10, baseCutoff), playTime);
        if (playTime + fAttack + fDecay < noteEndTime) {
          f.frequency.exponentialRampToValueAtTime(Math.max(10, peakCutoff), playTime + fAttack);
          f.frequency.exponentialRampToValueAtTime(Math.max(10, susCutoff), playTime + fAttack + fDecay);
          f.frequency.setValueAtTime(Math.max(10, susCutoff), noteEndTime);
          f.frequency.exponentialRampToValueAtTime(Math.max(10, baseCutoff), noteEndTime + releaseTime);
        } else if (playTime + fAttack < noteEndTime) {
          f.frequency.exponentialRampToValueAtTime(Math.max(10, peakCutoff), playTime + fAttack);
          f.frequency.exponentialRampToValueAtTime(Math.max(10, susCutoff), noteEndTime);
          f.frequency.exponentialRampToValueAtTime(Math.max(10, baseCutoff), noteEndTime + releaseTime);
        } else {
          f.frequency.exponentialRampToValueAtTime(Math.max(10, peakCutoff), noteEndTime);
          f.frequency.exponentialRampToValueAtTime(Math.max(10, baseCutoff), noteEndTime + releaseTime);
        }
      });

      // VCA (Loudness Envelope)
      const vcaGain = ctx.createGain();
      const vcaAttack = Math.max(0.004, mapEnvelopeTime(preset.loudness?.loudnessAttack));
      const vcaDecay = Math.max(0.02, mapEnvelopeTime(preset.loudness?.loudnessDecay));
      const vcaSustain = Math.max(0.01, Math.min(1.0, (preset.loudness?.loudnessSustain ?? 8) / 10));

      const userGain = (typeof msg.gain === 'number' && !isNaN(msg.gain)) ? Math.max(0, Math.min(2.0, msg.gain)) : 0.8;
      const presetVol = (preset.mainVolume ?? 6) / 10;
      const peakVolume = userGain * presetVol * 0.35;
      const sustainVolume = peakVolume * vcaSustain;

      vcaGain.gain.setValueAtTime(0.0001, playTime);
      if (playTime + vcaAttack + vcaDecay < noteEndTime) {
        vcaGain.gain.linearRampToValueAtTime(Math.max(0.0001, peakVolume), playTime + vcaAttack);
        vcaGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustainVolume), playTime + vcaAttack + vcaDecay);
        vcaGain.gain.setValueAtTime(Math.max(0.0001, sustainVolume), noteEndTime);
        vcaGain.gain.linearRampToValueAtTime(0.0001, noteEndTime + releaseTime);
      } else if (playTime + vcaAttack < noteEndTime) {
        vcaGain.gain.linearRampToValueAtTime(Math.max(0.0001, peakVolume), playTime + vcaAttack);
        vcaGain.gain.linearRampToValueAtTime(Math.max(0.0001, sustainVolume), noteEndTime);
        vcaGain.gain.linearRampToValueAtTime(0.0001, noteEndTime + releaseTime);
      } else {
        vcaGain.gain.linearRampToValueAtTime(Math.max(0.0001, peakVolume), noteEndTime);
        vcaGain.gain.linearRampToValueAtTime(0.0001, noteEndTime + releaseTime);
      }

      // Stereo Panner
      let panner = null;
      if (ctx.createStereoPanner) {
        panner = ctx.createStereoPanner();
        const panValue = (typeof msg.pan === 'number' && !isNaN(msg.pan)) ? msg.pan : 0.5;
        const stereoPan = Math.max(-1.0, Math.min(1.0, (panValue - 0.5) * 2.0));
        panner.pan.setValueAtTime(stereoPan, playTime);
      }

      // Connect Voice Graph: Mixer -> Filter1 -> Filter2 -> VCA -> Panner -> Master
      mixerGain.connect(filter1);
      filter1.connect(filter2);
      filter2.connect(vcaGain);

      const voiceOutput = panner || synth.masterGain;
      if (panner) {
        vcaGain.connect(panner);
        panner.connect(synth.masterGain);
      } else {
        vcaGain.connect(synth.masterGain);
      }

      // Preset Delay Effect
      if (preset.effects?.delay?.enabled) {
        try {
          const dTime = Math.max(0.05, Math.min(0.8, (preset.effects.delay.time ?? 3) * 0.06));
          const dFb = Math.min(0.7, (preset.effects.delay.feedback ?? 4) * 0.08);
          const dMix = (preset.effects.delay.mix ?? 4) / 15;

          const delayNode = ctx.createDelay();
          delayNode.delayTime.setValueAtTime(dTime, playTime);
          const fbGain = ctx.createGain();
          fbGain.gain.setValueAtTime(dFb, playTime);
          const wetGain = ctx.createGain();
          wetGain.gain.setValueAtTime(dMix, playTime);

          vcaGain.connect(delayNode);
          delayNode.connect(fbGain);
          fbGain.connect(delayNode);
          delayNode.connect(wetGain);
          wetGain.connect(voiceOutput);
        } catch (e) {}
      }

      // LFO Modulation (Vibrato / Filter Wah)
      if (preset.controllers?.oscillatorModulationOn || preset.controllers?.filterModulationOn) {
        try {
          const lfoRate = Math.max(0.1, Math.min(20, preset.sidePanel?.lfoRate ?? 3.5));
          const modMix = (preset.controllers?.modMix ?? 3) / 10;
          const modWheel = (preset.sidePanel?.modWheel ?? 30) / 100;
          const depth = modMix * modWheel;
          if (depth > 0.01) {
            const lfo = ctx.createOscillator();
            lfo.type = preset.sidePanel?.lfoWaveform === 'square' ? 'square' : 'triangle';
            lfo.frequency.setValueAtTime(lfoRate, playTime);

            if (preset.controllers?.oscillatorModulationOn) {
              const lfoGain = ctx.createGain();
              lfoGain.gain.setValueAtTime(depth * 25, playTime);
              lfo.connect(lfoGain);
              oscNodes.forEach(o => lfoGain.connect(o.frequency));
            }
            if (preset.controllers?.filterModulationOn) {
              const lfoFilterGain = ctx.createGain();
              lfoFilterGain.gain.setValueAtTime(depth * 800, playTime);
              lfo.connect(lfoFilterGain);
              lfoFilterGain.connect(filter1.frequency);
              lfoFilterGain.connect(filter2.frequency);
            }

            lfo.start(playTime);
            lfo.stop(noteEndTime + releaseTime + 0.1);
          }
        } catch (e) {}
      }

      // Start all sound sources
      nodesToStop.forEach(n => {
        try {
          n.start(playTime);
          n.stop(noteEndTime + releaseTime + 0.02);
        } catch (e) {}
      });

      // Save voice state
      if (synth.voices) {
        synth.voices.set(voiceId, { vcaGain, nodesToStop, stopTime: noteEndTime + releaseTime });
      }
    };
  };
};
