import tkinter as tk
from tkinter import filedialog
from tkinter import ttk
from PIL import Image, ImageTk
import numpy as np
import tensorflow as tf
from tensorflow import keras
import pickle

# Set the path to your locally extracted CIFAR-10 dataset folder
cifar10_data_path = "path_to_the_extracted_dataset_folder"

# Load the CIFAR-10 dataset from the local files
def unpickle(file):
    with open(file, 'rb') as fo:
        data = pickle.load(fo, encoding='bytes')
    return data

batch_files = [f"{cifar10_data_path}/cifar-10-batches-py/data_batch_{i}" for i in range(1, 6)]

data_batches = [unpickle(batch_file) for batch_file in batch_files]

x_train = np.concatenate([batch[b'data'] for batch in data_batches])
y_train = np.concatenate([batch[b'labels'] for batch in data_batches])

test_data = unpickle(f"{cifar10_data_path}/cifar-10-batches-py/test_batch")
x_test = test_data[b'data']
y_test = test_data[b'labels']

# Load or create the model
try:
    model = keras.models.load_model('cifar10_model.h5')
    print("Model loaded.")
except:
    model = keras.Sequential([
        keras.layers.Flatten(input_shape=(32, 32, 3)),
        keras.layers.Dense(128, activation='relu'),
        keras.layers.Dense(10)
    ])
    model.compile(optimizer='adam',
                  loss=tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True),
                  metrics=['accuracy'])

    # Train the model
    epochs = 10  # You can change this to the desired number of epochs
    model.fit(x_train, y_train, epochs=epochs)
    model.save('cifar10_model.h5')
    print("Model trained and saved.")

# CIFAR-10 class names
class_names = [
    "Airplane", "Automobile", "Bird", "Cat", "Deer",
    "Dog", "Frog", "Horse", "Ship", "Truck"
]

# Create a function to classify an image
def classify_image():
    file_path = filedialog.askopenfilename()
    if file_path:
        image = Image.open(file_path).resize((32, 32))
        image = np.asarray(image) / 255.0
        result = model.predict(np.array([image]))
        predicted_class = class_names[np.argmax(result)]
        result_label.config(text=f"Predicted class: {predicted_class}")

# Create a GUI window
window = tk.Tk()
window.title("CIFAR-10 Image Classifier")

# Create a button to upload an image
upload_button = ttk.Button(window, text="Upload Image", command=classify_image)
upload_button.pack()

# Create a label to display the classification result
result_label = tk.Label(window, text="")
result_label.pack()

window.mainloop()
