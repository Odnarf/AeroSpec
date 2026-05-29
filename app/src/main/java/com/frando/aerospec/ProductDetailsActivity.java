package com.frando.aerospec;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.widget.ImageView;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.Toolbar;

public class ProductDetailsActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_product_details);

        String name = getIntent().getStringExtra("PRODUCT_NAME");
        String brand = getIntent().getStringExtra("PRODUCT_BRAND");
        String price = getIntent().getStringExtra("PRODUCT_PRICE");
        int imageResId = getIntent().getIntExtra("PRODUCT_IMAGE", android.R.drawable.ic_menu_gallery);

        TextView tvName = findViewById(R.id.tv_detail_name);
        TextView tvPrice = findViewById(R.id.tv_detail_price);
        TextView tvDescription = findViewById(R.id.tv_detail_description);
        TextView tvSku = findViewById(R.id.tv_sku);
        ImageView ivProduct = findViewById(R.id.iv_product_detail_image);

        if (name != null) {
            tvName.setText(name);
            String sku = "SKU: " + name.substring(0, Math.min(3, name.length())).toUpperCase() + "-V3-" + name.length();
            tvSku.setText(sku);
            
            String description = "This " + name + " by " + brand + " is a high-quality aftermarket part specifically verified for the Yamaha Aerox v3. It offers superior fitment and performance for daily use in Batangas.";
            tvDescription.setText(description);
        }

        if (price != null) tvPrice.setText(price);
        ivProduct.setImageResource(imageResId);

        Toolbar toolbar = findViewById(R.id.toolbar);
        setSupportActionBar(toolbar);
        if (getSupportActionBar() != null) {
            getSupportActionBar().setDisplayHomeAsUpEnabled(true);
            getSupportActionBar().setTitle("");
        }

        toolbar.setNavigationOnClickListener(v -> finish());

        findViewById(R.id.btn_bottom_back_details).setOnClickListener(v -> finish());

        findViewById(R.id.btn_check_availability).setOnClickListener(v -> {
            String partQuery = (name != null) ? name : "Yamaha Aerox V3 parts";
            Toast.makeText(this, "Searching Shopee for: " + partQuery, Toast.LENGTH_SHORT).show();

            String url = "https://shopee.ph/search?keyword=" + Uri.encode(partQuery + " Aerox v3");
            Intent i = new Intent(Intent.ACTION_VIEW);
            i.setData(Uri.parse(url));
            startActivity(i);
        });

        findViewById(R.id.btn_open_maps).setOnClickListener(v -> {
            Toast.makeText(this, "Opening map of Batangas motorcycle shops...", Toast.LENGTH_SHORT).show();
            String mapUrl = "https://www.google.com/maps/search/motorcycle+parts+Batangas";
            Intent i = new Intent(Intent.ACTION_VIEW);
            i.setData(Uri.parse(mapUrl));
            startActivity(i);
        });
    }
}