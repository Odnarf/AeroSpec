package com.frando.aerospec;

import android.os.Bundle;
import androidx.appcompat.app.AppCompatActivity;

public class CompatibilityActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_compatibility);

        findViewById(R.id.btn_back_compat).setOnClickListener(v -> finish());
    }
}