package com.frando.aerospec;

import android.content.Intent;
import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.widget.EditText;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.GridLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class CatalogActivity extends AppCompatActivity {

    private DatabaseHelper dbHelper;
    private String currentCategory;
    private RecyclerView recyclerView;
    private TextView tvShowingLabel;
    private EditText etSearch;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_catalog);

        dbHelper = new DatabaseHelper(this);
        currentCategory = getIntent().getStringExtra("CATEGORY");
        if (currentCategory == null || currentCategory.equals("Search")) {
            currentCategory = "All Parts";
        }

        recyclerView = findViewById(R.id.rv_catalog);
        tvShowingLabel = findViewById(R.id.tv_showing_label);
        etSearch = findViewById(R.id.et_search);

        updateShowingLabel();
        setupCatalogGrid();
        setupSearch();
        setupFilters();

        findViewById(R.id.btn_bottom_back).setOnClickListener(v -> finish());
    }

    private void updateShowingLabel() {
        tvShowingLabel.setText("Showing: " + currentCategory);
    }

    private void setupSearch() {
        etSearch.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                performSearch(s.toString());
            }

            @Override
            public void afterTextChanged(Editable s) {}
        });
    }

    private void performSearch(String query) {
        List<Product> products;
        if (query.isEmpty()) {
            if (currentCategory.equals("All Parts")) {
                products = dbHelper.getAllParts();
            } else {
                products = dbHelper.getPartsByCategory(currentCategory);
            }
        } else {
            products = dbHelper.searchParts(query);
            tvShowingLabel.setText("Results for: " + query);
        }
        updateRecyclerView(products);
    }

    private void setupFilters() {
        findViewById(R.id.filter_all).setOnClickListener(v -> filterByCategory("All Parts"));
        findViewById(R.id.filter_body).setOnClickListener(v -> filterByCategory("Body"));
        findViewById(R.id.filter_engine).setOnClickListener(v -> filterByCategory("Engine"));
        findViewById(R.id.filter_performance).setOnClickListener(v -> filterByCategory("Performance"));
        findViewById(R.id.filter_accessories).setOnClickListener(v -> filterByCategory("Accessories"));
    }

    private void filterByCategory(String category) {
        currentCategory = category;
        etSearch.setText("");
        updateShowingLabel();
        List<Product> products;
        if (category.equals("All Parts")) {
            products = dbHelper.getAllParts();
        } else {
            products = dbHelper.getPartsByCategory(category);
        }
        updateRecyclerView(products);
    }

    private void setupCatalogGrid() {
        recyclerView.setLayoutManager(new GridLayoutManager(this, 2));
        List<Product> products;
        if (currentCategory.equals("All Parts")) {
            products = dbHelper.getAllParts();
        } else {
            products = dbHelper.getPartsByCategory(currentCategory);
        }
        updateRecyclerView(products);
    }

    private void updateRecyclerView(List<Product> products) {
        GridProductAdapter adapter = new GridProductAdapter(products, product -> {
            Intent intent = new Intent(this, ProductDetailsActivity.class);
            intent.putExtra("PRODUCT_NAME", product.getName());
            intent.putExtra("PRODUCT_BRAND", product.getBrand());
            intent.putExtra("PRODUCT_PRICE", product.getPrice());
            intent.putExtra("PRODUCT_IMAGE", product.getImageResId());
            startActivity(intent);
        });
        recyclerView.setAdapter(adapter);
    }
}