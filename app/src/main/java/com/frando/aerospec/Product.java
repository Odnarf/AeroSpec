package com.frando.aerospec;

public class Product {
    private String name;
    private String brand;
    private String price;
    private boolean isCompatible;
    private int imageResId;

    public Product(String name, String brand, String price, boolean isCompatible, int imageResId) {
        this.name = name;
        this.brand = brand;
        this.price = price;
        this.isCompatible = isCompatible;
        this.imageResId = imageResId;
    }

    public String getName() { return name; }
    public String getBrand() { return brand; }
    public String getPrice() { return price; }
    public boolean isCompatible() { return isCompatible; }
    public int getImageResId() { return imageResId; }
}