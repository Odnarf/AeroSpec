package com.frando.aerospec;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.widget.VideoView;
import androidx.appcompat.app.AppCompatActivity;

public class SplashActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_splash);

        VideoView videoView = findViewById(R.id.videoView);
        
        String path = "android.resource://" + getPackageName() + "/" + R.raw.splash_video;
        
        videoView.setVideoURI(Uri.parse(path));
        
        videoView.setOnCompletionListener(mp -> {
            startMainActivity();
        });

        videoView.setOnErrorListener((mp, what, extra) -> {
            startMainActivity();
            return true;
        });

        videoView.start();
    }

    private void startMainActivity() {
        if (!isFinishing()) {
            startActivity(new Intent(SplashActivity.this, MainActivity.class));
            finish();
        }
    }
}