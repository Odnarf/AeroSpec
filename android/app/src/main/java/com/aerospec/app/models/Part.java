package com.aerospec.app.models;

import java.util.List;

public class Part {
    public String id;
    public String name;
    public String brand;
    public String category;
    public String subCategory;
    public double price;
    public String imageUrl;
    public String sku;
    public String description;
    public List<String> specs;
    public String fitmentNote;
    public boolean isVerified;

    public Part(String id, String name, String brand, String category, String subCategory, double price, String imageUrl, String sku, String description, List<String> specs, String fitmentNote, boolean isVerified) {
        this.id = id;
        this.name = name;
        this.brand = brand;
        this.category = category;
        this.subCategory = subCategory;
        this.price = price;
        this.imageUrl = imageUrl;
        this.sku = sku;
        this.description = description;
        this.specs = specs;
        this.fitmentNote = fitmentNote;
        this.isVerified = isVerified;
    }
}
