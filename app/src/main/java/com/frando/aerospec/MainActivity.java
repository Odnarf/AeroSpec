package com.frando.aerospec;

import android.content.Intent;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class MainActivity extends AppCompatActivity {

    private DatabaseHelper dbHelper;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main);
        
        dbHelper = new DatabaseHelper(this);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });

        setupRecentlyVerified();
        setupCategoryClickListeners();
        
        findViewById(R.id.tv_see_all).setOnClickListener(v -> openCatalog("All Parts"));
    }

    private void setupRecentlyVerified() {
        RecyclerView recyclerView = findViewById(R.id.rv_recent_items);
        recyclerView.setLayoutManager(new LinearLayoutManager(this));

        List<Product> recentProducts = dbHelper.getAllParts();
        if (recentProducts.size() > 4) {
            recentProducts = recentProducts.subList(0, 4);
        }

        ProductAdapter adapter = new ProductAdapter(recentProducts, product -> {
            Intent intent = new Intent(this, ProductDetailsActivity.class);
            intent.putExtra("PRODUCT_NAME", product.getName());
            intent.putExtra("PRODUCT_BRAND", product.getBrand());
            intent.putExtra("PRODUCT_PRICE", product.getPrice());
            intent.putExtra("PRODUCT_IMAGE", product.getImageResId());
            startActivity(intent);
        });
        recyclerView.setAdapter(adapter);
    }

    private void setupCategoryClickListeners() {
        findViewById(R.id.cat_engine_card).setOnClickListener(v -> openCatalog("Engine"));
        findViewById(R.id.cat_body_card).setOnClickListener(v -> openCatalog("Body"));
        findViewById(R.id.cat_performance_card).setOnClickListener(v -> openCatalog("Performance"));
        findViewById(R.id.cat_accessories_card).setOnClickListener(v -> openCatalog("Accessories"));
        
        findViewById(R.id.search_bar).setOnClickListener(v -> openCatalog("Search"));
            
        findViewById(R.id.btn_settings).setOnClickListener(v ->
            startActivity(new Intent(this, SystemActivity.class)));
    }

    private void openCatalog(String category) {
        Intent intent = new Intent(this, CatalogActivity.class);
        intent.putExtra("CATEGORY", category);
        startActivity(intent);
    }
}