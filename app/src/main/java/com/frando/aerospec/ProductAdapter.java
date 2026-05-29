package com.frando.aerospec;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class ProductAdapter extends RecyclerView.Adapter<ProductAdapter.ViewHolder> {

    private List<Product> productList;
    private OnItemClickListener listener;

    public interface OnItemClickListener {
        void onItemClick(Product product);
    }

    public ProductAdapter(List<Product> productList, OnItemClickListener listener) {
        this.productList = productList;
        this.listener = listener;
    }

    @NonNull
    @Override
    public ViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_product_horizontal, parent, false);
        return new ViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ViewHolder holder, int position) {
        Product product = productList.get(position);
        holder.tvProductName.setText(product.getName());
        holder.tvBrandName.setText(product.getBrand());
        holder.tvProductPrice.setText(product.getPrice());
        holder.ivProductImage.setImageResource(product.getImageResId());
        holder.tvCompatibilityTag.setVisibility(product.isCompatible() ? View.VISIBLE : View.GONE);
        holder.itemView.setOnClickListener(v -> listener.onItemClick(product));
    }

    @Override
    public int getItemCount() {
        return productList.size();
    }

    public static class ViewHolder extends RecyclerView.ViewHolder {
        TextView tvProductName, tvBrandName, tvProductPrice, tvCompatibilityTag;
        ImageView ivProductImage;

        public ViewHolder(@NonNull View itemView) {
            super(itemView);
            tvProductName = itemView.findViewById(R.id.tv_product_name);
            tvBrandName = itemView.findViewById(R.id.tv_brand_name);
            tvProductPrice = itemView.findViewById(R.id.tv_product_price);
            tvCompatibilityTag = itemView.findViewById(R.id.tv_compatibility_tag);
            ivProductImage = itemView.findViewById(R.id.iv_product_image);
        }
    }
}