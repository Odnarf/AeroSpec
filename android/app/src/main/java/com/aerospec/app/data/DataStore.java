package com.aerospec.app.data;

import com.aerospec.app.models.Part;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class DataStore {
    public static List<Part> getParts() {
        List<Part> parts = new ArrayList<>();
        
        parts.add(new Part(
            "akrapovic-exhaust",
            "Akrapovic Full System Exhaust",
            "Akrapovic",
            "Engine",
            "Exhaust",
            12400.0,
            "https://images.unsplash.com/photo-1609630875171-b1321337ee65?auto=format&fit=crop&q=80&w=400",
            "AKRA-V3-FULL",
            "High-performance full system exhaust with carbon fiber muffler and titanium header. Specifically tuned for Yamaha Aerox v3 to provide significant power gains and a deep, aggressive sound profile.",
            Arrays.asList("Material: Titanium & Carbon", "Weight: 2.1kg", "Power Gain: +1.5 HP", "Plug and Play"),
            "Includes oxygen sensor port. No ECU remapping required for stock setup, but recommended for full potential.",
            true
        ));

        parts.add(new Part(
            "uma-racing-cvt",
            "UMA Racing CVT Set",
            "UMA Racing",
            "Engine",
            "Transmission",
            4800.0,
            "https://images.unsplash.com/photo-1591438677099-7050f52921a0?auto=format&fit=crop&q=80&w=400",
            "UMA-V3-CVT",
            "Performance CVT update involving pulley, drive face, and roller weights. Improved acceleration and top-end speed.",
            Arrays.asList("Weight: 11g Rollers", "Teflon Coating", "CNC Machined Pulley"),
            "Compatible with standard V3 belt.",
            true
        ));
        
        // ... Addition of other parts would follow the same pattern
        
        return parts;
    }
}
