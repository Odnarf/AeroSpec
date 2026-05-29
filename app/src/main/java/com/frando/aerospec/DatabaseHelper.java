package com.frando.aerospec;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;

import java.util.ArrayList;
import java.util.List;

public class DatabaseHelper extends SQLiteOpenHelper {

    private static final String DATABASE_NAME = "aerospec.db";
    private static final int DATABASE_VERSION = 6;

    public static final String TABLE_PARTS = "parts";
    public static final String COLUMN_ID = "id";
    public static final String COLUMN_NAME = "name";
    public static final String COLUMN_BRAND = "brand";
    public static final String COLUMN_PRICE = "price";
    public static final String COLUMN_CATEGORY = "category";
    public static final String COLUMN_COMPATIBLE = "compatible";
    public static final String COLUMN_SKU = "sku";
    public static final String COLUMN_IMAGE = "image_name";

    private Context context;

    private static final String TABLE_CREATE =
            "CREATE TABLE " + TABLE_PARTS + " (" +
                    COLUMN_ID + " INTEGER PRIMARY KEY AUTOINCREMENT, " +
                    COLUMN_NAME + " TEXT, " +
                    COLUMN_BRAND + " TEXT, " +
                    COLUMN_PRICE + " TEXT, " +
                    COLUMN_CATEGORY + " TEXT, " +
                    COLUMN_COMPATIBLE + " INTEGER, " +
                    COLUMN_SKU + " TEXT, " +
                    COLUMN_IMAGE + " TEXT" +
                    ");";

    public DatabaseHelper(Context context) {
        super(context, DATABASE_NAME, null, DATABASE_VERSION);
        this.context = context;
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        db.execSQL(TABLE_CREATE);
        insertSampleData(db);
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        db.execSQL("DROP TABLE IF EXISTS " + TABLE_PARTS);
        onCreate(db);
    }

    private void insertSampleData(SQLiteDatabase db) {
        addPart(db, "Radiator Guard CNC", "Moxi", "₱1,200", "Body", 1, "RG-CNC-V3", "radiator_guard_cnc");
        addPart(db, "Carbon Radiator Guard", "Yamaha Genuine", "₱1,250", "Body", 1, "YAM-CRG-V3", "carbon_radiator_guard");
        addPart(db, "V3 Rear Fender", "MHR Custom", "₱850", "Body", 1, "MHR-RF-V3", "v3_rear_fender");
        addPart(db, "Winglet V3 Stealth", "Shark Power", "₱1,100", "Body", 1, "SP-WV3-S", "winglet_v3_stealth");
        addPart(db, "Panel Side Cover", "Yamaha Genuine", "₱2,400", "Body", 1, "YAM-PSC-V3", "panel_side_cover");

        addPart(db, "Engine Guard Slider", "Heng", "₱1,850", "Engine", 1, "EG-SL-V3", "engine_slider");
        addPart(db, "Oil Filter", "Yamaha", "₱450", "Engine", 1, "OFP-V3", "oil_filter_plate");
        addPart(db, "Spark Plug Iridium", "NGK", "₱650", "Engine", 1, "NGK-IR-V3", "spark_plug_iridium");
        addPart(db, "Engine Support", "Mutarru", "₱2,200", "Engine", 1, "MUT-ES-V3", "engine_bracket_v3");
        addPart(db, "Coolant Reservoir Cap", "Koso", "₱350", "Engine", 1, "KO-CRC-V3", "coolant_cap");

        addPart(db, "YSS G-Series Suspension", "YSS Thailand", "₱8,500", "Accessories", 1, "YSS-AXV3-09", "yss_suspension");
        addPart(db, "Tail Light Mask", "Zhipat", "₱1,800", "Accessories", 1, "ZHP-TLM-V3", "tail_light_mask");
        addPart(db, "Keyless Cover Carbon", "Koso", "₱450", "Accessories", 1, "KO-KC-V3", "keyless_cover");
        addPart(db, "Brake Lever Set", "Racing Boy", "₱2,800", "Accessories", 1, "RCB-BL-V3", "brake_lever_set");
        addPart(db, "Hand Grip Set", "Domino", "₱1,200", "Accessories", 1, "DOM-HG-V3", "hand_grip_set");

        addPart(db, "RCB Mags S1 Series", "Racing Boy", "₱7,800", "Performance", 1, "RCB-S1-V3", "rcb_mags_s1");
        addPart(db, "Akrapovic Exhaust System", "Akrapovic", "₱12,400", "Performance", 1, "AKRA-V3-FULL", "akrapovic_exhaust");
    }

    private void addPart(SQLiteDatabase db, String name, String brand, String price, String category, int compatible, String sku, String imageName) {
        ContentValues values = new ContentValues();
        values.put(COLUMN_NAME, name);
        values.put(COLUMN_BRAND, brand);
        values.put(COLUMN_PRICE, price);
        values.put(COLUMN_CATEGORY, category);
        values.put(COLUMN_COMPATIBLE, compatible);
        values.put(COLUMN_SKU, sku);
        values.put(COLUMN_IMAGE, imageName);
        db.insert(TABLE_PARTS, null, values);
    }

    public List<Product> getAllParts() {
        return getProductsFromCursor(null, null);
    }

    public List<Product> getPartsByCategory(String category) {
        return getProductsFromCursor(COLUMN_CATEGORY + "=?", new String[]{category});
    }

    public List<Product> searchParts(String query) {
        return getProductsFromCursor(COLUMN_NAME + " LIKE ?", new String[]{"%" + query + "%"});
    }

    private List<Product> getProductsFromCursor(String selection, String[] selectionArgs) {
        List<Product> parts = new ArrayList<>();
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor cursor = db.query(TABLE_PARTS, null, selection, selectionArgs, null, null, null);

        if (cursor.moveToFirst()) {
            do {
                String imgName = cursor.getString(cursor.getColumnIndexOrThrow(COLUMN_IMAGE));
                int resId = context.getResources().getIdentifier(imgName, "drawable", context.getPackageName());
                if (resId == 0) resId = android.R.drawable.ic_menu_gallery;

                parts.add(new Product(
                        cursor.getString(cursor.getColumnIndexOrThrow(COLUMN_NAME)),
                        cursor.getString(cursor.getColumnIndexOrThrow(COLUMN_BRAND)),
                        cursor.getString(cursor.getColumnIndexOrThrow(COLUMN_PRICE)),
                        cursor.getInt(cursor.getColumnIndexOrThrow(COLUMN_COMPATIBLE)) == 1,
                        resId
                ));
            } while (cursor.moveToNext());
        }
        cursor.close();
        return parts;
    }
}
