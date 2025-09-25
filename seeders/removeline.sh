#!/bin/bash

# Get the input file name from the user
read -p "Enter the input file name: " input_file

# Create a temporary file to store the modified content
temp_file="temp.txt"

# Use sed with extended regular expressions (-r) to match "createdAt" anywhere in the line
sed -r "/updatedAt/d" "$input_file" > "$temp_file"

# Move the modified content from the temporary file back to the original file
mv "$temp_file" "$input_file"

echo "Lines containing \"updatedAt\" have been deleted from $input_file."